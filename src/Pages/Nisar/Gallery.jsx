import { useState } from "react";
import "../../Style/Nisar/Gallery.css";

const photos = [
  {
    file: "candidates.png",
    title: "Candidate dashboard",
    category: "Recruitment",
  },
  {
    file: "interview.png",
    title: "Interview scheduling",
    category: "Recruitment",
  },
  {
    file: "offer-letter.png",
    title: "Offer letters",
    category: "Documents",
  },
];

const categories = ["All", ...new Set(photos.map((photo) => photo.category))];

export default function Gallery() {
  const [category, setCategory] = useState("All");

  const visiblePhotos = photos.filter(
    (photo) => category === "All" || photo.category === category
  );

  return (
    <main className="nisar-gallery">
      <h1>Gallery</h1>
      <p>Select a screenshot to open it at full size in a new tab.</p>

      <div className="ng-filters" role="group" aria-label="Gallery categories">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="ng-grid">
        {visiblePhotos.map((photo) => {
          const imageUrl = process.env.PUBLIC_URL + "/images/" + photo.file;

          return (
            <a
              className="ng-card"
              key={photo.file}
              href={imageUrl}
              target="_blank"
              rel="noreferrer"
            >
              <img src={imageUrl} alt="" loading="lazy" />
              <span>{photo.title}</span>
            </a>
          );
        })}
      </div>
    </main>
  );
}