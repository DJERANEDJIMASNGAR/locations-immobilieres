# Conception : Locations immobilières

## Utilisateurs
- Gestionnaire : gère les logements, propriétaires, visites et locations, et consulte le tableau de bord.
- Visiteur : consulte les annonces, utilise les filtres et regarde les photos. Il contacte le gestionnaire pour une visite.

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