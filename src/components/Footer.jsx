import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Marca */}
        <div className="footer-brand">
          <h3>Espezia</h3>
          <p>
            Experiencias de café creadas para conectar personas, sabores y
            momentos alrededor de una buena taza.
          </p>
        </div>

        {/* Navegación */}
        <div className="footer-links">
          <h4>Navegación</h4>
          <ul>
            <li>
              <Link to="/">Inicio</Link>
            </li>
            <li>
              <Link to="/menu">Menú</Link>
            </li>
            <li>
            <Link to="/contacto">Contáctanos</Link>
            </li>
            <li>
              <Link to="/nuestro-cafe">Nuestro Café</Link>
            </li>
            <li>
              <Link to="/ubicanos">Ubicanos</Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div className="footer-legal">
          <h4>Legal</h4>
          <ul>
            <li>
              <Link to="/terminos">Términos y condiciones</Link>
            </li>
            <li>
              <Link to="/privacidad">Política de privacidad</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Ver. Todos los derechos reservados.
        </p>
        <p className="footer-dev">
          Sitio desarrollado por{" "}
          <Link to="/developer">
            <span>Miguel Ángel Amaya Cárdenas</span>
          </Link>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
