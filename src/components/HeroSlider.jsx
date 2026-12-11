
import React, { useState, useEffect } from "react";
import "./HeroSlider.css";

const banners = [
  {
    name: "CAMO TERRON",
    image: "/images/terron-banner%20(2).png",
    link: "/products/terron",
  },
  {
    name: "CAMO URBANA",
    image: "/images/urbana-banner%20(2).png",
    link: "/products/camo-urbana",
  },
  {
    name: "CAMO ASTRIDE",
    image: "/images/astride-banner%20(2).png",
    link: "/products/astride",
  },
  {
    name: "CAMO UGV",
    image: "/images/ugv-banner%20(2).png",
    link: "/products/ugv",
  },
];

function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((previousIndex) =>
        (previousIndex + 1) % banners.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const activeBanner = banners[currentIndex];

  return (
    <section className="hero-slider">
      <div className="hero-slider-image">
        {banners.map((banner, index) => (
          <img
            key={banner.name}
            src={banner.image}
            alt={banner.name}
            className={`hero-banner ${
              index === currentIndex ? "active" : ""
            }`}
          />
        ))}
      </div>

      {/* Explore button follows the active slide */}
      <a
        href={activeBanner.link}
        className="hero-explore-btn"
        aria-label={`Explore ${activeBanner.name}`}
      >
        Explore
        <span className="hero-explore-arrow">↗</span>
      </a>

      {/* Slider navigation dots */}
      <div className="hero-slider-dots">
        {banners.map((banner, index) => (
          <button
            key={banner.name}
            type="button"
            className={`hero-dot ${
              index === currentIndex ? "active" : ""
            }`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Show ${banner.name}`}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSlider;
