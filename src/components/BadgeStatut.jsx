const COULEURS = {
  "Prévue": "bleu",
  "À venir": "bleu",
  "Effectuée": "vert",
  "En cours": "vert",
  "Annulée": "gris",
  "Terminée": "gris",
};

export default function BadgeStatut({ statut }) {
  return (
    <span className={`badge badge-${COULEURS[statut] ?? "gris"}`}>
      {statut}
    </span>
  );
}