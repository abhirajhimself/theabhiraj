import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import { siteConfig } from "./data/content";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
// import Gallery from "./pages/Gallery";

function getInitialTheme() {
  const saved = localStorage.getItem("site-theme");
  if (saved === "dark" || saved === "light") return saved;

  if (siteConfig.defaultTheme === "dark" || siteConfig.defaultTheme === "light") {
    return siteConfig.defaultTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (siteConfig.defaultTheme !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => {
      if (!localStorage.getItem("site-theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("site-theme", next);
      return next;
    });
  };

  return (
    <div className="app-shell">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          {/* <Route path="/gallery" element={<Gallery />} /> */}
          <Route
            path="*"
            element={
              <div className="container page-intro fade-in">
                <h1 className="page-title">404</h1>
                <p className="page-subtitle">This page does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}