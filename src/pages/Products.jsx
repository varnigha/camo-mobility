
import React, { useEffect, useRef, useState } from "react";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

import { ArrowUpRight } from "lucide-react";

import "./Products.css";

/* =========================================
   CAMO PRODUCT COLLECTION
   Existing product content preserved
========================================= */

const products = [
  {
    number: "01",
    name: "TERRON",
    category: "ELECTRIC OFF-ROAD VEHICLE",
    tagline: "POWER. TERRAIN. CONTROL.",
    description:
      "A rugged electric utility platform developed for demanding terrain and specialised mobility.",
    image: "/images/terron.jpg",
    background: "#F0F0EE",
    features: [
      "18 kW dual-motor setup",
      "16.5 kWh battery",
      "Up to 170 km range",
    ],
  },
  {
    number: "02",
    name: "URBANA",
    category: "ELECTRIC UTILITY VEHICLE",
    tagline: "UTILITY. EFFICIENCY. EVERYDAY.",
    description:
      "A practical electric utility vehicle combining compact proportions, strong wheel torque and efficient electric performance.",
    image: "/images/urban-a.jpg",
    background: "#F4F4F2",
    features: [
      "9 kW electric motor",
      "2,100 Nm peak wheel torque",
      "Up to 170 km range",
      "500 kg payload capacity",
    ],
  },
  {
    number: "03",
    name: "UGV",
    category: "UNMANNED GROUND VEHICLE",
    tagline: "ENGINEERING NEW POSSIBILITIES.",
    description:
      "An unmanned ground vehicle concept within the CAMO development portfolio, exploring new directions in mobility platforms.",
    image: "/images/ugv.jpg",
    background: "#EEEEEC",
    features: [],
  },
  {
    number: "04",
    name: "ASTRIDE",
    category: "EQUINE SIMULATION TECHNOLOGY",
    tagline: "MOTION. PRECISION. EXPERIENCE.",
    description:
      "A motion-based horse simulator featuring a patented double four-bar linkage system that recreates horse movements for immersive training.",
    image: "/images/astride.jpg",
    background: "#F3F3F1",
    features: [
      "Patented double four-bar linkage",
      "4K dashboard display",
      "10 load cells",
      "Walk, Trot and Canter modes",
    ],
  },
  {
    number: "05",
    name: "SKATEBOARD",
    category: "EV SKATEBOARD PLATFORM",
    tagline: "A FOUNDATION FOR ELECTRIC MOBILITY.",
    description:
      "An electric vehicle skateboard platform developed as part of the CAMO technology portfolio.",
    image: "/images/skateboard.png",
    background: "#EFEFED",
    features: [
      "Technology Readiness Level 6",
    ],
  },
];

/* =========================================
   ANIMATION SETTINGS
========================================= */

const clamp = (value) =>
  Math.min(1, Math.max(0, value));

const slideTransition = {
  duration: 0.38,
  ease: [0.22, 1, 0.36, 1],
};


/* =========================================
   PRODUCT INFORMATION
   Only the text content changes per slide
========================================= */

function ProductInformation({ product }) {
  return (
    <motion.div
      className="product-information"

      initial={{
        opacity: 0,
        y: 12,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      exit={{
        opacity: 0,
        y: -8,
      }}

      transition={slideTransition}
    >

      {/* PRODUCT CATEGORY */}

      <div className="product-category">
        <span>{product.number}</span>

        <span className="product-category-line" />

        <span>{product.category}</span>
      </div>


      {/* PRODUCT NAME */}

      <h2
        className={`product-heading ${
          product.name === "SKATEBOARD"
            ? "product-heading--long"
            : ""
        }`}
      >

        <span className="product-brand-word">
          CAMO
        </span>

        <span className="product-model-word">
          {product.name}
        </span>

      </h2>


      <div className="product-heading-accent" />


      {/* TAGLINE */}

      <p className="product-tagline">
        {product.tagline}
      </p>


      {/* DESCRIPTION */}

      <p className="product-description">
        {product.description}
      </p>


      {/* FEATURES */}

      {product.features.length > 0 && (
        <ul className="product-features">

          {product.features.map((feature, index) => (
            <motion.li
              key={feature}

              initial={{
                opacity: 0,
                x: -6,
              }}

              animate={{
                opacity: 1,
                x: 0,
              }}

              transition={{
                duration: 0.3,
                delay: 0.1 + index * 0.06,
              }}
            >
              {feature}
            </motion.li>
          ))}

        </ul>
      )}


      {/* TECHNICAL DETAILS */}

      <a
        href="#technology"
        className="product-details-button"
      >
        Explore Technical Details

        <ArrowUpRight
          size={17}
          strokeWidth={1.4}
        />
      </a>

    </motion.div>
  );
}


/* =========================================
   PRODUCT IMAGE
   All images share one fixed canvas
========================================= */

function ProductVisual({ product }) {
  return (
    <div className="product-image-column">

      <div className="product-image-caption">
        <span>CAMO MOBILITY PRESENTS</span>
        <span>{product.number} / 05</span>
      </div>


      <div className="product-image-canvas">

        <AnimatePresence
          mode="sync"
          initial={false}
        >

          <motion.img
            key={product.image}

            className="product-image"

            src={product.image}

            alt={`${product.name} by CAMO Mobility`}

            draggable="false"
            loading="eager"
            decoding="async"

            initial={{
              opacity: 0,
            }}

            animate={{
              opacity: 1,
            }}

            exit={{
              opacity: 0,
            }}

            transition={{
              duration: 0.38,
              ease: "easeInOut",
            }}
          />

        </AnimatePresence>

      </div>


      <div className="product-image-footer">
        <span>{product.category}</span>
        <span>ENGINEERED FOR THE FUTURE</span>
      </div>

    </div>
  );
}


/* =========================================
   MOBILE PRODUCT PRESENTATION
========================================= */

function MobileProduct({ product, index }) {
  return (
    <motion.article
      className="product-mobile-scene"

      initial={{
        opacity: 0,
        y: 16,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
        amount: 0.15,
      }}

      transition={slideTransition}
    >

      <div className="product-category">
        <span>{product.number}</span>

        <span className="product-category-line" />

        <span>{product.category}</span>
      </div>


      <h2
        className={`product-heading ${
          product.name === "SKATEBOARD"
            ? "product-heading--long"
            : ""
        }`}
      >
        <span className="product-brand-word">
          CAMO
        </span>

        <span className="product-model-word">
          {product.name}
        </span>
      </h2>


      <div className="product-heading-accent" />


      <p className="product-tagline">
        {product.tagline}
      </p>


      <p className="product-description">
        {product.description}
      </p>


      {product.features.length > 0 && (
        <ul className="product-features">
          {product.features.map((feature) => (
            <li key={feature}>
              {feature}
            </li>
          ))}
        </ul>
      )}


      <a
        href="#technology"
        className="product-details-button"
      >
        Explore Technical Details
        <ArrowUpRight size={17} />
      </a>


      <div className="product-mobile-image">
        <img
          src={product.image}
          alt={`${product.name} by CAMO Mobility`}
          loading="lazy"
          decoding="async"
        />
      </div>


      <div className="product-mobile-footer">
        <span>CAMO MOBILITY</span>

        <span>
          {String(index + 1).padStart(2, "0")} / 05
        </span>
      </div>

    </motion.article>
  );
}


/* =========================================
   MAIN PRODUCTS SECTION
========================================= */

export default function Products() {
  const sectionRef = useRef(null);

  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" &&
      window.innerWidth <= 760
  );


  /* =====================================
     PRELOAD PRODUCT IMAGES
  ===================================== */

  useEffect(() => {
    products.forEach((product) => {
      const image = new window.Image();

      image.src = product.image;
    });
  }, []);


  /* =====================================
     OBSERVE PRODUCT SECTION SCROLL
  ===================================== */

  const {
    scrollYProgress,
  } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });


  /* =====================================
     SCROLL-CONTROLLED PRODUCT SELECTION
  ===================================== */

  useMotionValueEvent(
    scrollYProgress,
    "change",
    (latest) => {
      if (isMobile) return;

      const currentIndex = activeIndexRef.current;

      const nextIndex = Math.min(
        products.length - 1,
        Math.floor(clamp(latest) * products.length)
      );

      if (nextIndex !== currentIndex) {
        activeIndexRef.current = nextIndex;

        setActiveIndex(nextIndex);
      }
    }
  );


  /* =====================================
     PROGRESS BAR
  ===================================== */

  const progressScale = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 1]
  );


  /* =====================================
     RESPONSIVE LAYOUT
  ===================================== */

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 760;

      setIsMobile(mobile);

      if (!mobile) {
        const progress = clamp(
          scrollYProgress.get()
        );

        const index = Math.min(
          products.length - 1,
          Math.floor(progress * products.length)
        );

        activeIndexRef.current = index;

        setActiveIndex(index);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };

  }, [scrollYProgress]);


  /* =====================================
     CURRENT PRODUCT
  ===================================== */

  const currentProduct = products[activeIndex];


  /* =====================================
     RENDER
  ===================================== */

  return (
    <section
      ref={sectionRef}

      className={`products-section ${
        isMobile ? "products-section--mobile" : ""
      }`}

      id="products"
    >

      <div className="products-stage">


        {/* =================================
            PRODUCT COLLECTION HEADER
        ================================= */}

        <header className="products-header">

          <div>
            <span className="products-brand">
              CAMO MOBILITY
            </span>

            <h1>THE PRODUCT COLLECTION</h1>
          </div>

          <span className="products-header-caption">
            ENGINEERING IN MOTION
          </span>

        </header>


        {/* =================================
            SCROLL PROGRESS
        ================================= */}

        <div className="products-progress">

          <motion.div
            className="products-progress-fill"

            style={{
              scaleX: progressScale,
            }}
          />

        </div>


        {/* =================================
            DESKTOP CINEMATIC SLIDESHOW
        ================================= */}

        {!isMobile && (

          <div
            className="products-slides"

            style={{
              backgroundColor: currentProduct.background,
            }}
          >

            <div className="product-scene">


              {/* BACKGROUND MODEL TEXT */}

              <AnimatePresence
                mode="wait"
                initial={false}
              >

                <motion.div
                  key={currentProduct.name}

                  className="product-scene-watermark"

                  initial={{
                    opacity: 0,
                    y: 8,
                  }}

                  animate={{
                    opacity: 1,
                    y: 0,
                  }}

                  exit={{
                    opacity: 0,
                    y: -6,
                  }}

                  transition={slideTransition}

                  aria-hidden="true"
                >
                  {currentProduct.name}
                </motion.div>

              </AnimatePresence>


              {/* FIXED TEXT SLOT */}

              <div className="product-text-slot">

                <AnimatePresence
                  mode="wait"
                  initial={false}
                >

                  <ProductInformation
                    key={currentProduct.name}
                    product={currentProduct}
                  />

                </AnimatePresence>

              </div>


              {/* FIXED IMAGE SLOT */}

              <div className="product-visual-slot">

                <ProductVisual
                  product={currentProduct}
                />

              </div>

            </div>

          </div>

        )}


        {/* =================================
            MOBILE PRODUCT LIST
        ================================= */}

        {isMobile && (

          <div className="products-mobile-list">

            {products.map((product, index) => (
              <MobileProduct
                key={product.name}
                product={product}
                index={index}
              />
            ))}

          </div>

        )}


        {/* =================================
            PRODUCT FOOTER
        ================================= */}

        <footer className="products-footer">

          <span>
            DESIGNED FOR WHAT'S NEXT
          </span>

          {!isMobile && (
            <span>
              {String(activeIndex + 1).padStart(2, "0")} / 05
            </span>
          )}

          <span>
            CHENNAI · INDIA
          </span>

        </footer>


      </div>

    </section>
  );
}
