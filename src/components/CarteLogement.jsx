import { Link } from "react-router";
import BadgeDisponibilite from "./BadgeDisponibilite";

export function formaterLoyer(loyer) {
  return `${loyer.toLocaleString("fr-FR")} FCFA / mois`;
}

export default function CarteLogement({ logement }) {
  return (
    <article className="carte">
      <img
        src={logement.photos[0]}
        alt={logement.titre}
        className="carte-photo"
        loading="lazy"
      />
      <div className="carte-corps">
        <div className="rangee-etiquettes">
          <span className="etiquette">{logement.type}</span>
          <BadgeDisponibilite logementId={logement.id} />
        </div>
        <h2 className="carte-titre">{logement.titre}</h2>
        <p className="carte-quartier">📍 {logement.quartier}</p>
        <p className="carte-details">
          {logement.nbChambres}{" "}
          {logement.nbChambres > 1 ? "chambres" : "chambre"}
        </p>
        <p className="carte-loyer">{formaterLoyer(logement.loyer)}</p>
        <Link to={`/annonces/${logement.id}`} className="bouton">
          Voir le détail
        </Link>
      </div>
    </article>
  );
}