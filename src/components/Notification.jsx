export default function Notification({ message, type = "succes", onFermer }) {
  if (!message) return null;

  return (
    <div
      className={`notification notification-${type}`}
      role={type === "erreur" ? "alert" : "status"}
    >
      <span>{message}</span>
      <button type="button" onClick={onFermer} aria-label="Fermer le message">
        ×
      </button>
    </div>
  );
}