import { useState } from "react";
import { useDonnees } from "../context/DonneesContext";
import ChampFormulaire from "../components/ChampFormulaire";
import DialogueConfirmation from "../components/DialogueConfirmation";
import Notification from "../components/Notification";
import { validerProprietaire, estValide } from "../utils/validation";

const FORMULAIRE_VIDE = { nom: "", telephone: "", email: "" };
const MESSAGE_VIDE = { texte: "", type: "succes" };

export default function GestionProprietaires() {
  const { proprietaires, logements, ajouter, modifier, supprimer } =
    useDonnees();

  const [valeurs, setValeurs] = useState(FORMULAIRE_VIDE);
  const [erreurs, setErreurs] = useState({});
  const [idEnEdition, setIdEnEdition] = useState(null);
  const [aSupprimer, setASupprimer] = useState(null);
  const [message, setMessage] = useState(MESSAGE_VIDE);

  function nombreLogements(id) {
    return logements.filter((l) => l.proprietaireId === id).length;
  }

  // Mise à jour sans mutation : on crée un nouvel objet
  function changerChamp(evenement) {
    const { name, value } = evenement.target;
    setValeurs((anciennes) => ({ ...anciennes, [name]: value }));
  }

  function annulerEdition() {
    setValeurs(FORMULAIRE_VIDE);
    setErreurs({});
    setIdEnEdition(null);
  }

  function soumettre(evenement) {
    evenement.preventDefault();

    const nouvellesErreurs = validerProprietaire(valeurs);
    setErreurs(nouvellesErreurs);

    if (!estValide(nouvellesErreurs)) {
      setMessage({
        texte: "Le formulaire contient des erreurs.",
        type: "erreur",
      });
      return;
    }

    const donnees = {
      nom: valeurs.nom.trim(),
      telephone: valeurs.telephone.trim(),
      email: valeurs.email.trim(),
    };

    if (idEnEdition) {
      modifier("proprietaires", idEnEdition, donnees);
      setMessage({ texte: "Propriétaire modifié.", type: "succes" });
    } else {
      ajouter("proprietaires", donnees);
      setMessage({ texte: "Propriétaire ajouté.", type: "succes" });
    }

    annulerEdition();
  }

  function commencerEdition(proprietaire) {
    setIdEnEdition(proprietaire.id);
    setValeurs({
      nom: proprietaire.nom,
      telephone: proprietaire.telephone,
      email: proprietaire.email,
    });
    setErreurs({});
    setMessage(MESSAGE_VIDE);
  }

  // Règle 7 : on ne supprime pas un propriétaire qui possède des logements
  function demanderSuppression(proprietaire) {
    const nb = nombreLogements(proprietaire.id);

    if (nb > 0) {
      setMessage({
        texte: `Suppression impossible : ${proprietaire.nom} possède ${nb} logement${nb > 1 ? "s" : ""}.`,
        type: "erreur",
      });
      return;
    }

    setASupprimer(proprietaire);
  }

  function confirmerSuppression() {
    supprimer("proprietaires", aSupprimer.id);
    if (idEnEdition === aSupprimer.id) annulerEdition();
    setMessage({ texte: `${aSupprimer.nom} a été supprimé.`, type: "succes" });
    setASupprimer(null);
  }

  return (
    <div>
      <h2>Propriétaires</h2>

      <Notification
        message={message.texte}
        type={message.type}
        onFermer={() => setMessage(MESSAGE_VIDE)}
      />

      <form className="carte-formulaire" onSubmit={soumettre} noValidate>
        <h3>
          {idEnEdition ? "Modifier le propriétaire" : "Ajouter un propriétaire"}
        </h3>

        <div className="formulaire-grille">
          <ChampFormulaire
            label="Nom complet"
            nom="nom"
            valeur={valeurs.nom}
            erreur={erreurs.nom}
            onChange={changerChamp}
          />
          <ChampFormulaire
            label="Téléphone"
            nom="telephone"
            type="tel"
            valeur={valeurs.telephone}
            erreur={erreurs.telephone}
            onChange={changerChamp}
            placeholder="+235 60 00 00 00"
          />
          <ChampFormulaire
            label="Adresse e-mail"
            nom="email"
            type="email"
            valeur={valeurs.email}
            erreur={erreurs.email}
            onChange={changerChamp}
          />
        </div>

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
              <th>Nom</th>
              <th>Téléphone</th>
              <th>E-mail</th>
              <th>Logements</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {proprietaires.length === 0 ? (
              <tr>
                <td colSpan="5">Aucun propriétaire enregistré.</td>
              </tr>
            ) : (
              proprietaires.map((p) => (
                <tr key={p.id}>
                  <td>{p.nom}</td>
                  <td>{p.telephone}</td>
                  <td>{p.email}</td>
                  <td>{nombreLogements(p.id)}</td>
                  <td>
                    <div className="actions-ligne">
                      <button
                        type="button"
                        className="bouton bouton-petit"
                        onClick={() => commencerEdition(p)}
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        className="bouton bouton-petit bouton-danger"
                        onClick={() => demanderSuppression(p)}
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
            ? `Voulez-vous vraiment supprimer ${aSupprimer.nom} ? Cette action est définitive.`
            : ""
        }
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setASupprimer(null)}
      />
    </div>
  );
}