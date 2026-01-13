import { Link } from "react-router-dom";
import { promos } from "../data/promos";
import "../styles/promoGrid.css";

function PromoGrid() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="promo-section">
      <div className="container promo-cards">
        {promos.map((promo) => (
          <div className="card" key={promo.id}>
            <img src={promo.image} alt={promo.title} />
            <h3>{promo.title}</h3>

            {promo.action === "link" ? (
              <Link to={promo.to} className="btn-card">
                {promo.label}
              </Link>
            ) : (
              <button
                className="btn-card"
                onClick={() => scrollToSection(promo.to)}
              >
                {promo.label}
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default PromoGrid;
