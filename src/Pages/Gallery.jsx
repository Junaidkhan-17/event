
import React from "react";

import GalleryHero from "../components/Gallerysection/GalleryHero/GalleryHero";
//import GalleryContent from "../components/Gallery/Gallery";
import GalleryPortfolio from "../components/Gallerysection/GalleryPortfolio/GalleryPortfolio";

import "./Gallery.css";

const GalleryPage = ({
  galleryHeroImages,
  galleryDecorations,
}) => {
  return (
    <main className="aesthetic-gallery-page">

      {/* SECTION 01 — GALLERY HERO */}
      <GalleryHero
        galleryImages={galleryHeroImages}
        decorations={galleryDecorations}
      />

      {/* SECTION 02 — EXISTING GALLERY CONTENT */}
      <section
        className="aesthetic-gallery-content"
        id="gallery-content"
        aria-label="Gallery content"
      >
        <GalleryContent />
      </section>

      {/* SECTION 03 — NEW PORTFOLIO SHOWCASE */}
      <GalleryPortfolio />

    </main>
  );
};

export default GalleryPage;
