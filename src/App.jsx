import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Tech from "./components/Tech";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Background from "./components/Background";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <Background theme={theme} />
      <Navbar theme={theme} setTheme={setTheme} />
      <div style={{ height: "80px" }}></div>
      <Hero />
      <Projects />
      <Tech />
      <Blog />
      <Contact />
    </>
  );
}

export default App;