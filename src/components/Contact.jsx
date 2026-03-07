import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section id="contact">
      <FadeIn>
        <div className="container contact-section">
          <h2>Contacto</h2>

          <p className="contact-text">
            Si tienes una idea, proyecto o simplemente quieres saludar, no dudes en contactarme. 
            Estoy abierto a nuevos desafios y proyectos  
          </p>

          <div className="contact-buttons">
            <a href="mailto:lucassanmartin2406@gmail.com" className="btn">
              Enviar mensaje
            </a>

            <a
              href="https://github.com/lukitas24"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Ver GitHub
            </a>
          </div>

          <div className="contact-extra">
            <small>lucassanmartin2406@gmail.com</small>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}