import { useEffect } from "react";

export default function DialogueConfirmation({
  ouvert,
  titre,
  message,
  texteConfirmer = "Supprimer",
  onConfirmer,
  onAnnuler,
}) {
  // La touche Échap ferme la fenêtre
  useEffect(() => {
    if (!ouvert) return;

    function surTouche(evenement) {
      if (evenement.key === "Escape") onAnnuler();
    }

    window.addEventListener("keydown", surTouche);
    return () => window.removeEventListener("keydown", surTouche);
  }, [ouvert, onAnnuler]);

  if (!ouvert) return null;

  return (
    <div className="fond-dialogue" onClick={onAnnuler}>
      <div
        className="dialogue"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dialogue-titre"
        aria-describedby="dialogue-message"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="dialogue-titre">{titre}</h2>
        <p id="dialogue-message">{message}</p>

        <div className="dialogue-actions">
          <button
            type="button"
            className="bouton bouton-secondaire"
            onClick={onAnnuler}
          >
            Annuler
          </button>
          <button
            type="button"
            className="bouton bouton-danger"
            onClick={onConfirmer}
          >
            {texteConfirmer}
          </button>
        </div>
      </div>
    </div>
  );
}