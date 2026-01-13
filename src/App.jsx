import { Routes, Route } from "react-router-dom"; // sin BrowserRouter
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import NuestroCafe from "./pages/NuestroCafe";
import Descubrir from "./pages/Descubrir";
import VerMas from "./pages/VerMas";
import HistoriaDetalle from "./pages/HistoriaDetalle";
import MenuDetalle from "./pages/MenuDetalle";
import Terminos from "./pages/Terminos";
import Privacidad from "./pages/Privacidad";
import Contacto from "./pages/Contacto";
import ScrollToTop from "./components/ScrollToTop";
import "./styles/global.css";
import Developer from "./components/Developer";
import Ubicanos from "./pages/Ubicanos";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/nuestro-cafe" element={<NuestroCafe />} />
          <Route path="/descubrir" element={<Descubrir />} />
          <Route path="/ver-mas" element={<VerMas />} />
          <Route path="/historias/:slug" element={<HistoriaDetalle />} />
          <Route path="/menu/:id" element={<MenuDetalle />} />
          <Route path="/terminos" element={<Terminos />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/developer" element={<Developer />} />
          <Route path="/ubicanos" element={<Ubicanos />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
