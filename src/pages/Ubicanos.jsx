import { useEffect } from "react";
import "../styles/Ubicanos.css";

function Ubicanos() {
  useEffect(() => {
    document.title = "Ubícanos | MiCafé";
  }, []);

  return (
    <section className="ubicanos-page">
      {/* HERO */}
      <header className="ubicanos-hero">
        <div className="ubicanos-hero-content">
          <h1>Ubícanos</h1>
          <p>
            Visítanos y disfruta de la experiencia del café colombiano en un
            espacio acogedor, pensado para compartir buenos momentos.
          </p>
        </div>
      </header>

      {/* CONTENIDO */}
      <section className="ubicanos-section">
        <div className="container ubicanos-grid">
          <div className="ubicanos-info">
            <h2>Nuestra ubicación</h2>
            <p>
              Estamos ubicados en el corazón de Sabana de Torres, en un lugar de
              fácil acceso donde te esperamos con el mejor café y una atención
              cálida.
            </p>

            <ul>
              <li>📍 Cra. 10 #17-45, Sabana de Torres, Santander</li>
              <li>🕒 Lunes a Sábado: 8:00 a.m. – 8:00 p.m.</li>
              <li>🕒 Domingos y festivos: 9:00 a.m. – 6:00 p.m.</li>
            </ul>
          </div>

          <div className="ubicanos-map">
            <iframe
              title="Ubicación MiCafé"
              src="https://www.google.com/maps?q=Cra.%2010%20%2317-45%2C%20Sabana%20de%20Torres%2C%20Santander&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </section>
  );
}

export default Ubicanos;