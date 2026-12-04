import { useState } from "react";
import { useDonnees } from "../context/DonneesContext";
import ChampFormulaire from "../components/ChampFormulaire";
import DialogueConfirmation from "../components/DialogueConfirmation";
import Notification from "../components/Notification";
import BadgeStatut from "../components/BadgeStatut";
import { validerVisite, estValide, STATUTS_VISITE } from "../utils/validation";
import { formaterDate } from "../utils/dates";

const FORMULAIRE_VIDE = {
  logementId: "",
  nomVisiteur: "",
  telephone: "",
  date: "",
  heure: "",
  statut: "Prévue",
};
const MESSAGE_VIDE = { texte: "", type: "succes" };

export default function GestionVisites() {
  const { visites, logements, ajouter, modifier, supprimer } = useDonnees();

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
  const visitesTriees = [...visites].sort((a, b) =>
    `${a.date} ${a.heure}`.localeCompare(`${b.date} ${b.heure}`)
  );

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

    const nouvellesErreurs = validerVisite(valeurs, visites, idEnEdition);
    setErreurs(nouvellesErreurs);

    if (!estValide(nouvellesErreurs)) {
      setMessage({
        texte: "Le formulaire contient des erreurs.",
        type: "erreur",
      });
      return;
    }

    const donnees = {
      logementId: valeurs.logementId,
      nomVisiteur: valeurs.nomVisiteur.trim(),
      telephone: valeurs.telephone.trim(),
      date: valeurs.date,
      heure: valeurs.heure,
      statut: valeurs.statut,
    };

    if (idEnEdition) {
      modifier("visites", idEnEdition, donnees);
      setMessage({ texte: "Visite modifiée.", type: "succes" });
    } else {
      ajouter("visites", donnees);
      setMessage({ texte: "Visite planifiée.", type: "succes" });
    }

    annulerEdition();
  }

  function commencerEdition(visite) {
    setIdEnEdition(visite.id);
    setValeurs({
      logementId: visite.logementId,
      nomVisiteur: visite.nomVisiteur,
      telephone: visite.telephone,
      date: visite.date,
      heure: visite.heure,
      statut: visite.statut,
    });
    setErreurs({});
    setMessage(MESSAGE_VIDE);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function confirmerSuppression() {
    supprimer("visites", aSupprimer.id);
    if (idEnEdition === aSupprimer.id) annulerEdition();
    setMessage({ texte: "La visite a été supprimée.", type: "succes" });
    setASupprimer(null);
  }

  return (
    <div>
      <h2>Visites</h2>

      <Notification
        message={message.texte}
        type={message.type}
        onFermer={() => setMessage(MESSAGE_VIDE)}
      />

      <form className="carte-formulaire" onSubmit={soumettre} noValidate>
        <h3>{idEnEdition ? "Modifier la visite" : "Planifier une visite"}</h3>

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
            label="Nom du visiteur"
            nom="nomVisiteur"
            valeur={valeurs.nomVisiteur}
            erreur={erreurs.nomVisiteur}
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
            label="Date"
            nom="date"
            type="date"
            valeur={valeurs.date}
            erreur={erreurs.date}
            onChange={changerChamp}
          />

          <ChampFormulaire
            label="Heure"
            nom="heure"
            type="time"
            valeur={valeurs.heure}
            erreur={erreurs.heure}
            onChange={changerChamp}
          />

          <ChampFormulaire
            label="Statut"
            nom="statut"
            type="select"
            valeur={valeurs.statut}
            erreur={erreurs.statut}
            onChange={changerChamp}
          >
            {STATUTS_VISITE.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </ChampFormulaire>
        </div>

        <div className="formulaire-actions">
          <button type="submit" className="bouton">
            {idEnEdition ? "Enregistrer les modifications" : "Planifier"}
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
              <th>Date</th>
              <th>Logement</th>
              <th>Visiteur</th>
              <th>Téléphone</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visitesTriees.length === 0 ? (
              <tr>
                <td colSpan="6">Aucune visite enregistrée.</td>
              </tr>
            ) : (
              visitesTriees.map((v) => (
                <tr key={v.id}>
                  <td>
                    {formaterDate(v.date)} à {v.heure}
                  </td>
                  <td>{titreLogement(v.logementId)}</td>
                  <td>{v.nomVisiteur}</td>
                  <td>{v.telephone}</td>
                  <td>
                    <BadgeStatut statut={v.statut} />
                  </td>
                  <td>
                    <div className="actions-ligne">
                      <button
                        type="button"
                        className="bouton bouton-petit"
                        onClick={() => commencerEdition(v)}
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        className="bouton bouton-petit bouton-danger"
                        onClick={() => setASupprimer(v)}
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
            ? `Voulez-vous vraiment supprimer la visite de ${aSupprimer.nomVisiteur} (${titreLogement(aSupprimer.logementId)}) ? Cette action est définitive.`
            : ""
        }
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setASupprimer(null)}
      />
    </div>
  );
}