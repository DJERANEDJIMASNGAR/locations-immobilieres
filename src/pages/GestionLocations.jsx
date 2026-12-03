import { useDonnees } from "../context/DonneesContext";

export default function GestionLocations() {
  const { locations } = useDonnees();

  return (
    <div>
      <h2>Locations</h2>
      <p>{locations.length} locations enregistrées.</p>
    </div>
  );
}