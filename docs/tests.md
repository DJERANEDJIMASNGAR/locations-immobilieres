# Plan de tests : Locations immobilières

Testeur : Djerane Djimasngar
Date des tests : 04/12/2026
Navigateur : Chrome (à adapter)

| N° | Fonction | Action | Résultat attendu | Résultat | Capture |
|---|---|---|---|---|---|
| T01 | Navigation | Cliquer sur chaque lien du menu | La page change sans rechargement | Réussi | 24 |
| T02 | Navigation | Ouvrir une adresse inconnue (/nimportequoi) | Page « Page introuvable » avec le menu | Réussi | 26 |
| T03 | Annonces | Afficher la liste | 10 annonces avec photo, loyer et disponibilité | Réussi | 30, 53 |
| T04 | Filtres | Quartier Chagoua | 2 logements | Réussi | 31 |
| T05 | Filtres | Quartier Moursal et type Villa | Message « Aucun logement ne correspond » (recherche sans résultat) | Réussi | 32 |
| T06 | Détail | Ouvrir /annonces/L02 et cliquer sur les vignettes | La galerie change de photo | Réussi | 33 |
| T07 | Détail | Ouvrir /annonces/L99 | Message « Logement introuvable » | Réussi | 34 |
| T08 | Propriétaires | Ajouter avec le formulaire vide | Erreurs affichées (formulaire vide) | Réussi | 39 |
| T09 | Propriétaires | Ajouter, modifier puis supprimer un propriétaire | Mise à jour immédiate, confirmation avant suppression | Réussi | 40, 42 |
| T10 | Propriétaires | Supprimer un propriétaire qui possède des logements | Suppression refusée avec message | Réussi | 41 |
| T11 | Logements | Ajouter avec le formulaire vide, puis avec un loyer à 0 | Huit erreurs, puis « Le loyer doit être supérieur à zéro » | Réussi | 43 |
| T12 | Logements | Ajouter puis modifier un logement | Visible dans la gestion et dans les annonces | Réussi | 44 |
| T13 | Logements | Supprimer un logement lié à des visites ou à des locations | Suppression refusée avec message | Réussi | 45 |
| T14 | Visites | Planifier deux visites au même moment pour un logement | La seconde visite est refusée | Réussi | 50 |
| T15 | Locations | Louer un logement sur une période déjà occupée | Location refusée avec message (test obligatoire) | Réussi | 51 |
| T16 | Locations | Saisir une date de fin avant la date de début | Message d'erreur sur la date de fin | Réussi | |
| T17 | Locations | Louer un logement libre sur une période valide | Location acceptée avec le statut « À venir » | Réussi | 52 |
| T18 | Disponibilités | Enregistrer puis supprimer une location en cours | Le badge passe à « Occupé » puis à « Disponible » | Réussi | 53 |
| T19 | Tableau de bord | Afficher les indicateurs | Valeurs conformes aux données | Réussi | 56 |
| T20 | Tableau de bord | Ajouter une location puis revenir au tableau de bord | Mise à jour immédiate sans recharger | Réussi | 57 |
| T21 | Sauvegarde locale | Modifier des données, puis actualiser la page (F5) | Les données modifiées sont conservées | À faire | |
| T22 | Réinitialisation | Cliquer sur « Réinitialiser les données » | Retour aux données d'origine | Réussi | 56 |
| T23 | Mobile | Afficher l'application sur 375 px de large | Pas de défilement horizontal de la page | Réussi | 58 à 60 |
| T24 | Erreur réseau | Charger l'application sans pouvoir lire un fichier JSON | Message d'erreur et bouton « Réessayer » | À Réussi  | |
| T25 | Qualité du code | Exécuter npm run lint | 0 avertissement, 0 erreur | Réussi | 63 |