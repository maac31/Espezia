import { useState } from "react";
import { Link } from "react-router-dom";
import { historias } from "../data/historias";
import "../styles/historias.css";
import { useReveal } from "../hooks/useReveal";


function Historias() {
  const [visible, setVisible] = useState(3);
  useReveal([visible]);



  return (
    <section id="historias" className="historias">
      <div className="container">
        <div className="historias-header">
          <h2>Nuestras historias</h2>
          <p>Personas, café y compromiso que inspiran cada día.</p>
        </div>

        <div className="historias-grid">
          {historias.slice(0, visible).map((h) => (
            <article className="historia-card reveal" key={h.id}>
              <img src={h.image} alt={h.title} loading="lazy" />
              <div className="historia-content">
                <h3>{h.title}</h3>
                <p>{h.excerpt}</p>
                <Link to={`/historias/${h.slug}`} className="historia-btn">
                  Descubrir
                </Link>
              </div>
            </article>
          ))}
        </div>

        {visible < historias.length && (
          <div className="historias-more">
            <button onClick={() => setVisible((v) => v + 1)}>
              Ver más historias
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Historias;
