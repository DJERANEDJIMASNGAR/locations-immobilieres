export default function CarteIndicateur({
  titre,
  valeur,
  detail,
  couleur = "bleu",
}) {
  return (
    <article className={`indicateur indicateur-${couleur}`}>
      <h2 className="indicateur-titre">{titre}</h2>
      <p className="indicateur-valeur">{valeur}</p>
      {detail && <p className="indicateur-detail">{detail}</p>}
    </article>
  );
}