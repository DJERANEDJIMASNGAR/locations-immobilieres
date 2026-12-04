import { trouverConflit, formaterDate } from "./dates.js";

const TELEPHONE = /^\+?[0-9 ]{8,20}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const HEURE = /^([01]\d|2[0-3]):[0-5]\d$/;

export const STATUTS_VISITE = ["Prévue", "Effectuée", "Annulée"];

// Retourne un objet d'erreurs : vide si tout est correct
export function validerProprietaire(valeurs) {
  const erreurs = {};
  const nom = String(valeurs.nom).trim();
  const telephone = String(valeurs.telephone).trim();
  const email = String(valeurs.email).trim();

  if (!nom) erreurs.nom = "Le nom est obligatoire.";
  else if (nom.length < 3) erreurs.nom = "Le nom doit contenir au moins 3 caractères.";

  if (!telephone) erreurs.telephone = "Le téléphone est obligatoire.";
  else if (!TELEPHONE.test(telephone)) erreurs.telephone = "Numéro invalide (exemple : +235 60 00 00 00).";

  if (!email) erreurs.email = "L'adresse e-mail est obligatoire.";
  else if (!EMAIL.test(email)) erreurs.email = "Adresse e-mail invalide.";

  return erreurs;
}

export function validerLogement(valeurs) {
  const erreurs = {};
  const loyer = String(valeurs.loyer).trim();
  const chambres = String(valeurs.nbChambres).trim();

  if (!String(valeurs.titre).trim()) erreurs.titre = "Le titre est obligatoire.";
  if (!valeurs.type) erreurs.type = "Choisissez un type.";
  if (!String(valeurs.quartier).trim()) erreurs.quartier = "Le quartier est obligatoire.";
  if (!String(valeurs.adresse).trim()) erreurs.adresse = "L'adresse est obligatoire.";

  if (!loyer) erreurs.loyer = "Le loyer est obligatoire.";
  else if (!(Number(loyer) > 0)) erreurs.loyer = "Le loyer doit être supérieur à zéro.";

  if (!chambres) erreurs.nbChambres = "Le nombre de chambres est obligatoire.";
  else if (!Number.isInteger(Number(chambres)) || Number(chambres) < 1) {
    erreurs.nbChambres = "Indiquez au moins 1 chambre (nombre entier).";
  }

  if (!valeurs.proprietaireId) erreurs.proprietaireId = "Choisissez un propriétaire.";
  if (!valeurs.photos || valeurs.photos.length === 0) {
    erreurs.photos = "Choisissez au moins une photo.";
  }

  return erreurs;
}

// Une visite ne peut pas avoir lieu au même moment qu'une autre visite du même logement
export function validerVisite(valeurs, visites = [], idIgnore = null) {
  const erreurs = {};
  const nom = String(valeurs.nomVisiteur).trim();
  const telephone = String(valeurs.telephone).trim();

  if (!valeurs.logementId) erreurs.logementId = "Choisissez un logement.";

  if (!nom) erreurs.nomVisiteur = "Le nom du visiteur est obligatoire.";
  else if (nom.length < 3) erreurs.nomVisiteur = "Le nom doit contenir au moins 3 caractères.";

  if (!telephone) erreurs.telephone = "Le téléphone est obligatoire.";
  else if (!TELEPHONE.test(telephone)) erreurs.telephone = "Numéro invalide (exemple : +235 60 00 00 00).";

  if (!valeurs.date) erreurs.date = "La date est obligatoire.";
  else if (!DATE.test(valeurs.date)) erreurs.date = "Date invalide.";

  if (!valeurs.heure) erreurs.heure = "L'heure est obligatoire.";
  else if (!HEURE.test(valeurs.heure)) erreurs.heure = "Heure invalide.";

  if (!STATUTS_VISITE.includes(valeurs.statut)) erreurs.statut = "Choisissez un statut.";

  if (
    !erreurs.logementId &&
    !erreurs.date &&
    !erreurs.heure &&
    valeurs.statut !== "Annulée"
  ) {
    const doublon = visites.find(
      (v) =>
        v.id !== idIgnore &&
        v.logementId === valeurs.logementId &&
        v.date === valeurs.date &&
        v.heure === valeurs.heure &&
        v.statut !== "Annulée"
    );
    if (doublon) {
      erreurs.heure = "Ce logement a déjà une visite à cette date et à cette heure.";
    }
  }

  return erreurs;
}

// Règles 4, 5 et 6 : loyer positif, dates cohérentes, période libre
export function validerLocation(valeurs, locations = [], idIgnore = null) {
  const erreurs = {};
  const nom = String(valeurs.nomLocataire).trim();
  const telephone = String(valeurs.telephone).trim();
  const loyer = String(valeurs.loyerMensuel).trim();

  if (!valeurs.logementId) erreurs.logementId = "Choisissez un logement.";

  if (!nom) erreurs.nomLocataire = "Le nom du locataire est obligatoire.";
  else if (nom.length < 3) erreurs.nomLocataire = "Le nom doit contenir au moins 3 caractères.";

  if (!telephone) erreurs.telephone = "Le téléphone est obligatoire.";
  else if (!TELEPHONE.test(telephone)) erreurs.telephone = "Numéro invalide (exemple : +235 60 00 00 00).";

  if (!valeurs.dateDebut) erreurs.dateDebut = "La date de début est obligatoire.";
  else if (!DATE.test(valeurs.dateDebut)) erreurs.dateDebut = "Date invalide.";

  if (!valeurs.dateFin) erreurs.dateFin = "La date de fin est obligatoire.";
  else if (!DATE.test(valeurs.dateFin)) erreurs.dateFin = "Date invalide.";
  else if (!erreurs.dateDebut && valeurs.dateFin <= valeurs.dateDebut) {
    erreurs.dateFin = "La date de fin doit être postérieure à la date de début.";
  }

  if (!loyer) erreurs.loyerMensuel = "Le loyer est obligatoire.";
  else if (!(Number(loyer) > 0)) erreurs.loyerMensuel = "Le loyer doit être supérieur à zéro.";

  // Règle 6 : refuser une location sur une période déjà occupée
  if (!erreurs.logementId && !erreurs.dateDebut && !erreurs.dateFin) {
    const conflit = trouverConflit(
      locations,
      valeurs.logementId,
      valeurs.dateDebut,
      valeurs.dateFin,
      idIgnore
    );
    if (conflit) {
      erreurs.periode = `Ce logement est déjà occupé du ${formaterDate(conflit.dateDebut)} au ${formaterDate(conflit.dateFin)} (location ${conflit.id}).`;
    }
  }

  return erreurs;
}

export function estValide(erreurs) {
  return Object.keys(erreurs).length === 0;
}