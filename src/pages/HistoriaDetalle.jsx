import { useParams } from "react-router-dom";
import { historias } from "../data/historias";

function HistoriaDetalle() {
  const { slug } = useParams();
  const historia = historias.find((h) => h.slug === slug);

  if (!historia) {
    return <p style={{ padding: 40 }}>Historia no encontrada</p>;
  }

  return (
    <section style={{ padding: "60px 0" }}>
      <div className="container">
        <h1>{historia.title}</h1>
        <img
          src={historia.image}
          alt={historia.title}
          style={{ width: "100%", borderRadius: 12, margin: "30px 0" }}
        />
        <p style={{ fontSize: 18, lineHeight: 1.7 }}>
          {historia.content}
        </p>
      </div>
    </section>
  );
}

export default HistoriaDetalle;
