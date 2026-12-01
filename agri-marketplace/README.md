# Agri-Marketplace (projet)

Déclinaison **agricole** de la plateforme : connecter **producteurs** et **acheteurs**
de produits maraîchers via **enchères**, **agrégation d'offre et de demande**, et un
**indice de prix du marché** — en réutilisant ~80 % de la techno existante
(enchères, géoloc, litige/médiation, routing OSRM, tracking GPS, mobile money).

## Le problème
Les petits producteurs (ex. Niayes, Fouta Djallon) vendent au bord de la route, subissent
les prix et les intermédiaires, et perdent une partie des récoltes. Les petits acheteurs ne
peuvent pas commander de petites quantités. Personne n'a de visibilité sur le prix du marché.

## La solution (3 mécaniques différenciantes)
1. **Enchère** (inversée : l'acheteur demande, les producteurs proposent).
2. **Double agrégation** : combiner plusieurs petits producteurs pour une grosse commande
   (offre) **et** combiner plusieurs petits acheteurs pour atteindre un minimum (demande).
3. **Indice de prix** crowdsourcé pour arbitrer les enchères objectivement.

## Marchés cibles
🇬🇳 Guinée (démarrer — Fouta Djallon/pomme de terre, offre déjà organisée via la FPFD) →
🇧🇫 Burkina (ouest, oignon/tomate) → 🇨🇮 Côte d'Ivoire. **Sénégal évité** au début
(incumbents mLouma / NiayesDigital).

## Documents
- [01 — Modèle de données & flux](./01-modele-donnees-et-flux.md)
- [02 — Wedge & MVP](./02-wedge-et-mvp.md)

## Statut
📄 Phase conception. Pas encore de code. Prochaine étape : valider le réseau producteur
(FPFD/Fouta) puis détailler le schéma technique du MVP.
