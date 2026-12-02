import { useState } from "react";
import { useDonnees } from "../context/DonneesContext";
import CarteLogement from "../components/CarteLogement";
import FiltresAnnonces from "../components/FiltresAnnonces";

const FILTRES_VIDES = { quartier: "", type: "", prixMin: "", prixMax: "" };

function valeursUniques(liste, champ) {
  return [...new Set(liste.map((element) => element[champ]))].sort((a, b) =>
    a.localeCompare(b, "fr")
  );
}

export default function Annonces() {
  const { logements } = useDonnees();
  const [filtres, setFiltres] = useState(FILTRES_VIDES);

  const quartiers = valeursUniques(logements, "quartier");
  const types = valeursUniques(logements, "type");

  // Mise à jour sans mutation : on crée un nouvel objet
  function changerFiltre(nom, valeur) {
    setFiltres((anciens) => ({ ...anciens, [nom]: valeur }));
  }

  const resultats = logements.filter((logement) => {
    const okQuartier = !filtres.quartier || logement.quartier === filtres.quartier;
    const okType = !filtres.type || logement.type === filtres.type;
    const okMin = filtres.prixMin === "" || logement.loyer >= Number(filtres.prixMin);
    const okMax = filtres.prixMax === "" || logement.loyer <= Number(filtres.prixMax);
    return okQuartier && okType && okMin && okMax;
  });

  return (
    <section>
      <h1>Annonces</h1>

      <FiltresAnnonces
        filtres={filtres}
        quartiers={quartiers}
        types={types}
        onChange={changerFiltre}
        onReinitialiser={() => setFiltres(FILTRES_VIDES)}
      />

      <p>
        {resultats.length} {resultats.length > 1 ? "logements" : "logement"} sur{" "}
        {logements.length}
      </p>

      {resultats.length === 0 ? (
        <p className="vide" role="status">
          Aucun logement ne correspond à votre recherche.
        </p>
      ) : (
        <div className="grille">
          {resultats.map((logement) => (
            <CarteLogement key={logement.id} logement={logement} />
          ))}
        </div>
      )}
    </section>
  );
}