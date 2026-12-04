import { formaterDate } from "../utils/dates";

const SEUIL_ALERTE = 30;

export default function ListeEcheances({ echeances, logements }) {
  if (echeances.length === 0) {
    return <p className="vide">Aucune location en cours.</p>;
  }

  function titreLogement(id) {
    const logement = logements.find((l) => l.id === id);
    return logement ? logement.titre : "Logement inconnu";
  }

  return (
    <div className="tableau-conteneur">
      <table className="tableau">
        <thead>
          <tr>
            <th>Logement</th>
            <th>Locataire</th>
            <th>Fin de location</th>
            <th>Échéance</th>
          </tr>
        </thead>
        <tbody>
          {echeances.map((e) => (
            <tr key={e.id}>
              <td>{titreLogement(e.logementId)}</td>
              <td>{e.nomLocataire}</td>
              <td>{formaterDate(e.dateFin)}</td>
              <td>
                <span
                  className={`badge ${e.joursRestants <= SEUIL_ALERTE ? "badge-orange" : "badge-vert"}`}
                >
                  {e.joursRestants === 0
                    ? "Dernier jour"
                    : `Dans ${e.joursRestants} jour${e.joursRestants > 1 ? "s" : ""}`}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}