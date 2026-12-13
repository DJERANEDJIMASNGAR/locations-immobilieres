import { useEffect, useState } from "react";
import { DonneesContext } from "./DonneesContext";
import {
  chargerDonnees,
  sauvegarderDonnees,
  effacerSauvegarde,
} from "../services/stockage";

export default function DonneesProvider({ children }) {
  const [donnees, setDonnees] = useState(null);
  const [erreur, setErreur] = useState("");
  const [tentative, setTentative] = useState(0);

  // Chargement au démarrage ou après « Réessayer »
  useEffect(() => {
    let actif = true;

    chargerDonnees()
      .then((resultat) => actif && setDonnees(resultat))
      .catch((e) => actif && setErreur(e.message));

    return () => {
      actif = false;
    };
  }, [tentative]);

  // Sauvegarde après chaque modification
  useEffect(() => {
    if (donnees && !sauvegarderDonnees(donnees)) {
      alert("La sauvegarde locale a échoué.");
    }
  }, [donnees]);

  // Ajout sans mutation
  function ajouter(collection, element) {
    const id = `${collection[0].toUpperCase()}-${Date.now()}`;
    setDonnees((anciennes) => ({
      ...anciennes,
      [collection]: [...anciennes[collection], { ...element, id }],
    }));
  }

  // Modification sans mutation
  function modifier(collection, id, changements) {
    setDonnees((anciennes) => ({
      ...anciennes,
      [collection]: anciennes[collection].map((e) =>
        e.id === id ? { ...e, ...changements, id } : e
      ),
    }));
  }

  // Suppression sans mutation
  function supprimer(collection, id) {
    setDonnees((anciennes) => ({
      ...anciennes,
      [collection]: anciennes[collection].filter((e) => e.id !== id),
    }));
  }

  function reessayer() {
    setErreur("");
    setTentative((n) => n + 1);
  }

  function reinitialiser() {
    effacerSauvegarde();
    setDonnees(null);
    reessayer();
  }

  if (erreur) {
    return (
      <div className="ecran-etat ecran-erreur" role="alert">
        <h1>Chargement impossible</h1>
        <p>{erreur}</p>
        <button type="button" className="bouton" onClick={reessayer}>
          Réessayer
        </button>
      </div>
    );
  }

  if (!donnees) {
    return (
      <div className="ecran-etat" role="status">
        <p>Chargement des données...</p>
      </div>
    );
  }

  const valeur = { ...donnees, ajouter, modifier, supprimer, reinitialiser };

  return (
    <DonneesContext.Provider value={valeur}>
      {children}
    </DonneesContext.Provider>
  );
}