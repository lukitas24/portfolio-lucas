import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";

import demorsdp from "../assets/videos/rsdpDemo.mp4";
import demopredictor from "../assets/videos/predictorDemo.mp4";

// Cuando agregues otro proyecto, solo importás su video acá

const projects = [
  {
    id: 1,
    title: "Red Social Deportiva",
    description:
      "Plataforma social enfocada en deportistas donde los usuarios pueden interactuar, unirse a comunidades, inscribirse a eventos y compartir contenido deportivo.",
    features: [
      "Autenticación con JWT",
      "Arquitectura por capas",
      "Base de datos en grafo (Neo4j)",
      "API REST con Java",
      "Frontend en Angular"
    ],
    stack: ["Angular", "Java", "Neo4j", "TypeScript", "Cypher","REST API","Spring Boot","JavaScript","Postman","Docker","Git"],
    code: "#",
    demo: demorsdp,
    duration: "5:00 min"
  },
  {
    id: 2,
    title: "Predictor de Resultados",
    description:
      "Aplicación que permite predecir resultados de partidos deportivos utilizando machine learning.",
    features: [
      "Modelo de machine learning",
      "Integración con API de datos deportivos",
      "Frontend en React"
    ],
    stack: ["React", "Python", "Prolog", "Rest API", "Machine Learning"],
    code: "https://github.com/lukitas24/predictor-futbol",
    demo: demopredictor,
    duration: "2:00 min"
  }

  // 🔥 Cuando agregues otro proyecto solo copiás esta estructura
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="projects">
      <FadeIn>
        <h2 className="section-title">Proyectos</h2>

        <div className="project-grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card-content">
                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <ul className="project-features">
                  {project.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>

                <div className="tech-stack">
                  {project.stack.map((tech, idx) => (
                    <span key={idx} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="card-buttons">
                  {project.code && (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-code"
                    >
                      Ver código
                    </a>
                  )}

                  {project.demo && (
                    <button
                      className="btn-demo"
                      onClick={() => setActiveProject(project)}
                    >
                      Ver demo
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </FadeIn>

      {/* MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="video-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="video-container"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="close-btn"
                onClick={() => setActiveProject(null)}
              >
                ✕
              </button>

              <div className="video-header">
                <h4>{activeProject.title}</h4>
                <p>Duración: {activeProject.duration}</p>
              </div>

              <video
                src={activeProject.demo}
                controls
                preload="metadata"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}