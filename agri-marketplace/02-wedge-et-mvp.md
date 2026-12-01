# Agri-Marketplace — Wedge & MVP

## 1. Marchés cibles (ton choix : Burkina + Guinée, puis Côte d'Ivoire, éviter Sénégal)

**Verdict : oui, ça tient — et éviter le Sénégal est même MALIN** pour l'agri.
Les plus gros incumbents agri (**mLouma**, **NiayesDigital**) sont sénégalais. En les évitant, tu contournes la concurrence la plus installée.

**MAIS** le facteur n°1 de réussite d'une marketplace n'est pas le pays, c'est :
> **As-tu une relation avec un groupe de producteurs organisé dans UN pôle précis ?**
> La liquidité (assez d'offre + de demande au même endroit) se construit sur des relations, pas sur une app.

### Classement recommandé des pôles

| Priorité | Pays | Pôle | Produit | Pourquoi |
|----------|------|------|---------|----------|
| **1 (démarrer ici)** | 🇬🇳 Guinée | **Timbi Madina / Fouta Djallon → Conakry** | **Pomme de terre** | Offre **déjà organisée** (FPFD, ~60 000 t/an, 70 % national) qui fait **déjà de la vente groupée**. Cold-start quasi résolu. |
| 2 | 🇧🇫 Burkina | **Ouest (Bobo-Dioulasso) / Loumbila** | Oignon / tomate | Forte production. ⚠️ **Éviter le Nord/Est** (Sahel, insécurité) — privilégier l'ouest, plus sûr. |
| 3 | 🇨🇮 Côte d'Ivoire | Abidjan (péri-urbain) | Légumes | Marché plus gros mais plus concurrentiel → plus tard. |

### Pourquoi la Guinée (Fouta) en premier
- **FPFD = offre agrégée prête** : tu n'as pas à convaincre 500 petits producteurs un par un.
- **Pomme de terre = stockable** (semaines) → la **péremption ne te tue pas** → logistique indulgente → idéal pour prouver la boucle avant d'attaquer les périssables (tomate).
- Demande claire : **Conakry** (450 km), avec un vrai problème de prix/transport documenté.

> ⚠️ **Question décisive à te poser** : as-tu un contact/réseau en Guinée (Fouta) ou au Burkina ?
> Si ton réseau réel est au Sénégal (Niayes), il y a une tension : partir où tu n'as personne rend
> le cold-start plus dur. Le pays idéal = celui où tu peux **serrer la main d'une coopérative**.

---

## 2. Le wedge ultra-précis (pour démarrer)

> **1 produit × 1 corridor × 1 boucle à prouver.**

- **Produit** : pomme de terre (grade B surtout, le plus demandé).
- **Corridor** : Timbi Madina (production) → Conakry (demande).
- **Boucle à prouver** :
  `Offre listée → enchère/agrégation → commande → escrow → transport → livraison+pesée → paiement libéré → note`

Tant que cette **seule boucle** ne tourne pas de façon fluide et rentable, on n'ajoute **rien** (ni autres produits, ni autres zones, ni achat groupé).

---

## 3. MVP minimal (ce qu'on code, et ce qu'on NE code PAS encore)

### ✅ Dans le MVP
1. **Rôles** : producteur / acheteur (sur la base User existante).
2. **Listing de lots** : produit, grade, quantité (kg), prix indicatif, date de récolte, zone.
   - Saisie via app **ou via agent FPFD** (un agent saisit pour plusieurs producteurs).
3. **Demande acheteur + enchère inversée** (réutilise ton moteur : public/privé).
4. **Agrégation d'offre** : composer le panier multi-producteurs jusqu'à la quantité voulue.
5. **Indice de prix** : saisie simple + affichage « prix du jour » pendant l'enchère.
6. **Escrow mobile money** : Orange Money / MTN MoMo Guinée. *(v0 : escrow "manuel" via un compte séquestre + agent, si l'intégration API prend du temps.)*
7. **Livraison simplifiée** : statut (collecté → en route → livré) + **pesée à la livraison**.
   - v0 : s'appuyer sur le **transport existant de la FPFD**, pas encore d'optimisation multi-points.
8. **Litige qualité/poids** (réutilise ton système).
9. **Repli SMS/USSD ou agent** pour les producteurs sans smartphone (sinon pas d'offre).

### ❌ Hors MVP (phase 2+)
- Achat groupé (agrégation de **demande** / petits acheteurs) → v2.
- Dispatch **multi-points** optimisé OSRM (collecte plusieurs fermes + plusieurs acheteurs) → v2.
- Pré-commandes / contrats à terme → v2.
- Produits périssables (tomate) → une fois la boucle maîtrisée sur la pomme de terre.
- Multi-pays (Burkina, CI) → après la preuve Guinée.

---

## 4. Risques spécifiques & parades

| Risque | Parade MVP |
|--------|-----------|
| **Logistique** (le tueur n°1) | Démarrer avec un produit **stockable** + s'appuyer sur le transport **déjà existant** de la FPFD |
| **Confiance poids/qualité** | **Pesée obligatoire à la livraison** + escrow + litige + photo |
| **Connectivité producteurs** | **Modèle agent** (1 agent saisit pour N producteurs) + USSD |
| **Liquidité** | Démarrer sur **une coopérative organisée** (FPFD) = offre garantie dès J1 |
| **Paiement** | Escrow manuel via compte séquestre si l'API mobile money tarde |
| **Insécurité (Burkina Nord)** | Rester en Guinée pour la preuve ; Burkina = zones ouest uniquement |

---

## 5. Prochaines étapes concrètes
1. **Valider le réseau** : as-tu un contact FPFD / Fouta, ou faut-il l'établir ?
2. Si oui → je détaille le **schéma technique du MVP** (endpoints, écrans, réutilisation du code enchère/escrow/tracking).
3. Choisir l'intégration paiement : **Orange Money Guinée** vs **MTN MoMo** (ou escrow manuel v0).

---

**Sources** :
[FPFD — commercialisation groupée (Inter-réseaux)](https://www.inter-reseaux.org/wp-content/uploads/Guinee_Commercialisation_FPFD_VBeauval_CCFD_doc.pdf) ·
[FPFD — expérience vente groupée pomme de terre (CNOP-G)](https://briefingsbruxelles.wordpress.com/wp-content/uploads/2014/08/cnop-g-expc3a9rience-de-la-commercialisation-groupc3a9e-de-la-pomme-de-terre-c3a0-la-fc3a9dc3a9ration-des-paysans-du-fouta-djallon-guinc3a9e.pdf) ·
[Étude marché & transport pomme de terre Guinée (EUCORD, 2021)](https://eucord.org/wp-content/uploads/2021/11/Etude-de-marche-nationale-et-des-conditions-dacheminement-et-de-transport-de-la-pomme-de-terre-de-Guinee-Janvier-2021.pdf) ·
[Timbi Madina — rôle de la fédération](https://flammeguinee.com/index.php/timbi-madina-sur-le-plan-structurella-federation-aide-les-producteurs-a-produire-de-la-pomme-de-terre/)
