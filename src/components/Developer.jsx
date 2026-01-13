// src/pages/Developer.jsx
import "../styles/developer.css"; 
import perfilImg from "../assets/perfil.jpg"; 
import perfilImg2 from "../assets/perfil2.jpg";
import perfilImg4 from "../assets/perfil4.jpg";
import perfilImg5 from "../assets/perfil5.jpg";
import perfilImg6 from "../assets/perfil6.jpg";
import perfilImg7 from "../assets/perfil7.jpg";
import perfilImg8 from "../assets/perfil8.jpg";
import perfilImg9 from "../assets/perfil9.jpg";
import perfilImg10 from "../assets/perfil10.jpg";
import perfilImg11 from "../assets/perfil11.jpg";
import perfilImg12 from "../assets/perfil12.jpg";
import perfilImg13 from "../assets/perfil13.jpg";
import perfilImg14 from "../assets/perfil14.jpg";

function Developer() {
  return (
    <div className="developer-page">
      {/* Sección de presentación original */}
      <div className="developer-hero">
        <img src={perfilImg} alt="Miguel Ángel Amaya" className="developer-photo" />
        <div className="developer-info">
          <h1>Miguel Ángel Amaya Cárdenas</h1>
          <h2>Desarrollador Frontend & Full Stack</h2>
          <p>
            Soy un ingeniero de sistemas y tecnólogo en desarrollo de sistemas operativos con pasión por el desarrollo web y la creación de experiencias digitales modernas. 
            Me especializo en <strong>React</strong>, <strong>Vite</strong> y diseño de interfaces limpias, funcionales y responsive. 
            Además, tengo experiencia en el desarrollo de <strong>backends con Node.js y Express</strong>, manejo de <strong>bases de datos relacionales y NoSQL</strong>, creación de <strong>APIs RESTful</strong> y consumo de servicios externos. 
            Me enfoco en la escritura de código eficiente, escalable y mantenible, y siempre busco integrar las mejores prácticas de desarrollo y metodologías ágiles en cada proyecto.
          </p>
        </div>
      </div>

      {/* Nueva sección: Mi historia como desarrollador */}
      <div className="developer-story">
        <h3>Mi historia como desarrollador</h3>
        <p>
          Mi camino como desarrollador comenzó en plena pandemia, cuando decidí formarme con el <strong>programa técnico laboral en Desarrollo de Aplicaciones Web</strong> del <strong>Mintic</strong> en alianza con la <strong>Universidad UNAB</strong>. Desde entonces, me he dedicado a crecer profesionalmente en el mundo del desarrollo.
        </p>
        <p>
          Durante mis estudios universitarios en ingeniería de sistemas, trabajé como desarrollador en <strong>Bucaramanga</strong>, combinando la práctica laboral con la academia. Esta experiencia me permitió fortalecer mis habilidades y destacarme por mi facilidad para aprender nuevas tecnologías rápidamente.
        </p>
        <p>
          Desde ese momento, he continuado trabajando en proyectos web y full stack, siempre con la motivación de crear soluciones digitales eficientes y modernas, aplicando las mejores prácticas y manteniéndome actualizado con las tendencias del desarrollo.
        </p>
      </div>

      {/* Sección de ejemplos de desarrollo */}
      <div className="developer-examples">
        <h3>Ejemplos de desarrollo</h3>
        <ul>
          <li>Páginas web modernas y responsive</li>
          <li>Aplicaciones móviles multiplataforma</li>
          <li>Desarrollo de APIs RESTful</li>
          <li>Aplicaciones full stack con bases de datos</li>
          <li>Integración de servicios externos y plataformas</li>
        </ul>
      </div>

      {/* Bloque de contacto */}
      <div className="developer-contact">
        <p>Email: <a href="mailto:miguelangelamaya31@gmail.com">miguelangelamaya31@gmail.com</a></p>
        <p>WhatsApp: <a href="https://wa.me/573124147264" target="_blank" rel="noreferrer">+57 312 414 7264</a></p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/miguel-angel-amaya-cardenas-378a9a213/" target="_blank" rel="noreferrer">linkedin.com/in/miguel-amaya</a></p>
        <p>GitHub: <a href="https://github.com/maac31" target="_blank" rel="noreferrer">github.com/maac31</a></p>
      </div>

      {/* Mensaje de agradecimiento */}
      <div className="developer-thanks">
        <p>
          Quiero dedicar un agradecimiento especial a mi pareja, <strong>Ángela Sofía Gómez</strong>, 
          quien me motiva cada día a seguir creciendo como persona y profesional. 
          Gracias por tu apoyo incondicional y por inspirarme siempre a dar lo mejor.
        </p>
      </div>

      {/* Sección de imágenes / galería */}
      <div className="developer-gallery">
        <img src={perfilImg2} alt="Miguel Ángel Amaya 2" />
        <img src={perfilImg4} alt="Miguel Ángel Amaya 4" />
        <img src={perfilImg5} alt="Miguel Ángel Amaya 5" />
        <img src={perfilImg6} alt="Miguel Ángel Amaya 6" />
        <img src={perfilImg7} alt="Miguel Ángel Amaya 7" />
        <img src={perfilImg8} alt="Miguel Ángel Amaya 8" />
        <img src={perfilImg9} alt="Miguel Ángel Amaya 9" />
        <img src={perfilImg10} alt="Miguel Ángel Amaya 10" />
        <img src={perfilImg11} alt="Miguel Ángel Amaya 11" />
        <img src={perfilImg12} alt="Miguel Ángel Amaya 12" />
        <img src={perfilImg13} alt="Miguel Ángel Amaya 13" />
        <img src={perfilImg14} alt="Miguel Ángel Amaya 14" />
      </div>
    </div>
  );
}

export default Developer;
