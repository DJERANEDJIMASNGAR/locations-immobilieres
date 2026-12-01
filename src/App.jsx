import { useDonnees } from "./context/DonneesContext";

export default function App() {
  const { proprietaires, logements, visites, locations } = useDonnees();

  return (
    <main>
      <h1>Locations immobilières</h1>
      <p>Propriétaires : {proprietaires.length}</p>
      <p>Logements : {logements.length}</p>
      <p>Visites : {visites.length}</p>
      <p>Locations : {locations.length}</p>
    </main>
  );
}