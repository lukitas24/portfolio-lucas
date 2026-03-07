import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about">
      <FadeIn>
        <div className="container about-section">
          <h2>Sobre mí</h2>

          <p>
            Me interesa el desarrollo de software porque me permite crear soluciones a problemas reales y aprender constantemente sobre nuevas tecnologías y metodologías.
             Disfruto del proceso de construir algo desde cero y ver cómo cobra vida a través a medida que se va desarrollando.
          </p>

          <p>
            Trabajo desarrollando proyectos que me permiten aprender nuevas tecnologías y mejorar mis habilidades de programación.
            Me gusta enfrentar desafíos técnicos y encontrar la mejor forma de resolverlos
          </p>

          <p>
            Busco seguir desarrollandome como profesional y aprender nuevas tecnologías que me permitan abordar problemas cada vez más complejos
          </p>
        </div>
      </FadeIn>
    </section>
  );
}