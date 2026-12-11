
import React from "react";

import {
  MapPin,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Technology", href: "#technology" },
    { label: "Applications", href: "#applications" },
    { label: "Contact Us", href: "#contact" },
  ];

  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-main">

          {/* CAMO BRAND */}

          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
              aria-label="CAMO Mobility home"
            >
              <img
                src="/images/camo-logo-green.png"
                alt="CAMO Mobility"
              />
            </a>

            <p className="footer-description">
              Engineering clean energy mobility solutions for
              defence, off-road and specialised applications.
            </p>

            {/* INSTITUTIONAL INCUBATION ACKNOWLEDGEMENT */}

            <div className="footer-incubation">

              <span className="footer-incubation-label">
                INCUBATED WITH
              </span>

              <img
                src="/images/iitm-pravartak-logo.png"
                alt="IITM Pravartak - Catalysing Innovation"
                className="footer-incubation-logo"
              />

            </div>

          </div>


          {/* QUICK LINKS */}

          <div className="footer-links-column">

            <h3 className="footer-heading">
              Quick Links
            </h3>

            <nav className="footer-links">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
            </nav>

          </div>


          {/* LOCATION */}

          <div className="footer-location-column">

            <h3 className="footer-heading">
              Our Location
            </h3>

            <div className="footer-location">

              <MapPin
                size={20}
                strokeWidth={1.4}
              />

              <p>
                 35, Industrial Estate, Perungudi,
                   Chennai, Tamil Nadu 600096
              </p>

            </div>

            <a
              href="#contact"
              className="footer-contact-link"
            >
             
            </a>

          </div>

        </div>


        {/* COPYRIGHT */}

        <div className="footer-bottom">

          

          <a
            href="#home"
            className="footer-back-top"
          >
           
            
    
            
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
