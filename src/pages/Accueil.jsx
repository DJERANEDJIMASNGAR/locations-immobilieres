import { Link } from "react-router";
import { useDonnees } from "../context/DonneesContext";
import CarteLogement from "../components/CarteLogement";
import { estOccupe } from "../utils/dates";

const RACCOURCIS = [
  {
    chemin: "/annonces",
    titre: "Parcourir les annonces",
    texte:
      "Filtrez par quartier, type et prix, puis consultez les photos et les détails.",
  },
  {
    chemin: "/gestion",
    titre: "Gérer le parc",
    texte:
      "Ajoutez des logements, planifiez des visites et enregistrez des locations.",
  },
  {
    chemin: "/tableau-de-bord",
    titre: "Suivre l'activité",
    texte:
      "Consultez les indicateurs, l'occupation et les échéances des locations.",
  },
];

export default function Accueil() {
  const { logements, locations } = useDonnees();

  const disponibles = logements.filter((l) => !estOccupe(locations, l.id));
  const aLaUne = disponibles.slice(0, 3);
  const nombreQuartiers = new Set(logements.map((l) => l.quartier)).size;

  return (
    <section>
      <div className="hero">
        <h1>Trouvez votre logement</h1>
        <p>
          Consultez les annonces, planifiez une visite et suivez vos locations,
          le tout sur une seule application.
        </p>
        <Link to="/annonces" className="bouton bouton-clair">
          Voir les annonces
        </Link>

        <ul className="hero-chiffres">
          <li>
            <strong>{disponibles.length}</strong>{" "}
            {disponibles.length > 1
              ? "logements disponibles"
              : "logement disponible"}
          </li>
          <li>
            <strong>{nombreQuartiers}</strong>{" "}
            {nombreQuartiers > 1 ? "quartiers" : "quartier"}
          </li>
        </ul>
      </div>

      <h2>Logements à la une</h2>
      {aLaUne.length === 0 ? (
        <p className="vide">Aucun logement disponible pour le moment.</p>
      ) : (
        <div className="grille">
          {aLaUne.map((logement) => (
            <CarteLogement key={logement.id} logement={logement} />
          ))}
        </div>
      )}

      <h2>Que souhaitez-vous faire ?</h2>
      <div className="raccourcis">
        {RACCOURCIS.map((raccourci) => (
          <Link
            key={raccourci.chemin}
            to={raccourci.chemin}
            className="raccourci"
          >
            <h3>{raccourci.titre}</h3>
            <p>{raccourci.texte}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}