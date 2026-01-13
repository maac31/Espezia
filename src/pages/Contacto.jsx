import { useEffect } from "react";
import "../styles/Contacto.css";

function Contacto() {
  useEffect(() => {
    document.title = "Contáctanos | MiCafé";
  }, []);

  const whatsappMessage = encodeURIComponent(
    "Hola, me gustaría obtener más información sobre su café colombiano ☕"
  );

  const whatsappNumber = "573124147265"; 

  return (
    <section className="contacto-page">
      {/* HERO */}
      <header className="contacto-hero">
        <div className="contacto-hero-content">
          <h1>Contáctanos</h1>
          <p>
            Escríbenos directamente por WhatsApp y recibe atención rápida y
            personalizada.
          </p>
        </div>
      </header>

      {/* WHATSAPP */}
      <section className="contacto-section">
        <div className="container contacto-whatsapp">
          <h2>Atención directa por WhatsApp</h2>
          <p>
            Nuestro equipo estará encantado de atenderte y ayudarte a descubrir
            la experiencia del café colombiano.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            💬 Escríbenos por WhatsApp
          </a>
        </div>
      </section>
    </section>
  );
}

export default Contacto;
