import { Link } from "react-router";
import { greetings, profile, projects } from "../data/content";
import Typewriter from "../components/Typewriter";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  return (
    <div className="container page-stack">
      {/* HERO */}
      <section className="hero">
        <div className="greeting-line fade-in delay-1">
          <Typewriter words={greetings} />
        </div>

        <div className="hero-identity fade-in delay-2">
          <img
            src={profile.crestImage}
            alt="House Crest"
            className="hero-crest"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div>
            <h1 className="hero-title">{profile.name}</h1>
            {/* <p className="hero-role">{profile.role}</p> */}
          </div>
        </div>

        <p className="hero-bio fade-in delay-3">{profile.bio}</p>

        <div className="social-row fade-in delay-4">
          {profile.links.map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              {item.label}
              <span className="link-arrow">↗</span>
            </a>
          ))}
        </div>

        <a
          href="#work"
          className="scroll-cue fade-in delay-4"
          aria-label="Scroll to selected work"
        >
          ↓ Selected Work
        </a>
      </section>

      {/* SELECTED WORK */}
      <section id="work" className="section fade-in delay-4">
        <div className="section-head">
          <h2 className="section-label">Selected Work</h2>
          <Link to="/projects" className="subtle-link">
            All work →
          </Link>
        </div>

        <div className="work-list">
          {projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}