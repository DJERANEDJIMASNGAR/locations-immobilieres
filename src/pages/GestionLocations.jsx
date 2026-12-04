import { useState } from "react";
import { useDonnees } from "../context/DonneesContext";
import ChampFormulaire from "../components/ChampFormulaire";
import DialogueConfirmation from "../components/DialogueConfirmation";
import Notification from "../components/Notification";
import BadgeStatut from "../components/BadgeStatut";
import { formaterLoyer } from "../components/CarteLogement";
import { validerLocation, estValide } from "../utils/validation";
import { formaterDate, statutLocation } from "../utils/dates";

const FORMULAIRE_VIDE = {
  logementId: "",
  nomLocataire: "",
  telephone: "",
  dateDebut: "",
  dateFin: "",
  loyerMensuel: "",
};
const MESSAGE_VIDE = { texte: "", type: "succes" };

export default function GestionLocations() {
  const { locations, logements, ajouter, modifier, supprimer } = useDonnees();

  const [valeurs, setValeurs] = useState(FORMULAIRE_VIDE);
  const [erreurs, setErreurs] = useState({});
  const [idEnEdition, setIdEnEdition] = useState(null);
  const [aSupprimer, setASupprimer] = useState(null);
  const [message, setMessage] = useState(MESSAGE_VIDE);

  function titreLogement(id) {
    const logement = logements.find((l) => l.id === id);
    return logement ? logement.titre : "Logement inconnu";
  }

  // On trie une copie : la liste d'origine n'est jamais modifiée
  const locationsTriees = [...locations].sort((a, b) =>
    b.dateDebut.localeCompare(a.dateDebut)
  );

  // Mise à jour sans mutation. Le loyer du logement est proposé automatiquement.
  function changerChamp(evenement) {
    const { name, value } = evenement.target;

    setValeurs((anciennes) => {
      const nouvelles = { ...anciennes, [name]: value };

      if (name === "logementId" && !anciennes.loyerMensuel) {
        const logement = logements.find((l) => l.id === value);
        if (logement) nouvelles.loyerMensuel = String(logement.loyer);
      }

      return nouvelles;
    });
  }

  function annulerEdition() {
    setValeurs(FORMULAIRE_VIDE);
    setErreurs({});
    setIdEnEdition(null);
  }

  function soumettre(evenement) {
    evenement.preventDefault();

    const nouvellesErreurs = validerLocation(valeurs, locations, idEnEdition);
    setErreurs(nouvellesErreurs);

    if (!estValide(nouvellesErreurs)) {
      setMessage({
        texte: nouvellesErreurs.periode
          ? "Location refusée : cette période est déjà occupée."
          : "Le formulaire contient des erreurs.",
        type: "erreur",
      });
      return;
    }

    const donnees = {
      logementId: valeurs.logementId,
      nomLocataire: valeurs.nomLocataire.trim(),
      telephone: valeurs.telephone.trim(),
      dateDebut: valeurs.dateDebut,
      dateFin: valeurs.dateFin,
      loyerMensuel: Number(valeurs.loyerMensuel),
    };

    if (idEnEdition) {
      modifier("locations", idEnEdition, donnees);
      setMessage({ texte: "Location modifiée.", type: "succes" });
    } else {
      ajouter("locations", donnees);
      setMessage({ texte: "Location enregistrée.", type: "succes" });
    }

    annulerEdition();
  }

  function commencerEdition(location) {
    setIdEnEdition(location.id);
    setValeurs({
      logementId: location.logementId,
      nomLocataire: location.nomLocataire,
      telephone: location.telephone,
      dateDebut: location.dateDebut,
      dateFin: location.dateFin,
      loyerMensuel: String(location.loyerMensuel),
    });
    setErreurs({});
    setMessage(MESSAGE_VIDE);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function confirmerSuppression() {
    supprimer("locations", aSupprimer.id);
    if (idEnEdition === aSupprimer.id) annulerEdition();
    setMessage({ texte: "La location a été supprimée.", type: "succes" });
    setASupprimer(null);
  }

  return (
    <div>
      <h2>Locations</h2>

      <Notification
        message={message.texte}
        type={message.type}
        onFermer={() => setMessage(MESSAGE_VIDE)}
      />

      <form className="carte-formulaire" onSubmit={soumettre} noValidate>
        <h3>
          {idEnEdition ? "Modifier la location" : "Enregistrer une location"}
        </h3>

        <div className="formulaire-grille">
          <ChampFormulaire
            label="Logement"
            nom="logementId"
            type="select"
            valeur={valeurs.logementId}
            erreur={erreurs.logementId}
            onChange={changerChamp}
          >
            <option value="">Choisir...</option>
            {logements.map((l) => (
              <option key={l.id} value={l.id}>
                {l.titre}
              </option>
            ))}
          </ChampFormulaire>

          <ChampFormulaire
            label="Nom du locataire"
            nom="nomLocataire"
            valeur={valeurs.nomLocataire}
            erreur={erreurs.nomLocataire}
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
            label="Date de début"
            nom="dateDebut"
            type="date"
            valeur={valeurs.dateDebut}
            erreur={erreurs.dateDebut}
            onChange={changerChamp}
          />

          <ChampFormulaire
            label="Date de fin"
            nom="dateFin"
            type="date"
            valeur={valeurs.dateFin}
            erreur={erreurs.dateFin}
            onChange={changerChamp}
          />

          <ChampFormulaire
            label="Loyer mensuel (FCFA)"
            nom="loyerMensuel"
            type="number"
            valeur={valeurs.loyerMensuel}
            erreur={erreurs.loyerMensuel}
            onChange={changerChamp}
            min="0"
            step="5000"
          />
        </div>

        {erreurs.periode && (
          <div className="champ-pleine">
            <p className="message-erreur" role="alert">
              {erreurs.periode}
            </p>
          </div>
        )}

        <div className="formulaire-actions">
          <button type="submit" className="bouton">
            {idEnEdition ? "Enregistrer les modifications" : "Enregistrer"}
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
              <th>Logement</th>
              <th>Locataire</th>
              <th>Période</th>
              <th>Loyer</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {locationsTriees.length === 0 ? (
              <tr>
                <td colSpan="6">Aucune location enregistrée.</td>
              </tr>
            ) : (
              locationsTriees.map((c) => (
                <tr key={c.id}>
                  <td>{titreLogement(c.logementId)}</td>
                  <td>{c.nomLocataire}</td>
                  <td>
                    {formaterDate(c.dateDebut)} au {formaterDate(c.dateFin)}
                  </td>
                  <td>{formaterLoyer(c.loyerMensuel)}</td>
                  <td>
                    <BadgeStatut statut={statutLocation(c)} />
                  </td>
                  <td>
                    <div className="actions-ligne">
                      <button
                        type="button"
                        className="bouton bouton-petit"
                        onClick={() => commencerEdition(c)}
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        className="bouton bouton-petit bouton-danger"
                        onClick={() => setASupprimer(c)}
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
            ? `Voulez-vous vraiment supprimer la location de ${aSupprimer.nomLocataire} (${titreLogement(aSupprimer.logementId)}) ? Cette action est définitive.`
            : ""
        }
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setASupprimer(null)}
      />
    </div>
  );
}