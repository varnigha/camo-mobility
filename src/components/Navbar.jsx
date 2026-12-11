import React, { useState, useEffect } from "react";
import "./Navbar.css";

import {
  ArrowUpRight,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

const products = [
  {
    name: "CAMO TERRON",
    description: "Electric off-road vehicle",
    image: "/images/terron.jpg",
    href: "/products/terron",
  },
  {
    name: "CAMO URBANA",
    description: "Electric utility vehicle",
    image: "/images/urban-a.jpg",
    href: "/products/urbana",
  },
  {
    name: "CAMO UGV",
    description: "Unmanned ground vehicle",
    image: "/images/ugv.jpg",
    href: "/products/ugv",
  },
  {
    name: "CAMO ASTRIDE",
    description: "Equine simulation technology",
    image: "/images/astride.jpg",
    href: "/products/astride",
  },
];

const sectionIds = [
  "home",
  "technology",
  "applications",
  "contact",
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const currentPath =
    window.location.pathname.replace(/\/+$/, "") || "/";

  const isAboutPage = currentPath === "/about";
  const isProductPage = currentPath.startsWith("/products");

  const closeMenu = () => {
    setMenuOpen(false);
    setProductsOpen(false);
  };

  const toggleProducts = () => {
    setProductsOpen((previous) => !previous);
  };

  // Navigate to a section on the Home page.
  const navigateToSection = (sectionId) => {
    closeMenu();

    // If not already on Home, navigate to Home with the hash.
    if (window.location.pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }

    // Already on Home: scroll to the section directly.
    const section = document.getElementById(sectionId);

    if (section) {
      window.history.pushState(null, "", `/#${sectionId}`);

      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setActiveSection(sectionId);
    } else {
      window.location.href = `/#${sectionId}`;
    }
  };

  // Set active menu item based on the current page.
  useEffect(() => {
    if (isAboutPage) {
      setActiveSection("about");
      return;
    }

    if (isProductPage) {
      setActiveSection("products");
      return;
    }

    const hash = window.location.hash.replace("#", "");

    if (sectionIds.includes(hash)) {
      setActiveSection(hash);
    } else {
      setActiveSection("home");
    }
  }, [isAboutPage, isProductPage]);

  // Observe Home page sections and update active navbar item.
  useEffect(() => {
    if (isAboutPage || isProductPage) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.15, 0.3, 0.5],
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [isAboutPage, isProductPage]);

  // Update active section when browser back/forward is used.
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");

      if (sectionIds.includes(hash)) {
        setActiveSection(hash);
      }
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );
    };
  }, []);

  return (
    <nav
      className={`navbar ${
        productsOpen ? "navbar-products-open" : ""
      }`}
      aria-label="Main navigation"
      onMouseLeave={() => {
        if (window.innerWidth > 900) {
          setProductsOpen(false);
        }
      }}
    >
      {/* LOGO */}
      <div className="nav-logo">
        <a
          href="/#home"
          onClick={(event) => {
            event.preventDefault();
            navigateToSection("home");
          }}
          aria-label="CAMO Mobility home"
        >
          <img
            src="/images/camo-logo-green.png"
            alt="CAMO Mobility"
          />
        </a>
      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        className="menu-toggle"
        type="button"
        onClick={() => {
          setMenuOpen((previous) => !previous);
          setProductsOpen(false);
        }}
        aria-label={
          menuOpen
            ? "Close navigation menu"
            : "Open navigation menu"
        }
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* NAVIGATION LINKS */}
      <div
        id="primary-navigation"
        className={`nav-links ${menuOpen ? "open" : ""}`}
      >
        {/* HOME */}
        <a
          href="/#home"
          className={activeSection === "home" ? "active" : ""}
          onClick={(event) => {
            event.preventDefault();
            navigateToSection("home");
          }}
        >
          Home
        </a>

        {/* ABOUT US */}
        <a
          href="/about"
          className={isAboutPage ? "active" : ""}
          aria-current={isAboutPage ? "page" : undefined}
          onClick={closeMenu}
        >
          About Us
        </a>

        {/* PRODUCTS */}
        <div
          className={`nav-products ${
            productsOpen ? "products-active" : ""
          }`}
          onMouseEnter={() => {
            if (window.innerWidth > 900) {
              setProductsOpen(true);
            }
          }}
        >
          <button
            className={`nav-products-trigger ${
              isProductPage ? "active" : ""
            }`}
            type="button"
            onClick={toggleProducts}
            aria-expanded={productsOpen}
            aria-controls="products-dropdown"
          >
            Products

            <ChevronDown
              size={15}
              className="products-chevron"
            />
          </button>

          {/* PRODUCT DROPDOWN */}
          <div
            id="products-dropdown"
            className={`products-dropdown ${
              productsOpen ? "products-dropdown-open" : ""
            }`}
            aria-hidden={!productsOpen}
          >
            <div className="products-dropdown-inner">
              <div className="products-dropdown-heading">
                <div>
                  <span className="products-dropdown-eyebrow">
                    CAMO MOBILITY
                  </span>

                  <h2>Explore our products.</h2>
                </div>
              </div>

              <div className="products-dropdown-grid">
                {products.map((product) => (
                  <a
                    href={product.href}
                    className="dropdown-product"
                    key={product.name}
                    onClick={closeMenu}
                    tabIndex={productsOpen ? 0 : -1}
                  >
                    <div className="dropdown-product-image">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />

                      <span className="dropdown-product-arrow">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>

                    <div className="dropdown-product-info">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TECHNOLOGY */}
        <a
          href="/#technology"
          className={
            activeSection === "technology" ? "active" : ""
          }
          onClick={(event) => {
            event.preventDefault();
            navigateToSection("technology");
          }}
        >
          Technology
        </a>

        {/* APPLICATIONS */}
        <a
          href="/#applications"
          className={
            activeSection === "applications" ? "active" : ""
          }
          onClick={(event) => {
            event.preventDefault();
            navigateToSection("applications");
          }}
        >
          Applications
        </a>

        {/* CONTACT */}
        <a
          href="/#contact"
          className={`contact-btn ${
            activeSection === "contact" ? "active" : ""
          }`}
          onClick={(event) => {
            event.preventDefault();
            navigateToSection("contact");
          }}
        >
          Contact Us
          <ArrowUpRight size={16} />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
/* Navbar section navigation */
