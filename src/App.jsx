import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import MiseEnPage from "./components/MiseEnPage";
import Accueil from "./pages/Accueil";
import Annonces from "./pages/Annonces";
import DetailAnnonce from "./pages/DetailAnnonce";
import Gestion from "./pages/Gestion";
import GestionLogements from "./pages/GestionLogements";
import GestionProprietaires from "./pages/GestionProprietaires";
import GestionVisites from "./pages/GestionVisites";
import GestionLocations from "./pages/GestionLocations";
import TableauDeBord from "./pages/TableauDeBord";
import Introuvable from "./pages/Introuvable";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MiseEnPage />}>
          <Route path="/" element={<Accueil />} />
          <Route path="/annonces" element={<Annonces />} />
          <Route path="/annonces/:id" element={<DetailAnnonce />} />

          <Route path="/gestion" element={<Gestion />}>
            <Route index element={<Navigate to="logements" replace />} />
            <Route path="logements" element={<GestionLogements />} />
            <Route path="proprietaires" element={<GestionProprietaires />} />
            <Route path="visites" element={<GestionVisites />} />
            <Route path="locations" element={<GestionLocations />} />
          </Route>

          <Route path="/tableau-de-bord" element={<TableauDeBord />} />
          <Route path="*" element={<Introuvable />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}