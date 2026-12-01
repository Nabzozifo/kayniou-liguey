# Agri-Marketplace — Modèle de données & flux

> Objectif : connecter **producteurs** et **acheteurs** de produits maraîchers via
> **enchères**, **agrégation d'offre et de demande**, et un **indice de prix du marché**.
> On réutilise ~80 % de la techno existante (enchères, géoloc, litige, routing OSRM, tracking GPS, mobile money).

---

## 1. Entités (modèle de données)

### Réutilisées depuis l'app actuelle
- **User** — on ajoute `roles: ['producer', 'buyer', 'transporter']` (un user peut cumuler).
- **Dispute** — litige qualité/poids à la livraison (déjà construit).
- **Rating / scoring** — fiabilité producteur/acheteur (déjà construit).
- **Worksite → Livraison** — le tracking GPS + ETA (OSRM) se recycle pour la livraison.

### Nouvelles entités

**ProducerProfile**
```
userId, farmName, zone (GeoJSON Point + nom), 
products: [category], capacityNote, isVerified, 
reliabilityScore, completedOrders, cancelledOrders
```

**BuyerProfile**
```
userId, type: 'detaillant' | 'particulier' | 'grossiste' | 'resto',
zone (GeoJSON), reliabilityScore, lateCancellations
```

**Product (catalogue de référence)**
```
key: 'carotte' | 'oignon' | 'tomate' | ...,
nameFr, unit: 'kg' | 'cageot' | 'sac',
grades: ['A','B','C'], perishabilityHours  // fenêtre avant péremption
```

**Lot (stock d'un producteur)**
```
producerId, productKey, grade, quantityKg, 
harvestDate, zone (GeoJSON), 
askPrice (optionnel), status: 'available'|'reserved'|'sold'|'expired',
expiresAt  // = harvestDate + perishabilityHours
```

**Demand (demande d'achat = enchère inversée)**  ← calqué sur ton `ServiceRequest`
```
buyerId, productKey, grade, quantityKg, 
mode: 'auction' | 'private_auction' | 'direct',   // comme tes modes actuels
maxPrice (optionnel), deliveryZone (GeoJSON), 
collectionHubId, maxClusterRadiusKm,   // agrégation bornée à la proximité
neededBy (date/heure), auctionEndsAt, 
status: 'open'|'aggregating'|'assigned'|'in_delivery'|'completed'|'expired',
allocatedLots: [ { lotId, quantityKg, price } ]  // agrégation d'offre
```

**Offer (proposition producteur = devis)**  ← calqué sur ton `Quote`
```
demandId, producerId, lotId, 
quantityKg, pricePerKg, grade, availableFrom,
auctionScore, scoreBreakdown, isBestOffer, isNewcomer  // ton moteur existant
```

**GroupOrder (achat groupé = agrégation de demande)**  ← NOUVEAU
```
productKey, grade, zone, targetDate,
distributionHubId,   // acheteurs rattachés au même hub de distribution (proches)
minKg (seuil de déclenchement), currentKg,
participants: [ { buyerId, quantityKg, status } ],
status: 'pooling'|'triggered'|'assigned'|'delivered'|'cancelled'
```

**CollectionHub (point de regroupement)**  ← NOUVEAU
```
name, type: 'collecte' (près des fermes) | 'distribution' (près des acheteurs),
zone (GeoJSON Point), radiusKm,   // rayon de rattachement
managerId (agent/coopérative)
```
> Un producteur/acheteur est rattaché au hub le plus proche dans son `radiusKm`.
> L'agrégation ne combine QUE des acteurs d'un même hub (ou micro-rayon) → trajets courts.

**PriceIndex (indice de prix du marché)**  ← NOUVEAU
```
productKey, grade, zone, pricePerKg, 
source: 'producer'|'buyer'|'market_agent', 
submittedBy (anonymisable), date, 
validated: bool  // après filtrage anti-aberration
```

**Delivery (dispatch/logistique)**  ← réutilise le tracking chantier
```
demandId | groupOrderId, transporterId,
pickups: [ { lotId, producerZone, quantityKg } ],  // collecte multi-fermes
dropoffs: [ { buyerId, buyerZone, quantityKg } ],  // dispatch multi-acheteurs
route (OSRM), status, currentLocation, etaMinutes
```

---

## 2. Les 4 flux clés

### Flux A — Enchère inversée + agrégation d'offre
> « Un détaillant veut 100 kg de carottes, aucun petit producteur n'a ça seul »

```
1. Acheteur crée une Demand (100 kg carotte grade B, mode auction, échéance 6h)
2. Les producteurs voient la demande (filtrée par zone + produit)
3. Chacun fait une Offer sur SON lot (10 kg, 20 kg, 15 kg...)
4. Le moteur de scoring classe les offres (prix + fiabilité + proximité + fraîcheur)
5. AGRÉGATION (bornée par la proximité) : le système compose le panier
   (10+20+15+...+?) jusqu'à 100 kg en prenant les meilleures offres
   MAIS uniquement parmi des producteurs d'un MÊME hub de collecte / micro-rayon
   → collecte en une boucle courte, zéro perte. → allocatedLots[]
6. L'acheteur valide le panier → Demand 'assigned', lots 'reserved'
7. Paiement en escrow (Wave/OM) → déclenche la Delivery
8. Collecte multi-fermes → livraison → validation qualité → libération des fonds
```

### Flux B — Achat groupé + agrégation de demande
> « Des gens achètent 2–3 kg ; on les combine pour atteindre le minimum »

```
1. Petits acheteurs rejoignent un GroupOrder (produit + zone + date)
   → RÈGLE : un GroupOrder est lié à UN hub de distribution (acheteurs proches entre eux)
   ex: 3 kg + 2 kg + 5 kg + ... (tous dans le même quartier) → currentKg → minKg (ex 50 kg)
2. Quand currentKg >= minKg → GroupOrder 'triggered'
3. Le GroupOrder devient une Demand agrégée → même moteur d'enchère (Flux A)
4. Livraison → UN seul dispatch local vers le hub de distribution → acheteurs retirent / courte boucle
```

### Flux C — Indice de prix du marché
```
1. Producteurs / acheteurs / agents postent des PriceIndex (anonymisable)
2. Filtrage anti-aberration (médiane par produit/zone/jour, rejet des outliers)
3. Affiché pendant l'enchère : « carotte B : 300–350 FCFA/kg aujourd'hui, zone X »
   → l'acheteur et le producteur arbitrent objectivement
```

### Flux D — Dispatch / logistique (réutilise tracking + OSRM)
```
1. Delivery créée avec pickups[] (fermes) et dropoffs[] (acheteurs)
2. Transporteur (marketplace de transport) accepte
3. Itinéraire OSRM multi-points + ETA en temps réel (ton code existant)
4. Preuve de livraison + pesée → validation → escrow libéré
5. Litige si poids/qualité non conformes (ton système de litige)
```

---

## 3. Ce qui se recycle vs ce qui est nouveau

| Brique | État |
|--------|------|
| Moteur d'enchère + scoring + "meilleure offre" + cold-start | ♻️ Réutilisé |
| Modes public / privé / direct | ♻️ Réutilisé |
| Géoloc + filtrage par zone/rayon | ♻️ Réutilisé |
| Litige / médiation + escrow | ♻️ Réutilisé |
| Tracking GPS + ETA (OSRM) | ♻️ Réutilisé (→ livraison) |
| Mobile money (Wave/OM/Moov/MTN) | ♻️ À brancher |
| **Agrégation d'offre** (panier multi-producteurs) | 🆕 Nouveau |
| **Achat groupé** (pooling de demande) | 🆕 Nouveau |
| **Indice de prix** crowdsourcé | 🆕 Nouveau |
| **Péremption / fenêtres de temps** | 🆕 Nouveau |
| **Collecte + dispatch multi-points** | 🆕 Nouveau |
| **Repli USSD / agent** (producteurs sans smartphone) | 🆕 Nouveau |
