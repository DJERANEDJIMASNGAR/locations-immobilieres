import { useParams } from "react-router";

export default function DetailAnnonce() {
  const { id } = useParams();

  return (
    <section>
      <h1>Détails du logement</h1>
      <p>Identifiant : {id}</p>
    </section>
  );
}