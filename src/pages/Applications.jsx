
import React, {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import {
  ShieldCheck,
  Mountain,
  Building2,
  Activity,
  ArrowUpRight,
} from "lucide-react";

import "./Applications.css";

const areas = [
  {
    title: "Defence & Specialised Mobility",
    description:
      "Electric mobility solutions for specialised operating environments.",
    icon: ShieldCheck,
  },
  {
    title: "Off-Road & Utility",
    description:
      "Mobility platforms designed for off-road and utility-oriented requirements.",
    icon: Mountain,
  },
  {
    title: "Urban Mobility",
    description:
      "Electric vehicle platforms for developing practical urban mobility solutions.",
    icon: Building2,
  },
  {
    title: "Equestrian Training & Fitness",
    description:
      "Simulated riding movement for training, fitness and recreation, with potential applications in hippotherapy.",
    icon: Activity,
  },
];

function Applications() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const distanceRef = useRef(0);

  const [layout, setLayout] = useState({
    isMobile:
      typeof window !== "undefined" &&
      window.innerWidth <= 800,
    sectionHeight: 0,
  });

  /* Measure horizontal scroll distance */

  const measureLayout = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track) return;

    const isMobile = window.innerWidth <= 800;

    if (isMobile) {
      distanceRef.current = 0;

      setLayout({
        isMobile: true,
        sectionHeight: 0,
      });

      return;
    }

    const overflow = Math.max(
      0,
      track.scrollWidth - viewport.clientWidth
    );

    distanceRef.current = overflow;

    setLayout({
      isMobile: false,
      sectionHeight: window.innerHeight + overflow,
    });
  }, []);

  /* Observe layout and resize */

  useLayoutEffect(() => {
    measureLayout();

    let observer;

    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measureLayout);

      if (viewportRef.current) {
        observer.observe(viewportRef.current);
      }

      if (trackRef.current) {
        observer.observe(trackRef.current);
      }
    }

    window.addEventListener("resize", measureLayout);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measureLayout);
    };
  }, [measureLayout]);

  /* Original vertical-to-horizontal scrolling */

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const horizontalX = useTransform(
    scrollYProgress,
    (progress) => -progress * distanceRef.current
  );

  const progressScale = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 1]
  );

  return (
    <section
      className={`applications-section ${
        layout.isMobile ? "applications-mobile" : ""
      }`}
      id="applications"
      ref={sectionRef}
      style={
        !layout.isMobile && layout.sectionHeight > 0
          ? { height: `${layout.sectionHeight}px` }
          : undefined
      }
    >
      <div className="applications-stage">

        {/* SECTION LABEL */}

        <div className="applications-eyebrow">
          <span />
          APPLICATION AREAS
        </div>

        {/* HEADING AND DESCRIPTION */}

        <div className="applications-heading">
          <h2>
            BUILT FOR
            <br />
            <span>DIFFERENT NEEDS</span>
          </h2>

          <p>
            Our engineering work spans different mobility
            environments and specialised application areas.
          </p>
        </div>

        {/* ORIGINAL HORIZONTAL SCROLL */}

        <div
          className="applications-track-window"
          ref={viewportRef}
        >
          <motion.div
            className="applications-list"
            ref={trackRef}
            style={{
              x: layout.isMobile ? 0 : horizontalX,
            }}
          >
            {areas.map((area) => {
              const Icon = area.icon;

              return (
                <motion.article
                  className="applications-card"
                  key={area.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{
                    once: true,
                    amount: 0.1,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >

                  {/* ICON — NO NUMBERS */}

                  <div className="applications-card-top">
                    <div className="applications-icon">
                      <Icon
                        size={30}
                        strokeWidth={1.4}
                      />
                    </div>
                  </div>

                  {/* CARD CONTENT */}

                  <div className="applications-card-content">
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>

                  <ArrowUpRight
                    className="applications-card-arrow"
                    size={22}
                    strokeWidth={1.4}
                  />

                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* ORIGINAL PROGRESS LINE */}

        {!layout.isMobile && (
          <div className="applications-progress">
            <motion.div
              className="applications-progress-fill"
              style={{ scaleX: progressScale }}
            />
          </div>
        )}

        {/* NO NUMBERS OR BOTTOM CAPTIONS */}

      </div>
    </section>
  );
}

export default Applications;
