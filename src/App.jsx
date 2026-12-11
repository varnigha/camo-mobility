import React, { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import AboutPage from "./pages/AboutPage";
import Technology from "./pages/Technology";
import Applications from "./pages/Applications";
import Contact from "./pages/Contact";

// Product detail pages
import TerronDetails from "./pages/products/TerronDetails";
import UrbanaDetails from "./pages/products/UrbanaDetails";
import UGVDetails from "./pages/products/UGVDetails";
import AstrideDetails from "./pages/products/AstrideDetails";

import "./App.css";

// Product slug → corresponding detail component
const productPages = {
  terron: TerronDetails,
  urbana: UrbanaDetails,
  "camo-urbana": UrbanaDetails,
  ugv: UGVDetails,
  astride: AstrideDetails,
};

const homeSectionIds = [
  "home",
  "technology",
  "applications",
  "contact",
];

function ProductNotFound() {
  return (
    <section className="product-not-found">
      <p>CAMO MOBILITY / PRODUCTS</p>

      <h1>Product page not found</h1>

      <p>
        The product page is unavailable. Please return to
        the home page.
      </p>

      <a href="/">Back to home</a>
    </section>
  );
}

function HomeSections() {
  return (
    <>
      <section id="home" className="app-section">
        <Home />
      </section>

      <section id="about-section" className="app-section">
        <About />
      </section>

      <section
        id="technology"
        className="app-section nav-scroll-section"
      >
        <Technology />
      </section>

      <section
        id="applications"
        className="app-section nav-scroll-section"
      >
        <Applications />
      </section>

      <section
        id="contact"
        className="app-section nav-scroll-section"
      >
        <Contact />
      </section>
    </>
  );
}

function App() {
  const currentPath =
    window.location.pathname.replace(/\/+$/, "") || "/";

  const isAboutPage = currentPath === "/about";

  const productRoute = currentPath.match(
    /^\/products\/([^/]+)$/
  );

  const productSlug = productRoute
    ? productRoute[1].toLowerCase()
    : "";

  const ProductComponent = productPages[productSlug];

  const isProductPage = Boolean(productRoute);

  // Scroll to the hash section after the Home page renders.
  useEffect(() => {
    if (isAboutPage || isProductPage) return;

    const scrollToHashSection = () => {
      const sectionId = window.location.hash.slice(1);

      if (!homeSectionIds.includes(sectionId)) return;

      // Wait for React to render the page sections.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const section = document.getElementById(sectionId);

          if (section) {
            section.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        });
      });
    };

    scrollToHashSection();

    window.addEventListener(
      "hashchange",
      scrollToHashSection
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        scrollToHashSection
      );
    };
  }, [isAboutPage, isProductPage]);

  return (
    <div className="app">
      <Navbar />

      <main>
        {isAboutPage ? (
          <AboutPage />
        ) : isProductPage ? (
          ProductComponent ? (
            <ProductComponent />
          ) : (
            <ProductNotFound />
          )
        ) : (
          <HomeSections />
        )}
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;