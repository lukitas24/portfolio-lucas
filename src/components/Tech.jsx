import {
  FaJava,
  FaPython,
  FaDocker,
  FaGitAlt,
  FaReact,
  FaHtml5,
  FaCss3Alt
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiPhp,
  SiNeo4J,
  SiPostman,
  SiAngular,
  SiSpringboot,
  SiElixir,
  SiPostgresql
} from "react-icons/si";
import DBeaverLogo from "../assets/logos/DBeaver.svg";

import { DiProlog } from "react-icons/di";
import FadeIn from "./FadeIn";

const techCategories = [
  {
    title: "Lenguajes",
    items: [
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "Python", icon: <FaPython /> },
      { name: "Java", icon: <FaJava /> },
      { name: "PHP", icon: <SiPhp /> },
      { name: "Elixir", icon: <SiElixir /> },
      { name: "Prolog", icon: <DiProlog /> },
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> }
    ]
  },
  {
    title: "Frameworks y Librerías",
    items: [
      { name: "React", icon: <FaReact /> },
      { name: "Angular", icon: <SiAngular /> },
      { name: "Spring Boot", icon: <SiSpringboot /> }
    ]
  },
  {
    title: "Bases de Datos y Entornos",
    items: [
      { name: "Neo4j", icon: <SiNeo4J /> },
      { name: "DBeaver", icon: <div className="tech-icon custom-icon">
  <img src={DBeaverLogo} alt="DBeaver" />
</div> },
      { name: "PostgreSQL", icon: <SiPostgresql /> }
    ]
  },
  {
    title: "Herramientas",
    items: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Docker", icon: <FaDocker /> }
    ]
  }
];

export default function Tech() {
  return (
    <section id="tech">
      <FadeIn>
        <div className="container">
          <h2 className="section-title">Tecnologías y Entornos</h2>

          <div className="tech-sections">
            {techCategories.map((category, index) => (
              <div key={index} className="tech-block">
                <h3>{category.title}</h3>

                <div className="tech-grid">
                  {category.items.map((tech, i) => (
                    <div key={i} className="tech-card">
                      {tech.icon && (
                        <div className="tech-icon">{tech.icon}</div>
                      )}
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}