import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import "./BackToTop.css";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 350);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <a
      href="#home"
      className={`back-to-top ${
        visible ? "back-to-top--visible" : ""
      }`}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp
        size={22}
        strokeWidth={1.5}
      />
    </a>
  );
}

export default BackToTop;