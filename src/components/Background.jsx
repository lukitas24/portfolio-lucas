import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function Background({ theme }) {
  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const isDark = theme === "dark";

  return (
    <Particles
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: -1 },
        background: { color: "transparent" },
        fpsLimit: 60,
        particles: {
          number: {
            value: 60,
            density: {
              enable: true,
              area: 900
            }
          },
          color: {
            value: isDark ? "#38bdf8" : "#1e3a8a"
          },
          shape: {
            type: "circle"
          },
          opacity: {
            value: isDark ? 0.15 : 0.25
          },
          size: {
            value: { min: 1, max: 3 }
          },
          links: {
            enable: true,
            distance: 140,
            color: isDark ? "#38bdf8" : "#1e3a8a",
            opacity: isDark ? 0.08 : 0.15,
            width: 1
          },
          move: {
            enable: true,
            speed: 0.4,
            direction: "none",
            random: false,
            straight: false,
            outModes: {
              default: "out"
            }
          }
        },
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab"
            },
            resize: true
          },
          modes: {
            grab: {
              distance: 140,
              links: {
                opacity: isDark ? 0.25 : 0.35
              }
            }
          }
        },
        detectRetina: true
      }}
    />
  );
}