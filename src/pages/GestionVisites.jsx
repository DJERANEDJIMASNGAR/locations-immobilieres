import { useDonnees } from "../context/DonneesContext";

export default function GestionVisites() {
  const { visites } = useDonnees();

  return (
    <div>
      <h2>Visites</h2>
      <p>{visites.length} visites enregistrées.</p>
    </div>
  );
}