import React, { useState, useEffect } from "react";

import supabase from "../../config/supabase";

import "../../Style/Nisar/Gallery.css";

// ==========================================
// EXISTING GALLERY IMAGES
// ==========================================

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
  id: `local-${item.id}`,
  image: `${process.env.PUBLIC_URL || ""}/images/${item.id}.png`,
  source: "Illustration",
}));

// ==========================================
// GALLERY COMPONENT
// ==========================================

function Gallery() {
  const [active, setActive] = useState("All");

  const [selected, setSelected] = useState(null);

  const [databaseImages, setDatabaseImages] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [refresh, setRefresh] = useState(0);

  // ========================================
  // FETCH SUPABASE IMAGES
  // ========================================

  useEffect(() => {
    let cancelled = false;

    async function fetchGalleryImages() {
      setLoading(true);
      setError("");

      try {
        const { data, error } = await supabase
          .from("gallery_images")
          .select("id, title, category, image_url")
          .eq("is_published", true)
          .order("id", { ascending: false });

        if (error) throw error;

        if (cancelled) return;

        const images = (data || [])
          .filter(
            (item) =>
              typeof item.image_url === "string" &&
              (
                item.image_url.startsWith("https://") ||
                item.image_url.startsWith("/images/")
              )
          )
          .map((item) => ({
            id: `database-${item.id}`,
            title: item.title,
            category: item.category || "Other",
            image: item.image_url,
            source: "Gallery",
          }));

        setDatabaseImages(images);

      } catch (err) {
        if (!cancelled) {
          setDatabaseImages([]);

          setError(
            err.message || "Unable to load gallery images."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchGalleryImages();

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  // ========================================
  // COMBINE LOCAL AND DATABASE IMAGES
  // ========================================

  const allImages = databaseImages;
  const categories = [
    "All",
    ...new Set([
      "Teamwork",
      "Development",
      "Training",
      "Discussion",
      ...databaseImages.map((item) => item.category),
    ]),
  ];

  const filteredImages =
    active === "All"
      ? allImages
      : allImages.filter(
          (item) => item.category === active
        );

  // ========================================
  // CLOSE PREVIEW USING ESCAPE
  // ========================================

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

  // ========================================
  // MAIN PAGE
  // ========================================

  return (
    <section className="iapes-gallery">

      <div className="ig-container">

        {/* Gallery Heading */}

        <div className="ig-heading">

          <span className="ig-badge">
            INTERNSHIP GALLERY
          </span>

          <h1>Learning Beyond the Classroom</h1>

          <p>
            Explore internship activities, training sessions,
            software development and project teamwork.
          </p>

        </div>

        {/* Gallery Statistics */}

        <div className="ig-database-toolbar">

          <div>
            <strong>{allImages.length} Photos</strong>

            <small>
              {databaseImages.length} database images
            </small>
          </div>

          <button
            type="button"
            className="ig-refresh-btn"
            disabled={loading}
            onClick={() =>
              setRefresh((value) => value + 1)
            }
          >
            <i className="bi bi-arrow-clockwise" />

            {loading ? "Loading..." : "Refresh Gallery"}

          </button>

        </div>

        {/* Database Error */}

        {error && (
          <div className="ig-database-error" role="alert">

            {error}

            <p>
              Existing gallery illustrations are still available.
            </p>

          </div>
        )}

        {/* Category Filters */}

        <div className="ig-filters">

          {categories.map((category) => (

            <button
              type="button"
              key={category}
              className={active === category ? "active" : ""}
              onClick={() => setActive(category)}
              aria-pressed={active === category}
            >

              {category}

            </button>

          ))}

        </div>

        {/* Gallery Images */}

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
                  decoding="async"
                />

                <div className="ig-overlay">
                  View Photo
                </div>

              </div>

              <div className="ig-card-content">

                <span>{item.category}</span>

                <h3>{item.title}</h3>

                <p>{item.source}</p>

              </div>

            </button>

          ))}

        </div>

        {filteredImages.length === 0 && (

          <div className="ig-database-empty">

            <i className="bi bi-images" />

            <h3>No Images Found</h3>

            <p>Select another gallery category.</p>

          </div>

        )}

        <p className="ig-disclaimer">
          Existing illustration images are AI-generated.
          Additional published photos are managed through
          the gallery database.
        </p>

      </div>

      {/* Image Preview */}

      {selected && (

        <div
          className="ig-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >

          <button
            type="button"
            className="ig-close"
            aria-label="Close photo"
            onClick={() => setSelected(null)}
            autoFocus
          >
            &times;
          </button>

          <div
            className="ig-modal-content"
            onClick={(event) => event.stopPropagation()}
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