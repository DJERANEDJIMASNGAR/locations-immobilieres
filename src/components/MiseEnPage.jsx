import { Outlet } from "react-router";
import Menu from "./Menu";

export default function MiseEnPage() {
  return (
    <>
      <Menu />
      <main className="contenu">
        <Outlet />
      </main>
      <footer className="pied">
        <p>Projet 13 · Locations immobilières · ENASTIC</p>
      </footer>
    </>
  );
}