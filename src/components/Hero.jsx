import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1>
            Hola, soy <span>Lucas</span>
          </h1>

          <h2>Desarrollador enfocado en resolver problemas con software</h2>

          <p>
            Me interesa construir soluciones funcionales y bien estructuradas,
            entendiendo la lógica detrás de cada decisión más allá de las herramientas.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              Ver proyectos
            </a>

            <a href="#contact" className="btn-outline">
              Contacto
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}