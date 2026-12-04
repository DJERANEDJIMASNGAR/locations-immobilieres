// Les dates sont au format "AAAA-MM-JJ" : comparer ces textes suffit.

// Deux périodes se chevauchent si l'une commence avant la fin de l'autre
// (les dates de début et de fin sont incluses).
export function periodesSeChevauchent(debutA, finA, debutB, finB) {
  return debutA <= finB && debutB <= finA;
}

// Retourne la location qui occupe déjà le logement sur cette période,
// ou undefined si la période est libre.
export function trouverConflit(locations, logementId, debut, fin, idIgnore = null) {
  return locations.find(
    (l) =>
      l.logementId === logementId &&
      l.id !== idIgnore &&
      periodesSeChevauchent(debut, fin, l.dateDebut, l.dateFin)
  );
}

// Date du jour au format AAAA-MM-JJ (heure locale)
export function aujourdhui() {
  const maintenant = new Date();
  const mois = String(maintenant.getMonth() + 1).padStart(2, "0");
  const jour = String(maintenant.getDate()).padStart(2, "0");
  return `${maintenant.getFullYear()}-${mois}-${jour}`;
}

export function statutLocation(location, reference = aujourdhui()) {
  if (location.dateFin < reference) return "Terminée";
  if (location.dateDebut > reference) return "À venir";
  return "En cours";
}

export function estOccupe(locations, logementId, reference = aujourdhui()) {
  return locations.some(
    (l) =>
      l.logementId === logementId && statutLocation(l, reference) === "En cours"
  );
}

export function joursRestants(dateFin, reference = aujourdhui()) {
  const MS_PAR_JOUR = 24 * 60 * 60 * 1000;
  const fin = new Date(`${dateFin}T00:00:00Z`);
  const debut = new Date(`${reference}T00:00:00Z`);
  return Math.round((fin - debut) / MS_PAR_JOUR);
}

// 2026-12-31 devient 31/12/2026
export function formaterDate(dateIso) {
  const [annee, mois, jour] = dateIso.split("-");
  return `${jour}/${mois}/${annee}`;
}