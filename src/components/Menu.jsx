import { NavLink } from "react-router";

const liens = [
  { chemin: "/", texte: "Accueil", exact: true },
  { chemin: "/annonces", texte: "Annonces" },
  { chemin: "/gestion", texte: "Gestion" },
  { chemin: "/tableau-de-bord", texte: "Tableau de bord" },
];

export default function Menu() {
  return (
    <header className="entete">
      <span className="logo">🏠 Locations immobilières</span>
      <nav aria-label="Menu principal">
        {liens.map((lien) => (
          <NavLink key={lien.chemin} to={lien.chemin} end={lien.exact}>
            {lien.texte}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}