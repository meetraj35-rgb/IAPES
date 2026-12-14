
import React, { useState, useEffect } from "react";
import "../../Style/Nisar/Gallery.css";

const galleryData = [
  { id: 1, title: "Team Collaboration", category: "Teamwork" },
  { id: 2, title: "Software Development", category: "Development" },
  { id: 3, title: "Mentor Guidance", category: "Training" },
  { id: 4, title: "Project Discussion", category: "Discussion" },
  { id: 5, title: "Project Presentation", category: "Training" },
  { id: 6, title: "Coding Practice", category: "Development" },
  { id: 7, title: "Practical Workshop", category: "Training" },
  { id: 8, title: "Team Meeting", category: "Discussion" },
  { id: 9, title: "Project Documentation", category: "Teamwork" },
  { id: 10, title: "Group Collaboration", category: "Teamwork" },
  { id: 11, title: "IT Office Environment", category: "Development" },
  { id: 12, title: "Website Project Demo", category: "Training" },
].map((item) => ({
  ...item,
  image: `${process.env.PUBLIC_URL || ""}/images/${item.id}.png`,
}));

const categories = [
  "All",
  "Teamwork",
  "Development",
  "Training",
  "Discussion",
];

function Gallery() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const filteredImages =
    active === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === active);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () =>
      window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <section className="iapes-gallery">
      <div className="ig-container">

        <div className="ig-heading">
          <span className="ig-badge">INTERNSHIP GALLERY</span>

          <h1>Learning Beyond the Classroom</h1>

          <p>
            Explore illustrative internship experiences, training
            sessions, software development and project teamwork.
          </p>
        </div>

        <div className="ig-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={active === category ? "active" : ""}
              onClick={() => setActive(category)}
              aria-pressed={active === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="ig-grid">
          {filteredImages.map((item) => (
            <button
              type="button"
              className="ig-card"
              key={item.id}
              onClick={() => setSelected(item)}
            >
              <div className="ig-image-box">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="ig-overlay">
                  View Photo
                </div>
              </div>

              <div className="ig-card-content">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>Internship Activity</p>
              </div>
            </button>
          ))}
        </div>

        <p className="ig-disclaimer">
          Gallery images are AI-generated illustrations of
          internship activities.
        </p>

      </div>

      {selected && (
        <div
          className="ig-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <button
            className="ig-close"
            aria-label="Close photo"
            onClick={() => setSelected(null)}
            autoFocus
          >
            &times;
          </button>

          <div
            className="ig-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
            />

            <h3>{selected.title}</h3>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
