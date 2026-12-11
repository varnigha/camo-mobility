
import React from "react";
import "./UGVDetails.css";

const ugvSpecifications = [
  ["Vehicle category", "Unmanned ground vehicle"],
  ["Primary application", "Material transport"],
  ["Intended environment", "Warehouses and industrial facilities"],
  ["Drive system", "Electric drive"],
  ["Platform attributes", "Rugged utility platform"],
];

export default function UGVDetails() {
  return (
    <main className="ugv-page">
      <section className="ugv-hero">
        <div className="ugv-hero-copy">
          <h1 className="ugv-hero-title">
            <span className="ugv-title-brand">CAMO</span>
            <span className="ugv-title-model">UGV</span>
          </h1>

          <p className="ugv-category">
            Unmanned ground vehicle
          </p>

          <p className="ugv-hero-description">
            An electric unmanned platform designed for practical
            material transport in warehouses and industrial
            environments.
          </p>
        </div>

        <div className="ugv-hero-visual">
          <div className="ugv-image-glow" aria-hidden="true" />

          <img
            className="ugv-product-image"
            src="/assets/ugv/ugv-transparent.png"
            alt="CAMO UGV unmanned ground vehicle"
          />
        </div>
      </section>

      <section
        className="ugv-product"
        id="ugv-product-information"
      >
        <div className="ugv-product-heading">
          <div className="ugv-heading-copy">
            <h2>Product details &amp; specifications</h2>
          </div>

          <p className="ugv-product-intro">
            A compact unmanned ground vehicle developed to support
            material movement in industrial facilities. Its electric
            drive and utility platform are intended for practical,
            everyday operations.
          </p>
        </div>

        <div
          className="ugv-spec-list"
          role="table"
          aria-label="UGV specifications"
        >
          {ugvSpecifications.map(([label, value]) => (
            <div
              className="ugv-spec-row"
              role="row"
              key={label}
            >
              <span
                className="ugv-spec-label"
                role="rowheader"
              >
                {label}
              </span>

              <strong
                className="ugv-spec-value"
                role="cell"
              >
                {value}
              </strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
