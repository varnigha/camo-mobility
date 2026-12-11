
import React from "react";
import { ArrowUpRight } from "lucide-react";
import "./About.css";

function About() {
  return (
    <section className="home-about-section" id="about">
      <div className="home-about-container">

        {/* SECTION LABEL */}
        <div className="home-about-topline">
          <span className="home-about-topline-mark" />
          <p>ABOUT CAMO MOBILITY</p>
        </div>

        {/* MAIN COMPANY INTRODUCTION */}
        <div className="home-about-main">

          {/* LEFT: MAIN HEADING */}
          <div className="home-about-heading">
            <p className="home-about-kicker">
              WHO WE ARE
            </p>

            <h2>
              Engineering mobility
              <span>with a purpose.</span>
            </h2>
          </div>

          {/* RIGHT: COMPANY DESCRIPTION */}
          <div className="home-about-content">

            <h3>
              We engineer clean electric mobility for places
              where conventional vehicles fall short.
            </h3>

            <p>
              CAMO Mobility is an industrial design and
              cyber-physical engineering company developing
              purpose-built electric mobility solutions for
              defence, off-road and demanding environments.
              We bring advanced EV technology together with
              traditional automotive engineering expertise.
            </p>

            <a
              href="/about"
              className="home-about-button"
            >
              <span>Explore the company</span>

              <span className="home-about-button-icon">
                <ArrowUpRight size={19} />
              </span>
            </a>

          </div>
        </div>

        {/* SIMPLE INCUBATION ACKNOWLEDGEMENT */}
        <div className="home-about-incubation">

          <div className="home-about-incubation-label">
            INCUBATION PARTNER
          </div>

          <p className="home-about-incubation-text">
            CAMO Mobility is incubated at{" "}
            <strong>
              IITM Pravartak Technologies Foundation.
            </strong>
          </p>

          <div className="home-about-incubation-logo-wrap">
            <img
              src="/images/iitm-pravartak-logo.png"
              alt="IITM Pravartak Technologies Foundation"
              className="home-about-incubation-logo"
              loading="lazy"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
