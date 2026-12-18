import { useState } from "react";
import { projects } from "../data/content";
import ProjectCard from "../components/ProjectCard";

const categories = ["all", "systems", "algorithms", "frontend"];

export default function Projects() {
  const [selected, setSelected] = useState("all");

  const filtered =
    selected === "all"
      ? projects
      : projects.filter((item) => item.category === selected);

  return (
    <div className="container page-stack fade-in">
      <section className="page-intro">
        <h1 className="page-title">Work</h1>
        <p className="page-subtitle">
          Systems engineering, algorithmic libraries, and interfaces.
        </p>

        <div className="pill-row">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={selected === cat ? "pill-btn active" : "pill-btn"}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </section>

      <div className="work-list">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}