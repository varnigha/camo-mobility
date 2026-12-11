
import React, { useEffect, useRef } from "react";
import "./AboutPage.css";

/* =========================================
   APPLICATION AREAS
========================================= */
const applications = [
  {
    title: "Defence applications",
    description:
      "Reliable, low-signature electric mobility for military operations and mission-critical use.",
  },
  {
    title: "Off-road solutions",
    description:
      "Durable electric platforms for rugged, remote and unpredictable terrain.",
  },
  {
    title: "Specialised applications",
    description:
      "Custom electric mobility and cyber-physical systems for industrial, utility and niche uses.",
  },
];

/* =========================================
   COMPANY VALUES
========================================= */
const values = [
  {
    title: "Ruggedness",
    description: "We build for the worst conditions, not the best.",
  },
  {
    title: "Innovation",
    description: "We pursue advanced technology with purpose.",
  },
  {
    title: "Sustainability",
    description: "We work toward a cleaner future, even off the grid.",
  },
  {
    title: "Integrity",
    description: "We are honest engineers and reliable partners.",
  },
  {
    title: "User-centricity",
    description: "Design thinking guides every decision.",
  },
];

/* =========================================
   CAMO VEHICLE IMAGE
   Replaces the previous 3D horse model
========================================= */
function AstrideViewer() {
  return (
    <div
      className="about-astride-viewer about-reveal"
      style={{ "--reveal-delay": "140ms" }}
    >
      <div className="about-astride-image-stage is-360-ready">
        <img
          className="about-astride-photo"
          src="/images/about/camo-vehicle.png"
          alt="CAMO Mobility electric vehicle in military green"
          loading="lazy"
        />
      </div>
    </div>
  );
}

/* =========================================
   MAIN ABOUT PAGE
========================================= */
function AboutPage() {
  const pageRef = useRef(null);

  // Reveal existing page content as it enters the viewport.
  // The content itself is unchanged; only its entrance is animated.
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    const revealItems = Array.from(
      page.querySelectorAll(".about-reveal")
    );

    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reduceMotion ||
      !("IntersectionObserver" in window)
    ) {
      revealItems.forEach((item) =>
        item.classList.add("is-visible")
      );
      return undefined;
    }

    page.classList.add("about-motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    revealItems.forEach((item) =>
      observer.observe(item)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <main
      className="company-about-page"
      ref={pageRef}
    >
      {/* =====================================
          COMPANY PROFILE
      ===================================== */}
      <section className="about-profile">
        <div className="about-shell">
          <p className="about-eyebrow about-reveal">
            <span />
            COMPANY PROFILE
          </p>

          <div className="about-profile-grid">
            <div
              className="about-profile-heading about-reveal"
              style={{ "--reveal-delay": "80ms" }}
            >
              <p className="about-company-name">
                CAMO MOBILITY PRIVATE LIMITED
              </p>

              <h1>
                Built beyond
                <br />
                <span>the ordinary road</span>
              </h1>

              <div className="about-founded">
                <strong>2024</strong>
                <span>YEAR ESTABLISHED</span>
              </div>
            </div>

            <div
              className="about-profile-copy about-reveal"
              style={{ "--reveal-delay": "180ms" }}
            >
              <p className="about-profile-lead">
                An industrial design and cyber-physical engineering company
                developing clean electric mobility for demanding environments.
              </p>

              <p>
                CAMO Mobility builds purpose-made electric platforms for
                defence, off-road and specialised applications. Its work
                combines industrial design, mechanical engineering and
                electrical systems with traditional automotive know-how.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          COMPANY STORY + VEHICLE IMAGE
      ===================================== */}
      <section className="about-story">
        <div className="about-shell">
          <div className="about-story-grid">
            <div className="about-story-copy about-reveal">
              <p className="about-eyebrow">
                <span />
                OUR STORY
              </p>

              <h2>
                Designed around
                <span>the mission</span>
              </h2>

              <p>
                Most electric vehicles are designed for paved roads and
                charging stations. Defence units, remote operations and
                off-road users need solutions designed for more demanding
                terrain.
              </p>

              <p>
                CAMO began with design thinking: understanding the user,
                the terrain and the mission before engineering a solution.
              </p>
            </div>

            <AstrideViewer />
          </div>
        </div>
      </section>

      {/* =====================================
          FOUNDER
      ===================================== */}
      <section className="about-founder">
        <div className="about-shell">
          <div className="about-founder-grid">
            <div className="about-founder-photo-wrap about-reveal">
              <img
                src="/images/gokul-rajasekaran.png"
                alt="Gokul Rajasekaran, Founder and CEO of CAMO Mobility"
                className="about-founder-photo"
                loading="lazy"
              />
            </div>

            <div
              className="about-founder-content about-reveal"
              style={{ "--reveal-delay": "130ms" }}
            >
              <p className="about-eyebrow">
                <span />
                FOUNDER &amp; LEADERSHIP
              </p>

              <h2>Gokul Rajasekaran</h2>

              <p className="about-founder-role">
                Founder &amp; Chief Executive Officer
              </p>

              <p className="about-founder-education">
                M.Des, Industrial Design
                <span>
                  Indian Institute of Technology Delhi
                </span>
              </p>

              <div className="about-founder-rule" />

              <p>
                Gokul is an industrial designer specialising in design
                thinking. He founded CAMO Mobility to bring a human-centred
                design approach to rugged electric mobility.
              </p>

              <p>
                He leads the company's product vision, design direction and
                strategy, connecting user needs with engineering to create
                practical platforms built for purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          AREAS OF FOCUS
      ===================================== */}
      <section className="about-focus">
        <div className="about-shell">
          <div className="about-focus-heading about-reveal">
            <div>
              <p className="about-eyebrow">
                <span />
                WHAT WE DO
              </p>

              <h2>
                Engineering for
                <span>demanding environments</span>
              </h2>
            </div>

            <p>
              We develop cyber-physical systems where mechanical design,
              electrical systems and intelligent control work together.
            </p>
          </div>

          <div className="about-focus-list">
            {applications.map((item, index) => (
              <article
                className="about-focus-item about-reveal"
                key={item.title}
                style={{
                  "--reveal-delay": `${index * 100}ms`,
                }}
              >
                <span className="about-focus-index">
                  0{index + 1}
                </span>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          MISSION & VISION
      ===================================== */}
      <section className="about-direction">
        <div className="about-shell">
          <p className="about-eyebrow about-reveal">
            <span />
            OUR DIRECTION
          </p>

          <div className="about-direction-grid">
            <article className="about-direction-item about-reveal">
              <span>OUR MISSION</span>

              <h2>
                Clean, high-performance electric mobility for the world's
                toughest environments.
              </h2>
            </article>

            <article
              className="about-direction-item about-reveal"
              style={{ "--reveal-delay": "130ms" }}
            >
              <span>OUR VISION</span>

              <h2>
                Sustainable mobility where conventional EVs cannot reach.
              </h2>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================
          VALUES — COMPACT RESPONSIVE GRID
      ===================================== */}
      <section className="about-values">
        <div className="about-values-sticky">
          <div className="about-shell about-values-shell">
            <div className="about-values-heading about-reveal">
              <div>
                <p className="about-eyebrow">
                  <span />
                  OUR VALUES
                </p>

                <h2>What guides our work</h2>
              </div>
            </div>

            <div
              className="about-values-viewport"
              aria-label="CAMO Mobility values"
            >
              <div className="about-values-track">
                {values.map((value, index) => (
                  <article
                    className="about-value-item about-reveal"
                    key={value.title}
                    style={{
                      "--reveal-delay": `${index * 85}ms`,
                    }}
                  >
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
