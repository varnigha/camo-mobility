import React from "react";
import {
  Wrench,
  BatteryCharging,
  Cpu,
} from "lucide-react";

import "./Technology.css";

const disciplines = [
  {
    number: "01",
    title: "Mechanical Engineering",
    description:
      "Traditional automotive engineering expertise informs mechanical design and the development of purpose-built mobility platforms.",
    icon: Wrench,
  },
  {
    number: "02",
    title: "Electric Mobility",
    description:
      "Electric vehicle technologies are integrated into mobility platforms designed around their intended applications.",
    icon: BatteryCharging,
  },
  {
    number: "03",
    title: "Control & Electronics",
    description:
      "Electronic and cyber-physical systems bring together control, connectivity and sensor-based interaction.",
    icon: Cpu,
  },
];

function Technology() {
  return (
    <section className="technology-section" id="technology">
      <div className="technology-container">
        {/* SECTION LABEL */}
        <div className="technology-eyebrow">
          <span />
          OUR ENGINEERING APPROACH
        </div>

        {/* MAIN HEADING AND INTRODUCTION */}
        <div className="technology-heading">
          <div className="technology-title-wrap">
            <h2>
              THREE DISCIPLINES
              <br />
              <span>ONE APPROACH</span>
            </h2>
          </div>

          <div className="technology-description-wrap">
            <p className="technology-description">
              We bring mechanical engineering, electric mobility
              and intelligent control technologies together to
              develop specialised mobility solutions.
            </p>
          </div>
        </div>

        {/* ENGINEERING DISCIPLINES */}
        <div className="technology-disciplines">
          {disciplines.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="technology-discipline"
                key={item.number}
              >
                <div className="technology-discipline-top">
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        {/* SHARED MOBILITY PLATFORM */}
        <div className="technology-platform">
          <div className="technology-platform-copy">
            <span className="technology-platform-label">
              CAMO MOBILITY PLATFORM
            </span>

            <h3>
              ONE PLATFORM
              <br />
              <span>THREE VEHICLES</span>
            </h3>

            <p>
              A shared electric mobility platform adapted
              for TERRON, UGV and URBANA.
            </p>
          </div>

          <div className="technology-platform-image">
            <img
              src="/images/skateboard-platform.png"
              alt="CAMO shared electric mobility platform chassis"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Technology;
