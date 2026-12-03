const TELEPHONE = /^\+?[0-9 ]{8,20}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

export function estValide(erreurs) {
  return Object.keys(erreurs).length === 0;
}