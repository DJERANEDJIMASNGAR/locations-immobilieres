import {
  aujourdhui,
  estOccupe,
  joursRestants,
  statutLocation,
} from "./dates.js";

export function calculerIndicateurs(
  { logements, visites, locations },
  reference = aujourdhui()
) {
  // filter : on garde seulement les éléments qui correspondent
  const locationsEnCours = locations.filter(
    (l) => statutLocation(l, reference) === "En cours"
  );
  const logementsOccupes = logements.filter((l) =>
    estOccupe(locations, l.id, reference)
  );
  const visitesPrevues = visites.filter((v) => v.statut === "Prévue");

  // reduce : on additionne les valeurs en une seule
  const loyersEnCours = locationsEnCours.reduce(
    (total, l) => total + l.loyerMensuel,
    0
  );
  const sommeLoyers = logements.reduce((total, l) => total + l.loyer, 0);

  // reduce : on construit un nouvel objet sans modifier l'ancien
  const repartitionParType = logements.reduce(
    (compteurs, l) => ({
      ...compteurs,
      [l.type]: (compteurs[l.type] ?? 0) + 1,
    }),
    {}
  );

  const total = logements.length;

  return {
    totalLogements: total,
    logementsOccupes: logementsOccupes.length,
    logementsDisponibles: total - logementsOccupes.length,
    tauxOccupation:
      total === 0 ? 0 : Math.round((logementsOccupes.length / total) * 100),
    visitesPrevues: visitesPrevues.length,
    locationsEnCours: locationsEnCours.length,
    loyersEnCours,
    loyerMoyen: total === 0 ? 0 : Math.round(sommeLoyers / total),
    repartitionParType,
  };
}

// Locations en cours, de la plus proche échéance à la plus lointaine
export function calculerEcheances(locations, reference = aujourdhui()) {
  return locations
    .filter((l) => statutLocation(l, reference) === "En cours")
    .map((l) => ({ ...l, joursRestants: joursRestants(l.dateFin, reference) }))
    .sort((a, b) => a.dateFin.localeCompare(b.dateFin));
}