import { BrowserRouter, Routes, Route } from "react-router";
import MiseEnPage from "./components/MiseEnPage";
import Accueil from "./pages/Accueil";
import Annonces from "./pages/Annonces";
import DetailAnnonce from "./pages/DetailAnnonce";
import Gestion from "./pages/Gestion";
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
          <Route path="/gestion" element={<Gestion />} />
          <Route path="/tableau-de-bord" element={<TableauDeBord />} />
          <Route path="*" element={<Introuvable />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}