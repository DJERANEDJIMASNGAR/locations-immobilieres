import { useState } from "react";
import { useDonnees } from "../context/DonneesContext";
import ChampFormulaire from "../components/ChampFormulaire";
import DialogueConfirmation from "../components/DialogueConfirmation";
import Notification from "../components/Notification";
import { formaterLoyer } from "../components/CarteLogement";
import { validerLogement, estValide } from "../utils/validation";

const TYPES = ["Chambre", "Studio", "Appartement", "Villa"];
const NOMS_PHOTOS = ["studio", "appartement", "villa", "chambre", "salon", "cuisine"];

const FORMULAIRE_VIDE = {
  titre: "",
  type: "",
  quartier: "",
  adresse: "",
  loyer: "",
  nbChambres: "",
  proprietaireId: "",
  description: "",
  photos: [],
};
const MESSAGE_VIDE = { texte: "", type: "succes" };

export default function GestionLogements() {
  const {
    logements,
    proprietaires,
    visites,
    locations,
    ajouter,
    modifier,
    supprimer,
  } = useDonnees();

  const [valeurs, setValeurs] = useState(FORMULAIRE_VIDE);
  const [erreurs, setErreurs] = useState({});
  const [idEnEdition, setIdEnEdition] = useState(null);
  const [aSupprimer, setASupprimer] = useState(null);
  const [message, setMessage] = useState(MESSAGE_VIDE);

  function nomProprietaire(id) {
    const proprietaire = proprietaires.find((p) => p.id === id);
    return proprietaire ? proprietaire.nom : "Inconnu";
  }

  function liensDuLogement(id) {
    return {
      nbVisites: visites.filter((v) => v.logementId === id).length,
      nbLocations: locations.filter((c) => c.logementId === id).length,
    };
  }

  // Mise à jour sans mutation : on crée un nouvel objet
  function changerChamp(evenement) {
    const { name, value } = evenement.target;
    setValeurs((anciennes) => ({ ...anciennes, [name]: value }));
  }

  // Ajoute ou retire une photo en créant une nouvelle liste
  function basculerPhoto(chemin) {
    setValeurs((anciennes) => ({
      ...anciennes,
      photos: anciennes.photos.includes(chemin)
        ? anciennes.photos.filter((p) => p !== chemin)
        : [...anciennes.photos, chemin],
    }));
  }

  function annulerEdition() {
    setValeurs(FORMULAIRE_VIDE);
    setErreurs({});
    setIdEnEdition(null);
  }

  function soumettre(evenement) {
    evenement.preventDefault();

    const nouvellesErreurs = validerLogement(valeurs);
    setErreurs(nouvellesErreurs);

    if (!estValide(nouvellesErreurs)) {
      setMessage({
        texte: "Le formulaire contient des erreurs.",
        type: "erreur",
      });
      return;
    }

    const donnees = {
      titre: valeurs.titre.trim(),
      type: valeurs.type,
      quartier: valeurs.quartier.trim(),
      adresse: valeurs.adresse.trim(),
      loyer: Number(valeurs.loyer),
      nbChambres: Number(valeurs.nbChambres),
      description: valeurs.description.trim(),
      photos: valeurs.photos,
      proprietaireId: valeurs.proprietaireId,
    };

    if (idEnEdition) {
      modifier("logements", idEnEdition, donnees);
      setMessage({ texte: "Logement modifié.", type: "succes" });
    } else {
      ajouter("logements", donnees);
      setMessage({ texte: "Logement ajouté.", type: "succes" });
    }

    annulerEdition();
  }

  function commencerEdition(logement) {
    setIdEnEdition(logement.id);
    setValeurs({
      titre: logement.titre,
      type: logement.type,
      quartier: logement.quartier,
      adresse: logement.adresse,
      loyer: String(logement.loyer),
      nbChambres: String(logement.nbChambres),
      proprietaireId: logement.proprietaireId,
      description: logement.description,
      photos: [...logement.photos],
    });
    setErreurs({});
    setMessage(MESSAGE_VIDE);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Règle 8 : on ne supprime pas un logement lié à des visites ou locations
  function demanderSuppression(logement) {
    const { nbVisites, nbLocations } = liensDuLogement(logement.id);

    if (nbVisites + nbLocations > 0) {
      setMessage({
        texte: `Suppression impossible : « ${logement.titre} » est lié à ${nbVisites} visite(s) et ${nbLocations} location(s).`,
        type: "erreur",
      });
      return;
    }

    setASupprimer(logement);
  }

  function confirmerSuppression() {
    supprimer("logements", aSupprimer.id);
    if (idEnEdition === aSupprimer.id) annulerEdition();
    setMessage({
      texte: `« ${aSupprimer.titre} » a été supprimé.`,
      type: "succes",
    });
    setASupprimer(null);
  }

  return (
    <div>
      <h2>Logements</h2>

      <Notification
        message={message.texte}
        type={message.type}
        onFermer={() => setMessage(MESSAGE_VIDE)}
      />

      <form className="carte-formulaire" onSubmit={soumettre} noValidate>
        <h3>{idEnEdition ? "Modifier le logement" : "Ajouter un logement"}</h3>

        <div className="formulaire-grille">
          <ChampFormulaire
            label="Titre"
            nom="titre"
            valeur={valeurs.titre}
            erreur={erreurs.titre}
            onChange={changerChamp}
          />

          <ChampFormulaire
            label="Type"
            nom="type"
            type="select"
            valeur={valeurs.type}
            erreur={erreurs.type}
            onChange={changerChamp}
          >
            <option value="">Choisir...</option>
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </ChampFormulaire>

          <ChampFormulaire
            label="Quartier"
            nom="quartier"
            valeur={valeurs.quartier}
            erreur={erreurs.quartier}
            onChange={changerChamp}
          />

          <ChampFormulaire
            label="Adresse"
            nom="adresse"
            valeur={valeurs.adresse}
            erreur={erreurs.adresse}
            onChange={changerChamp}
          />

          <ChampFormulaire
            label="Loyer mensuel (FCFA)"
            nom="loyer"
            type="number"
            valeur={valeurs.loyer}
            erreur={erreurs.loyer}
            onChange={changerChamp}
            min="0"
            step="5000"
          />

          <ChampFormulaire
            label="Nombre de chambres"
            nom="nbChambres"
            type="number"
            valeur={valeurs.nbChambres}
            erreur={erreurs.nbChambres}
            onChange={changerChamp}
            min="0"
          />

          <ChampFormulaire
            label="Propriétaire"
            nom="proprietaireId"
            type="select"
            valeur={valeurs.proprietaireId}
            erreur={erreurs.proprietaireId}
            onChange={changerChamp}
          >
            <option value="">Choisir...</option>
            {proprietaires.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nom}
              </option>
            ))}
          </ChampFormulaire>
        </div>

        <div className="champ-pleine">
          <ChampFormulaire
            label="Description"
            nom="description"
            type="textarea"
            valeur={valeurs.description}
            erreur={erreurs.description}
            onChange={changerChamp}
          />
        </div>

        <fieldset
          className={erreurs.photos ? "groupe-photos champ-erreur" : "groupe-photos"}
        >
          <legend>Photos (au moins une)</legend>
          <div className="photos-choix">
            {NOMS_PHOTOS.map((nom) => {
              const chemin = `/images/${nom}.jpg`;
              return (
                <label key={nom} className="photo-choix">
                  <input
                    type="checkbox"
                    checked={valeurs.photos.includes(chemin)}
                    onChange={() => basculerPhoto(chemin)}
                  />
                  <img src={chemin} alt="" />
                  <span>{nom}</span>
                </label>
              );
            })}
          </div>
          {erreurs.photos && (
            <p className="message-erreur" role="alert">
              {erreurs.photos}
            </p>
          )}
        </fieldset>

        <div className="formulaire-actions">
          <button type="submit" className="bouton">
            {idEnEdition ? "Enregistrer les modifications" : "Ajouter"}
          </button>
          {idEnEdition && (
            <button
              type="button"
              className="bouton bouton-secondaire"
              onClick={annulerEdition}
            >
              Annuler
            </button>
          )}
        </div>
      </form>

      <div className="tableau-conteneur">
        <table className="tableau">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Type</th>
              <th>Quartier</th>
              <th>Loyer</th>
              <th>Propriétaire</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {logements.length === 0 ? (
              <tr>
                <td colSpan="6">Aucun logement enregistré.</td>
              </tr>
            ) : (
              logements.map((l) => (
                <tr key={l.id}>
                  <td>{l.titre}</td>
                  <td>{l.type}</td>
                  <td>{l.quartier}</td>
                  <td>{formaterLoyer(l.loyer)}</td>
                  <td>{nomProprietaire(l.proprietaireId)}</td>
                  <td>
                    <div className="actions-ligne">
                      <button
                        type="button"
                        className="bouton bouton-petit"
                        onClick={() => commencerEdition(l)}
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        className="bouton bouton-petit bouton-danger"
                        onClick={() => demanderSuppression(l)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <DialogueConfirmation
        ouvert={aSupprimer !== null}
        titre="Confirmer la suppression"
        message={
          aSupprimer
            ? `Voulez-vous vraiment supprimer « ${aSupprimer.titre} » ? Cette action est définitive.`
            : ""
        }
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setASupprimer(null)}
      />
    </div>
  );
}