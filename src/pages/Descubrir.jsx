import { useEffect } from "react";
import "../styles/Descubrir.css";

function Descubrir() {
  useEffect(() => {
    document.title = "Descubrir | MiCafé";
  }, []);

  return (
    <section className="descubrir-page">
      {/* HERO */}
      <header className="descubrir-hero">
        <div className="descubrir-hero-content">
          <h1>Descubrir</h1>
          <p>
            Explora el origen, la cultura y la pasión que hacen único al café
            colombiano.
          </p>
        </div>
      </header>

      {/* CONTENIDO */}
      <section className="descubrir-section">
        <div className="container descubrir-grid">

          <article className="descubrir-card">
            <h2>Origen y tradición</h2>
            <p>
              El café colombiano nace en tierras privilegiadas donde la
              combinación de altitud, clima y conocimiento ancestral dan como
              resultado un café de calidad excepcional.
            </p>
          </article>

          <article className="descubrir-card">
            <h2>Cultura cafetera</h2>
            <p>
              Más que una bebida, el café es parte de nuestra identidad.
              Representa trabajo, dedicación y orgullo nacional.
            </p>
          </article>

          <article className="descubrir-card">
            <h2>Perfil de sabor</h2>
            <p>
              Nuestros cafés se caracterizan por notas balanceadas, aromas
              intensos y una experiencia suave que conquista paladares.
            </p>
          </article>

        </div>
      </section>

    </section>
  );
}

export default Descubrir;
