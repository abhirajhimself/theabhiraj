export default function ProjectCard({ project }) {
  const hasLink = project.link && project.link !== "#";

  const body = (
    <div className="work-row">
      <div className="work-header">
        <h3 className="work-title">
          {project.title}
          {hasLink && <span className="work-arrow"> ↗</span>}
        </h3>
        <span className="work-year">{project.year}</span>
      </div>
      <p className="work-summary">{project.summary}</p>
      <p className="work-stack">{project.stack.join(" · ")}</p>
    </div>
  );

  if (hasLink) {
    return (
      <a href={project.link} target="_blank" rel="noreferrer">
        {body}
      </a>
    );
  }

  return body;
}