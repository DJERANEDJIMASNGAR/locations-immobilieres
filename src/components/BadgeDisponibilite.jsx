import { useDonnees } from "../context/DonneesContext";
import { aujourdhui, formaterDate, statutLocation } from "../utils/dates";

export default function BadgeDisponibilite({ logementId }) {
  const { locations } = useDonnees();
  const reference = aujourdhui();

  const locationEnCours = locations.find(
    (l) =>
      l.logementId === logementId &&
      statutLocation(l, reference) === "En cours"
  );

  if (locationEnCours) {
    return (
      <span className="badge badge-orange">
        Occupé jusqu'au {formaterDate(locationEnCours.dateFin)}
      </span>
    );
  }

  return <span className="badge badge-vert">Disponible</span>;
}