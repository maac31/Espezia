import { useParams, Link } from "react-router-dom";
import { menuData } from "../data/menuData";
import "../styles/menuDetalle.css";

function MenuDetalle() {
  const { id } = useParams();
  const product = menuData.find((p) => p.id === Number(id));

  if (!product) {
    return <p style={{ padding: 40 }}>Producto no encontrado</p>;
  }

  return (
    <main className="menu-detalle">
      <div className="container">
        <Link to="/menu" className="back-link">
          ← Volver al menú
        </Link>

        <div className="detalle-grid">
          <img src={product.image} alt={product.name} />
          <div>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default MenuDetalle;
