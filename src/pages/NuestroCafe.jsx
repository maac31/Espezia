import "../styles/NuestroCafe.css";
import { useEffect } from "react";

function NuestroCafe() {
  useEffect(() => {
    document.title = "Nuestro Café | Café Colombiano de Origen";
  }, []);

  return (
    <section className="nuestro-cafe">
      {/* HERO */}
      <header className="cafe-hero">
        <div className="cafe-hero-content">
          <h1>Nuestro Café</h1>
          <p>
            Desde las montañas de Colombia hasta tu taza.
            Tradición, origen y sabor auténtico.
          </p>
          <a href="#origen" className="btn-primary">
            Conoce nuestro origen
          </a>
        </div>
      </header>

      {/* ORIGEN */}
      <section id="origen" className="cafe-section">
        <div className="container split">
          <div className="text-block">
            <h2>Origen colombiano</h2>
            <p>
              Nuestro café se cultiva en regiones privilegiadas de Colombia,
              donde la altitud, el clima y la biodiversidad crean un perfil
              sensorial único.
            </p>
            <p>
              Cada grano refleja el trabajo dedicado de caficultores que
              preservan técnicas tradicionales y altos estándares de calidad.
            </p>
          </div>

          <img
            src="src/images/origen-cafe.jpg"
            alt="Café colombiano de origen"
            className="section-img"
          />
        </div>
      </section>

      {/* PROCESO */}
      <section className="cafe-section cafe-light">
        <div className="container">
          <h2>Proceso artesanal</h2>

          <div className="process-grid">
            <div className="process-card">
              <span className="icon cultivo"></span>
              <h3>Cultivo</h3>
              <p>
                Cultivado entre 1.400 y 2.000 metros sobre el nivel del mar,
                logrando granos densos y aromáticos.
              </p>
            </div>

            <div className="process-card">
              <span className="icon cosecha"></span>
              <h3>Cosecha</h3>
              <p>
                Recolección manual selectiva, asegurando que solo las cerezas
                maduras formen parte del proceso.
              </p>
            </div>

            <div className="process-card">
              <span className="icon tostion"></span>
              <h3>Tostión</h3>
              <p>
                Tostado preciso que resalta notas dulces, frutales y un balance
                característico del café colombiano.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cafe-cta">
        <div className="cta-box">
          <h2>Vive la experiencia del café colombiano</h2>
          <p>
            Descubre bebidas y preparaciones elaboradas con café de origen,
            pensadas para cada momento del día.
          </p>
          <a href="/menu" className="btn-secondary">
            Ver menú
          </a>
        </div>
      </section>
    </section>
  );
}

export default NuestroCafe;
