# Locations immobilières

Application web de gestion de locations immobilières, réalisée avec **React** et **Vite**. Elle permet de publier des annonces, de planifier des visites, d'enregistrer des locations et de suivre l'occupation du parc de logements, sans recharger la page.

Projet 13 : Web Client Riche, ENASTIC.

**Auteur :** Djerane Djimasngar

## Aperçu

![Page des annonces](docs/captures/30-annonces.png)

![Refus d'une location sur une période déjà occupée](	docs/captures/51-location-refusee.png)

![Tableau de bord](docs/captures/56-tableau-de-bord.png)

![Affichage mobile](docs/captures/58-mobile-annonces.png)

## Fonctionnalités

- **Annonces** avec photos, loyer et disponibilité calculée automatiquement
- **Filtres** par quartier, type et prix, avec message en cas de recherche sans résultat
- **Page de détail** avec galerie de photos
- **Gestion** des propriétaires, des logements, des visites et des locations (ajout, modification, suppression avec confirmation)
- **Validation** des formulaires avec messages d'erreur
- **Refus d'une location** sur une période déjà occupée
- **Tableau de bord** : indicateurs calculés avec `filter` et `reduce`, échéances des locations
- **Sauvegarde locale** des modifications dans le navigateur
- **Gestion des erreurs réseau** avec bouton « Réessayer »
- **Affichage adapté au mobile**

## Technologies

- React et Vite
- React Router
- Fetch pour le chargement des données JSON
- localStorage pour la sauvegarde locale
- Oxlint pour la qualité du code

## Installation

Prérequis : Node.js (version LTS).

```bash
git clone https://github.com/DJERANEDJIMASNGAR/locations-immobilieres.git
cd locations-immobilieres
npm install
npm run dev
```

L'application est alors disponible à l'adresse indiquée dans le terminal (par défaut `http://localhost:5173`).

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Lance l'application en mode développement |
| `npm run build` | Prépare la version de production |
| `npm run lint` | Vérifie la qualité du code |

## Structure du projet

```text
locations-immobilieres/
├── public/
│   ├── data/        Données JSON (propriétaires, logements, visites, locations)
│   └── images/      Photos des logements
├── src/
│   ├── components/  Composants réutilisables
│   ├── pages/       Pages de l'application
│   ├── services/    Chargement (Fetch) et sauvegarde locale
│   ├── context/     Données partagées entre les pages
│   └── utils/       Validation, dates, indicateurs, formatage
└── docs/            Conception, diagrammes, captures et plan de tests
```

## Règles métier

1. Chaque enregistrement possède un identifiant unique.
2. Chaque logement appartient à un propriétaire.
3. Chaque visite et chaque location concernent un logement.
4. Le loyer doit être supérieur à zéro.
5. La date de fin d'une location doit suivre sa date de début.
6. Une location est refusée si le logement est déjà occupé sur la période.
7. Un propriétaire qui possède des logements ne peut pas être supprimé.
8. Un logement lié à des visites ou à des locations ne peut pas être supprimé.
9. Toute suppression demande une confirmation.
10. La disponibilité d'un logement est calculée à partir de ses locations.

## Conception et tests

- Règles métier et utilisateurs : [docs/conception.md](docs/conception.md)
- Plan de tests : [docs/tests.md](docs/tests.md)
- Diagrammes (cas d'utilisation, classes, navigation, séquence) et maquettes : dossier [docs](docs)

## Données et crédits

Les noms, numéros de téléphone et adresses sont fictifs. Les photos proviennent d'[Unsplash](https://unsplash.com) : à compléter avec le nom de chaque photographe.

## Démonstration en ligne

Application disponible en ligne : [locations-immobilieres.netlify.app](https://locations-immobilieres.netlify.app)