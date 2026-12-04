import { Link, useParams } from "react-router";
import { useDonnees } from "../context/DonneesContext";
import GaleriePhotos from "../components/GaleriePhotos";
import BadgeDisponibilite from "../components/BadgeDisponibilite";
import { formaterLoyer } from "../components/CarteLogement";

export default function DetailAnnonce() {
  const { id } = useParams();
  const { logements, proprietaires } = useDonnees();

  const logement = logements.find((l) => l.id === id);

  if (!logement) {
    return (
      <section>
        <h1>Logement introuvable</h1>
        <p>Aucun logement ne porte l'identifiant « {id} ».</p>
        <Link to="/annonces">Retour aux annonces</Link>
      </section>
    );
  }

  const proprietaire = proprietaires.find(
    (p) => p.id === logement.proprietaireId
  );

  return (
    <section>
      <Link to="/annonces">← Retour aux annonces</Link>
      <h1>{logement.titre}</h1>

      <div className="detail">
        <GaleriePhotos photos={logement.photos} titre={logement.titre} />

        <aside className="detail-infos">
          <div className="rangee-etiquettes">
            <span className="etiquette">{logement.type}</span>
            <BadgeDisponibilite logementId={logement.id} />
          </div>
          <p className="carte-loyer">{formaterLoyer(logement.loyer)}</p>

          <ul className="liste-infos">
            <li>
              <strong>Quartier :</strong> {logement.quartier}
            </li>
            <li>
              <strong>Adresse :</strong> {logement.adresse}
            </li>
            <li>
              <strong>Chambres :</strong> {logement.nbChambres}
            </li>
            <li>
              <strong>Propriétaire :</strong>{" "}
              {proprietaire ? proprietaire.nom : "Inconnu"}
            </li>
          </ul>

          <h2>Description</h2>
          <p>{logement.description}</p>
        </aside>
      </div>
    </section>
  );
}