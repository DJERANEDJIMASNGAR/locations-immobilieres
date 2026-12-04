import { useState } from "react";
import { useDonnees } from "../context/DonneesContext";
import CarteIndicateur from "../components/CarteIndicateur";
import ListeEcheances from "../components/ListeEcheances";
import DialogueConfirmation from "../components/DialogueConfirmation";
import { calculerIndicateurs, calculerEcheances } from "../utils/indicateurs";
import { aujourdhui, formaterDate } from "../utils/dates";

export default function TableauDeBord() {
  const { logements, visites, locations, reinitialiser } = useDonnees();
  const [confirmation, setConfirmation] = useState(false);

  const reference = aujourdhui();
  const indicateurs = calculerIndicateurs(
    { logements, visites, locations },
    reference
  );
  const echeances = calculerEcheances(locations, reference);
  const types = Object.entries(indicateurs.repartitionParType);

  return (
    <section>
      <h1>Tableau de bord</h1>
      <p>Situation au {formaterDate(reference)}</p>

      <div className="grille-indicateurs">
        <CarteIndicateur
          titre="Logements"
          valeur={indicateurs.totalLogements}
          detail="enregistrés"
        />
        <CarteIndicateur
          titre="Disponibles"
          valeur={indicateurs.logementsDisponibles}
          detail={`${indicateurs.logementsOccupes} occupé(s)`}
          couleur="vert"
        />
        <CarteIndicateur
          titre="Taux d'occupation"
          valeur={`${indicateurs.tauxOccupation} %`}
          detail="des logements"
          couleur="orange"
        />
        <CarteIndicateur
          titre="Visites prévues"
          valeur={indicateurs.visitesPrevues}
          detail="à venir"
        />
        <CarteIndicateur
          titre="Locations en cours"
          valeur={indicateurs.locationsEnCours}
          detail="contrats actifs"
          couleur="vert"
        />
        <CarteIndicateur
          titre="Loyers mensuels"
          valeur={indicateurs.loyersEnCours.toLocaleString("fr-FR")}
          detail="FCFA par mois (locations en cours)"
          couleur="orange"
        />
        <CarteIndicateur
          titre="Loyer moyen"
          valeur={indicateurs.loyerMoyen.toLocaleString("fr-FR")}
          detail="FCFA par logement"
        />
      </div>

      <h2>Répartition par type</h2>
      <ul className="repartition">
        {types.map(([type, nombre]) => (
          <li key={type}>
            <span className="repartition-nom">{type}</span>
            <div className="barre">
              <div
                className="barre-remplie"
                style={{
                  width: `${(nombre / indicateurs.totalLogements) * 100}%`,
                }}
              />
            </div>
            <span className="repartition-nombre">{nombre}</span>
          </li>
        ))}
      </ul>

      <h2>Échéances des locations en cours</h2>
      <ListeEcheances echeances={echeances} logements={logements} />

      <div className="zone-reinitialisation">
        <p>
          Les modifications sont enregistrées dans ce navigateur. Vous pouvez
          revenir aux données de départ.
        </p>
        <button
          type="button"
          className="bouton bouton-secondaire"
          onClick={() => setConfirmation(true)}
        >
          Réinitialiser les données
        </button>
      </div>

      <DialogueConfirmation
        ouvert={confirmation}
        titre="Réinitialiser les données"
        message="Toutes vos modifications seront perdues et les données d'origine seront rechargées. Voulez-vous continuer ?"
        texteConfirmer="Réinitialiser"
        onConfirmer={() => {
          setConfirmation(false);
          reinitialiser();
        }}
        onAnnuler={() => setConfirmation(false)}
      />
    </section>
  );
}