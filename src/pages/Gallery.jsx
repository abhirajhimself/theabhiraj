import { useState } from "react";
import { galleryItems } from "../data/content";

export default function Gallery() {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <div className="container page-stack fade-in">
      <section className="page-intro">
        <h1 className="page-title">Gallery</h1>
        <p className="page-subtitle">
          Insignia, architecture, and frames from places visited.
        </p>
      </section>

      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className="gallery-card"
            onClick={() => setActiveItem(item)}
          >
            <div className="gallery-frame">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  className="gallery-img"
                />
              ) : (
                <span className="placeholder-label">Reserved</span>
              )}
            </div>
            <div className="gallery-meta">
              <span className="gallery-title">{item.title}</span>
              <span className="muted-meta">
                {item.location} · {item.year}
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeItem && (
        <div className="modal-backdrop" onClick={() => setActiveItem(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="muted-meta">
                {activeItem.location} · {activeItem.year}
              </span>
              <button
                type="button"
                className="pill-btn"
                onClick={() => setActiveItem(null)}
              >
                Close
              </button>
            </div>

            {activeItem.image && (
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="modal-img"
              />
            )}

            <h3 className="work-title">{activeItem.title}</h3>
            <p className="work-summary">{activeItem.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}