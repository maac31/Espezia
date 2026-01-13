import { Link } from "react-router-dom";
import "../styles/promoHero.css";

function PromoHero() {
  return (
    <section className="promo-hero">
      <div className="container promo-grid">
        <div className="promo-text">
          <h2>¿Listo para algo nuevo?</h2>
          <p>Descubre nuestras bebidas de temporada.</p>

          <Link to="/ver-mas" className="btn">
            Ver más
          </Link>
        </div>

        <div className="promo-image">
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
            alt="Bebida"
          />
        </div>
      </div>
    </section>
  );
}

export default PromoHero;
