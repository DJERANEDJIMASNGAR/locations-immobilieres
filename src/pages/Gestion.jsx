import { NavLink, Outlet } from "react-router";

const rubriques = [
  { chemin: "logements", texte: "Logements" },
  { chemin: "proprietaires", texte: "Propriétaires" },
  { chemin: "visites", texte: "Visites" },
  { chemin: "locations", texte: "Locations" },
];

export default function Gestion() {
  return (
    <section>
      <h1>Gestion</h1>

      <nav className="onglets" aria-label="Rubriques de gestion">
        {rubriques.map((rubrique) => (
          <NavLink key={rubrique.chemin} to={rubrique.chemin}>
            {rubrique.texte}
          </NavLink>
        ))}
      </nav>

      <Outlet />
    </section>
  );
}