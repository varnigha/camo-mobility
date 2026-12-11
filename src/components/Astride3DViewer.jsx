
import React, { useEffect, useRef, useState } from "react";
import "./Astride3DViewer.css";

const VIEWS = [
  {
    label: "3/4",
    orbit: "35deg 75deg 110%",
    angle: 35,
  },
  {
    label: "Front",
    orbit: "0deg 85deg 110%",
    angle: 0,
  },
  {
    label: "Side",
    orbit: "90deg 85deg 110%",
    angle: 90,
  },
  {
    label: "Top",
    orbit: "0deg 18deg 125%",
    angle: 0,
  },
];

function Astride3DViewer() {
  const viewerRef = useRef(null);

  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeView, setActiveView] = useState("3/4");
  const [angle, setAngle] = useState(35);

  useEffect(() => {
    const viewer = viewerRef.current;

    if (!viewer) return;

    const handleLoad = () => {
      setLoaded(true);
      setError(false);
    };

    const handleProgress = (event) => {
      const percentage = Math.round(
        (event.detail?.totalProgress || 0) * 100
      );

      setProgress(percentage);
    };

    const handleError = (event) => {
      console.error("ASTRIDE model loading error:", event);
      setError(true);
    };

    viewer.addEventListener("load", handleLoad);
    viewer.addEventListener("progress", handleProgress);
    viewer.addEventListener("error", handleError);

    return () => {
      viewer.removeEventListener("load", handleLoad);
      viewer.removeEventListener("progress", handleProgress);
      viewer.removeEventListener("error", handleError);
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;

    if (!viewer) return;

    if (autoRotate) {
      viewer.setAttribute("auto-rotate", "");
    } else {
      viewer.removeAttribute("auto-rotate");
    }
  }, [autoRotate]);

  const selectView = (view) => {
    const viewer = viewerRef.current;

    if (!viewer) return;

    viewer.cameraOrbit = view.orbit;

    setAngle(view.angle);
    setActiveView(view.label);
    setAutoRotate(false);
  };

  const handleAngleChange = (event) => {
    const value = Number(event.target.value);
    const viewer = viewerRef.current;

    if (!viewer) return;

    viewer.cameraOrbit = `${value}deg 75deg 110%`;

    setAngle(value);
    setActiveView("Custom");
    setAutoRotate(false);
  };

  const resetView = () => {
    selectView(VIEWS[0]);
  };

  return (
    <div className="astride3d-viewer">

      {/* 3D MODEL STAGE */}

      <div className="astride3d-stage">

        <model-viewer
          ref={viewerRef}
          src="/models/horse-simulator-draco.glb"
          alt="Interactive 3D model of CAMO ASTRIDE horse simulator"

          camera-controls
          auto-rotate
          auto-rotate-delay="1800"
          rotation-per-second="9deg"

          camera-orbit="35deg 75deg 110%"
          field-of-view="28deg"

          min-camera-orbit="auto 15deg 65%"
          max-camera-orbit="auto 165deg 180%"

          environment-image="neutral"
          tone-mapping="commerce"
          exposure="1.08"
          shadow-intensity="0.7"

          interaction-prompt="none"
          touch-action="pan-y"
          loading="eager"

          style={{
            width: "100%",
            height: "100%",
          }}
        />

        {!loaded && !error && (
          <div className="astride3d-loading">
            <span>LOADING ASTRIDE MODEL</span>

            <div className="astride3d-loading-bar">
              <div
                style={{ width: `${progress}%` }}
              />
            </div>

            <small>{progress}%</small>
          </div>
        )}

        {error && (
          <div className="astride3d-error">
            <p>Unable to load the 3D model.</p>
            <small>
              Check that the GLB file is available at
              /models/horse-simulator-draco.glb
            </small>
          </div>
        )}

        <div className="astride3d-drag-label">
          DRAG TO EXPLORE
        </div>

      </div>

      {/* ANGLE SLIDER */}

      <div className="astride3d-angle-control">

        <span className="astride3d-control-label">
          VIEW ANGLE
        </span>

        <input
          type="range"
          min="-180"
          max="180"
          step="1"
          value={angle}
          onChange={handleAngleChange}
          aria-label="Rotate ASTRIDE model horizontally"
        />

        <span className="astride3d-angle-value">
          {String(angle).padStart(3, "0")}°
        </span>

      </div>

      {/* VIEWER TOOLBAR */}

      <div className="astride3d-toolbar">

        <button
          type="button"
          className={autoRotate ? "active" : ""}
          onClick={() => setAutoRotate((value) => !value)}
        >
          {autoRotate ? "Pause rotation" : "Auto-rotate"}
        </button>

        <span className="astride3d-divider" />

        {VIEWS.map((view) => (
          <button
            type="button"
            key={view.label}
            className={activeView === view.label ? "active" : ""}
            onClick={() => selectView(view)}
          >
            {view.label}
          </button>
        ))}

        <span className="astride3d-divider" />

        <button
          type="button"
          onClick={resetView}
        >
          Reset
        </button>

      </div>

    </div>
  );
}

export default Astride3DViewer;
