import React, { useEffect, useRef, useState } from "react";
import "./AstrideDetails.css";
import "@google/model-viewer";

const ASTRIDE_IMAGES = [
  {
    src: "/images/products/astride/astride-side.png",
    alt: "CAMO ASTRIDE horse-riding simulator in profile",
  },
  {
    src: "/images/products/astride/astride-main.png",
    alt: "CAMO ASTRIDE horse-riding simulator from a three-quarter angle",
  },
];

// Keep the existing product demonstration video in its current location.
const ASTRIDE_VIDEO = "/videos/products/astride/astride-video.mp4";
const SENSOR_MODEL = "/assets/astride/horse-simulator-draco.glb";
// One continuous video containing all three gaits (add the final video at this path).
const GAIT_VIDEO = "/assets/astride/gait-reference.mp4";

const specificationGroups = [
  {
    id: "motion",
    label: "MOTION SYSTEM",
    title: "Mechanical and drive specifications",
    items: [
      ["Mechanism", "Patented double four-bar linkage with neck and head articulation"],
      ["Drive", "2 × axial flux motors, 2.5 kW each; sensor-synchronised"],
      ["Homing", "Limit-switch homing to a known start position at power-up"],
      ["Body", "Durable composite shell"],
      ["Training lanes", "2 moving-ground belts, 0.5 HP each, 1.5–6 m/s, self-returning ball"],
    ],
  },
  {
    id: "control",
    label: "SESSION CONTROL",
    title: "Electronics and rider interface",
    items: [
      ["Controller", "STM32F446 (ARM Cortex-M4, 180 MHz) with CAN-bus motor control"],
      ["Host computer", "ASUS NUC mini PC for session control and rider feedback"],
      ["Display", "4K TV dashboard (HMI) with live sensor view, posture recognition, 3D horse, coaching, drill scoring and gait sound"],
      ["Remote app", "Paired phone mirrors the session and starts drills"],
    ],
  },
];

const GAITS_SEQUENCE = [
  {
    name: "Walk",
    description: "A steady four-beat rhythm for posture and balance.",
  },
  {
    name: "Canter",
    description: "A flowing three-beat rhythm with brief suspension.",
  },
  {
    name: "Trot",
    description: "A two-beat diagonal rhythm for timing and stability.",
  },
];

function useScrollReveal() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const elements = root.querySelectorAll("[data-astride-reveal]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!("IntersectionObserver" in window) || reducedMotion.matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    root.classList.add("astride-motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return rootRef;
}

function MediaGallery() {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="astride-gallery">
      <div className="astride-gallery-stage">
        <img
          key={ASTRIDE_IMAGES[activeImage].src}
          src={ASTRIDE_IMAGES[activeImage].src}
          alt={ASTRIDE_IMAGES[activeImage].alt}
          className="astride-gallery-main"
          loading="eager"
        />
      </div>
      <div className="astride-gallery-footer">
        <div className="astride-gallery-thumbs" aria-label="ASTRIDE product images">
          {ASTRIDE_IMAGES.map((image, index) => (
            <button
              type="button"
              key={image.src}
              className={`astride-thumb${activeImage === index ? " is-active" : ""}`}
              onClick={() => setActiveImage(index)}
              aria-label={`Show ${image.label}`}
              aria-pressed={activeImage === index}
            >
              <img src={image.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <span className="astride-gallery-caption">{ASTRIDE_IMAGES[activeImage].label}</span>
      </div>
    </div>
  );
}

function ProductVideo() {
  const videoRef = useRef(null);
  const [videoError, setVideoError] = useState(false);

  const retryVideo = () => {
    setVideoError(false);
    if (videoRef.current) videoRef.current.load();
  };

  useEffect(() => {
    const video = videoRef.current;
    const section = video?.closest(".astride-film-section");
    if (!video || !section) return undefined;

    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(() => {});
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [videoError]);

  return (
    <section className="astride-film-section">
      <div className="astride-film-copy">
        <p className="astride-eyebrow"><span /> PRODUCT DEMONSTRATION</p>
        <h2>See ASTRIDE in motion.</h2>
        <p>Discover the riding experience and motion of CAMO ASTRIDE.</p>
      </div>
      <div className="astride-film-frame">
        {!videoError ? (
          <video
            ref={videoRef}
            className="astride-film"
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            preload="auto"
            style={{ pointerEvents: "none" }}
            onContextMenu={(event) => event.preventDefault()}
            onError={() => setVideoError(true)}
          >
            <source src={ASTRIDE_VIDEO} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
        ) : (
          <div className="astride-video-error" role="alert">
            <p>The demonstration video could not be loaded.</p>
            <small>Check that astride-video.mp4 is inside public/videos/products/astride/.</small>
            <button type="button" onClick={retryVideo}>Try again</button>
          </div>
        )}
      </div>
    </section>
  );
}

function SensorPlacement() {
  return (
    <section className="astride-sensor-section" data-astride-reveal>
      <div className="astride-sensor-copy astride-section-heading">
        <p className="astride-eyebrow"><span /> RIDER FEEDBACK</p>
        <h2>Sensor placement</h2>
        <p>ASTRIDE reads rider balance and contact through key points on the simulator.</p>
        <div className="astride-sensor-points">
          <article><h3>Saddle</h3><p>Seat pressure and weight distribution.</p></article>
          <article><h3>Reins</h3><p>Rein tension and contact.</p></article>
          <article><h3>Belly</h3><p>Leg pressure and rider aids.</p></article>
          <article><h3>Stirrups</h3><p>Weight through each leg and rider balance.</p></article>
        </div>
      </div>
      <figure className="astride-sensor-figure">
        <model-viewer
          className="astride-sensor-model"
          src={SENSOR_MODEL}
          alt="CAMO ASTRIDE three-dimensional horse simulator"
          auto-rotate
          auto-rotate-delay="0"
          rotation-per-second="18deg"
          interaction-prompt="none"
          camera-orbit="0deg 75deg auto"
          field-of-view="27deg"
          disable-zoom
          disable-pan
          loading="eager"
          shadow-intensity="0.8"
          exposure="1"
        />
      </figure>
    </section>
  );
}

function RidingGaits() {
  const [videoError, setVideoError] = useState(false);

  return (
    <section className="astride-gaits-section" data-astride-reveal>
      <div className="astride-gaits-copy astride-section-heading">
        <p className="astride-eyebrow"><span /> RIDING EXPERIENCE</p>
        <h2>Three riding gaits</h2>
        <p>Explore the distinct Walk, Canter and Trot movements in the simulator.</p>
        <div className="astride-gaits-sequence" aria-label="Riding gaits">
          {GAITS_SEQUENCE.map((gait, index) => (
            <article className="astride-gait-sequence-item" key={gait.name}>
              <div className="astride-gait-sequence-title">
                <span>0{index + 1}</span>
                <strong>{gait.name}</strong>
              </div>
              <p>{gait.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="astride-gaits-video-wrap">
        {!videoError ? (
          <div className="astride-gaits-video-crop">
            <video
              className="astride-gaits-video"
              autoPlay
              muted
              loop
              playsInline
              controls={false}
              disablePictureInPicture
              disableRemotePlayback
              preload="auto"
              style={{ pointerEvents: "none" }}
              onContextMenu={(event) => event.preventDefault()}
              onError={() => setVideoError(true)}
              aria-label="CAMO ASTRIDE riding gait demonstration"
            >
              <source src={GAIT_VIDEO} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>
        ) : (
          <div className="astride-gaits-placeholder" role="alert">
            <p>The gait video could not be loaded.</p>
            <span>Confirm that <strong>gait-reference.mp4</strong> is in <strong>public/assets/astride/</strong>.</span>
            <button type="button" onClick={() => setVideoError(false)}>Try again</button>
          </div>
        )}
      </div>
    </section>
  );
}

function SpecificationGroup({ group, index }) {
  return (
    <section
      className={`astride-spec-group astride-spec-group--${group.id}`}
      data-astride-reveal
      style={{ "--astride-delay": `${Math.min(index * 45, 180)}ms` }}
    >
      <div className="astride-spec-heading">
        <p className="astride-spec-label">{group.label}</p>
        <h3>{group.title}</h3>
      </div>
      <div className="astride-spec-items">
        {group.items.map(([label, value]) => (
          <article className="astride-spec-item" key={label}>
            <h4>{label}</h4>
            <p>{value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AstrideDetails() {
  const pageRef = useScrollReveal();

  return (
    <div className="astride-detail-page" ref={pageRef}>
      <section className="astride-hero">
        <div className="astride-shell">
          <div className="astride-hero-grid">
            <div className="astride-hero-copy" data-astride-reveal>
              <p className="astride-eyebrow"><span /> EQUINE SIMULATION TECHNOLOGY</p>
              <p className="astride-brand">CAMO</p>
              <h1>ASTRIDE</h1>
              <p className="astride-tagline">Motion. Precision. Experience.</p>
              <p className="astride-intro">
                A horse simulator for riding training and fitness. It builds the muscle
                memory needed to ride a real horse, so riders can progress with confidence.
              </p>
            </div>
            <div className="astride-hero-media" data-astride-reveal>
              <MediaGallery />
            </div>
          </div>
        </div>
      </section>

      <div className="astride-shell astride-content-shell">
        <ProductVideo />
        <SensorPlacement />
        <RidingGaits />

        <section className="astride-specifications" id="astride-specifications">
          <div className="astride-specifications-top" data-astride-reveal>
            <div>
              <p className="astride-eyebrow"><span /> TECHNICAL INFORMATION</p>
              <h2>Built for controlled motion.</h2>
            </div>
          </div>
          <div className="astride-spec-groups">
            {specificationGroups.map((group, index) => (
              <SpecificationGroup key={group.id} group={group} index={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AstrideDetails;
