import React from "react";
import "./UrbanaDetails.css";

const urbanaImage = "/assets/urbana/urbana-transparent.png";

const specifications = [
  ["Vehicle type", "Compact electric microcar"],
  ["Electric motor", "9 kW motors"],
  ["Battery capacity", "16.5 kWh"],
  ["Gearbox", "Single-speed"],
  ["Control system", "Drive-by-wire"],
  ["Maximum stated range", "170 km"],
  ["Maximum stated speed", "75 km/h"],
  ["Peak wheel torque", "2,100 Nm"],
  ["Dimensions (L × W × H)", "2,700 × 1,400 × 1,580 mm"],
  ["Ground clearance", "300 mm"],
  ["Vehicle weight", "550 kg"],
  ["Payload", "500 kg"],
];

export default function UrbanaDetails() {
  return (
    <main className="urbana-page">
      <section className="urbana-hero" aria-labelledby="urbana-hero-title">
        <div className="urbana-hero-copy">
          <p className="urbana-eyebrow">Purpose-built electric mobility</p>
          <h1 id="urbana-hero-title" className="urbana-hero-title">
            <span className="urbana-title-main">CAMO</span>
            <span className="urbana-title-accent">URBANA</span>
          </h1>
          <p className="urbana-category">Compact electric microcar</p>
          <p className="urbana-hero-description">
            A compact electric vehicle designed for practical urban mobility.
          </p>
        </div>

        <div className="urbana-hero-visual">
          <img
            src={urbanaImage}
            alt="CAMO URBANA compact electric microcar"
            loading="eager"
          />
        </div>
      </section>

      <section className="urbana-product" aria-labelledby="urbana-product-title">
        <div className="urbana-product-heading">
          <div className="urbana-heading-title">
            <p className="urbana-section-eyebrow">CAMO URBANA</p>
            <h2 id="urbana-product-title">Product details &amp; specifications</h2>
          </div>
          <p className="urbana-product-intro">
            CAMO URBANA is a compact electric microcar designed for urban
            mobility. It combines a practical vehicle footprint with electric
            propulsion and electronic drive-by-wire control.
          </p>
        </div>

        <div className="urbana-spec-list" aria-label="CAMO URBANA specifications">
          {specifications.map(([label, value], index) => (
            <div
              className="urbana-spec-row"
              key={label}
              style={{ "--spec-index": index }}
            >
              <span className="urbana-spec-label">{label}</span>
              <strong className="urbana-spec-value">{value}</strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
