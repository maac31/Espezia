import { useNavigate } from "react-router-dom";
import "../styles/verMas.css";
import { useReveal } from "../hooks/useReveal";


function VerMas() {
  const navigate = useNavigate();
  useReveal();

  const goToHistorias = () => {
    navigate("/#historias");

    setTimeout(() => {
      const section = document.getElementById("historias");
      section?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <main className="vermas">
      
      <section className="vermas-hero reveal">
        <div className="container">
          <h1>Más que café</h1>
          <p>
            Cada taza cuenta una historia de origen, personas y compromiso con
            la calidad.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="vermas-content reveal">
        <div className="container vermas-grid">
          <div className="vermas-text">
            <h2>Nuestro propósito</h2>
            <p>
              Trabajamos directamente con caficultores para asegurar prácticas
              responsables y un café excepcional.
            </p>
            <p>
              Creemos en crear experiencias que conecten personas y comunidades.
            </p>
          </div>

          <div className="vermas-image">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
              alt="Café de especialidad"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="vermas-cta reveal">
        <div className="container">
          <h2>Descubre nuestras historias</h2>
          <button className="vermas-btn" onClick={goToHistorias}>
            Ir a historias
          </button>
        </div>
      </section>
    </main>
  );
}

export default VerMas;
