import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="muted-meta">
          © {new Date().getFullYear()} {profile.name}
        </span>

        <div className="footer-links">
          {profile.links.map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}