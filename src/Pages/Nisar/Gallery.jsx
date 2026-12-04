import { useState } from "react";
import "../../Style/Nisar/Gallery.css";

const cynosylix = "https://cynosylix.com/images/internship/";
const hackweek = "https://ecco-group.org/images/";

const photos = [
  {
    title: "Working through a task together",
    group: "Teamwork",
    src: cynosylix + "IMG_0137.webp",
    credit: "Cynosylix Technology",
  },
  {
    title: "Inside a MERN internship",
    group: "Development",
    src: "https://manishtamang.com/_astro/dp-office.CM7mo-68_Z2ubE75.webp",
    credit: "Manish Tamang · Digital Pathshala",
  },
  {
    title: "Showing a teammate the screen",
    group: "Teamwork",
    src: cynosylix + "IMG-20260605-WA0097.webp",
    credit: "Cynosylix Technology",
  },
  {
    title: "At the developers’ desks",
    group: "Development",
    src: "https://www.excelsiortechnologies.com/images/Life-exc-right-three.webp",
    credit: "Excelsior Technologies",
  },
  {
    title: "Two teammates, one laptop",
    group: "Teamwork",
    src: hackweek + "hackweek24_wmw.jpg",
    credit: "ECCO Hackweek",
  },
  {
    title: "Around the meeting table",
    group: "Discussion",
    src: "https://internship.softsynthsoftware.com/assests/images/gallery/1.jpeg",
    credit: "Softsynth",
  },
  {
    title: "Checking in at the desk",
    group: "Discussion",
    src: cynosylix + "IMG-20251129-WA0006.webp",
    credit: "Cynosylix Technology",
  },
  {
    title: "Sharing a workstation",
    group: "Teamwork",
    src: cynosylix + "IMG_20250523_131248512_HDR.webp",
    credit: "Cynosylix Technology",
  },
  {
    title: "Talking through the project",
    group: "Discussion",
    src: hackweek + "hackweek24_toyecco.jpg",
    credit: "ECCO Hackweek",
  },
  {
    title: "Getting help on a laptop",
    group: "Discussion",
    src: cynosylix + "IMG-20260505-WA0000.webp",
    credit: "Cynosylix Technology",
  },
  {
    title: "Comparing work on two laptops",
    group: "Teamwork",
    src: hackweek + "hackweek24_drifters.jpg",
    credit: "ECCO Hackweek",
  },
  {
    title: "Teammates at their computers",
    group: "Development",
    src: cynosylix + "IMG_20240724_143133430_HDR_AE.webp",
    credit: "Cynosylix Technology",
  },
];

const categories = ["All", "Teamwork", "Development", "Discussion"];

export default function Gallery() {
  const [category, setCategory] = useState("All");

  const visiblePhotos = photos.filter(
    (photo) => category === "All" || photo.group === category
  );

  return (
    <section className="nisar-gallery" aria-labelledby="gallery-title">
      <h1 id="gallery-title">Internship Gallery</h1>
      <p>
        Explore software internships and project workshops.
        Select a photo to see it at full size.
      </p>

      <div className="ng-filters" role="group" aria-label="Filter photos">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="ng-grid">
        {visiblePhotos.map((photo) => (
          <a
            key={photo.src}
            className="ng-card"
            href={photo.src}
            target="_blank"
            rel="noreferrer"
          >
            <img src={photo.src} alt={photo.title} loading="lazy" />
            <span>
              {photo.title}
              <br />
              <small>{photo.credit}</small>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}