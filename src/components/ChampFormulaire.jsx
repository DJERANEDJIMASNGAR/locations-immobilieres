export default function ChampFormulaire({
  label,
  nom,
  type = "text",
  valeur,
  erreur,
  onChange,
  children,
  ...autres
}) {
  const idChamp = `champ-${nom}`;
  const idErreur = `${idChamp}-erreur`;

  const proprietes = {
    id: idChamp,
    name: nom,
    value: valeur,
    onChange,
    "aria-invalid": erreur ? "true" : "false",
    "aria-describedby": erreur ? idErreur : undefined,
    ...autres,
  };

  return (
    <div className={erreur ? "champ champ-erreur" : "champ"}>
      <label htmlFor={idChamp}>{label}</label>

      {type === "select" ? (
        <select {...proprietes}>{children}</select>
      ) : type === "textarea" ? (
        <textarea rows="3" {...proprietes} />
      ) : (
        <input type={type} {...proprietes} />
      )}

      {erreur && (
        <p id={idErreur} className="message-erreur" role="alert">
          {erreur}
        </p>
      )}
    </div>
  );
}