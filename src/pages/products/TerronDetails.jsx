import React, { useEffect } from "react";
import "./TerronDetails.css";

const TERRON_IMAGE = "/assets/terron/terron-transparent.png";

const highlights = [
  ["170 km", "Maximum range"],
  ["75 km/h", "Maximum speed"],
  ["1,000 kg", "Payload"],
  ["300 mm", "Ground clearance"],
];

const systems = [
  {
    title: "Electric 4WD",
    description:
      "Four-wheel electric drive with high wheel torque for controlled off-road movement.",
  },
  {
    title: "Drive-by-wire",
    description:
      "Electronic vehicle control for responsive operation and specialized mobility applications.",
  },
  {
    title: "Terrain modes",
    description:
      "Terrain-oriented driving modes, including desert and snow-drive capabilities.",
  },
  {
    title: "Remote control",
    description:
      "Remote connectivity and control features for specialized operating requirements.",
  },
];

const specifications = [
  ["Vehicle weight", "550 kg"],
  ["Dimensions (L × W × H)", "2,700 × 1,400 × 1,580 mm"],
  ["Motor", "18 kW · 2 × 9 kW motors"],
  ["Peak motor power", "34 kW"],
  ["Battery capacity", "16.5 kWh"],
  ["Gearbox", "2-speed"],
  ["Peak wheel torque", "7,000 Nm"],
  ["Payload", "1,000 kg"],
];

function Eyebrow({ children }) {
  return (
    <p className="terron-eyebrow">
      <span className="terron-eyebrow-mark" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function TerronDetails() {
  useEffect(() => {
    const elements = document.querySelectorAll(".terron-page [data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("reveal-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="terron-page">
      <section className="terron-hero">
        <div className="terron-hero-topline" aria-hidden="true" />

        <div className="terron-hero-layout">
          <div className="terron-hero-copy">
            <Eyebrow>Purpose-built electric mobility</Eyebrow>
            <h1 data-reveal>
              CAMO
              <span>TERRON</span>
            </h1>
            <p className="terron-hero-tagline">
              Capability beyond
              <br />
              the road.
            </p>
            <p className="terron-hero-description">
              An electric off-road platform developed for demanding terrain
              and specialized mobility applications.
            </p>
          </div>

          <div className="terron-hero-visual">
            <div className="terron-hero-vehicle">
              <img
                src={TERRON_IMAGE}
                alt="CAMO TERRON off-road electric vehicle"
                onError={(event) => {
                  event.currentTarget.style.visibility = "hidden";
                }}
              />
            </div>
            <div className="terron-visual-ground" aria-hidden="true" />
          </div>
        </div>

        <div className="terron-hero-foot" aria-hidden="true" />
      </section>


      <section className="terron-overview">
        <div className="terron-overview-heading">
          <Eyebrow>Platform overview</Eyebrow>
          <h2 data-reveal>
            Electric drive
            <br />
            <em>Rugged purpose</em>
          </h2>
        </div>
        <p className="terron-overview-body">
          TERRON combines electric mobility with an off-road-focused platform
          designed around terrain capability, payload and adaptable operation.
        </p>
      </section>

      <section className="terron-performance" aria-label="TERRON key specifications">
        <div className="terron-performance-heading">
          <Eyebrow>Key figures</Eyebrow>
        </div>
        <div className="terron-performance-grid">
          {highlights.map(([value, label], index) => (
            <div className="terron-performance-item" key={label}>
              <strong>{value}</strong>
              <span className="terron-metric-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="terron-systems">
        <div className="terron-section-intro">
          <Eyebrow>Platform features</Eyebrow>
          <h2 data-reveal>
            Designed around
            <br />
            <em>the mission</em>
          </h2>
        </div>

        <div className="terron-systems-list">
          {systems.map((item, index) => (
            <article className="terron-system-row" key={item.title}>
              <div className="terron-system-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="terron-specifications" id="terron-specifications">
        <div className="terron-specs-header">
          <div>
            <Eyebrow>Technical specifications</Eyebrow>
            <h2 data-reveal>
              TERRON <em>in detail</em>
            </h2>
          </div>
        </div>

        <div className="terron-specs-list">
          {specifications.map(([label, value], index) => (
            <div className="terron-spec-row" key={label}>
              <span className="terron-spec-label">{label}</span>
              <strong className="terron-spec-value">{value}</strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
