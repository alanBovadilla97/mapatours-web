"use client";

import { useState, useCallback, useEffect } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import { getStateName } from "./stateNames";
import { withBasePath } from "@/lib/basePath";

const MAP_URL = withBasePath("/mexico-states.geojson");

const DEFAULT_FILL = "#e5e7eb";
const HOVER_FILL = "#0d9488";
const PRESSED_FILL = "#0f766e";

export default function MexicoMap() {
  const [tooltip, setTooltip] = useState({ show: false, name: "", x: 0, y: 0 });
  const [hoveredState, setHoveredState] = useState(null);
  const [geographyData, setGeographyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch(MAP_URL)
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setGeographyData(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || "No se pudo cargar el mapa");
          setGeographyData(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleMouseEnter = useCallback((evt, geo) => {
    const name = getStateName(geo?.properties ?? geo);
    setHoveredState(geo);
    setTooltip({
      show: true,
      name,
      x: evt.clientX,
      y: evt.clientY,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredState(null);
    setTooltip((prev) => ({ ...prev, show: false }));
  }, []);

  const handleMouseMove = useCallback((evt) => {
    if (tooltip.show) {
      setTooltip((prev) => ({ ...prev, x: evt.clientX, y: evt.clientY }));
    }
  }, [tooltip.show]);

  if (loading) {
    return (
      <div className="relative w-full max-w-4xl mx-auto">
        <div className="w-full overflow-hidden aspect-[4/3] flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400">Cargando mapa…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative w-full max-w-4xl mx-auto">
        <div className="w-full overflow-hidden aspect-[4/3] flex items-center justify-center p-6">
          <p className="text-red-600 dark:text-red-400 text-center">
            No se pudo cargar el mapa. {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div
        className="w-full overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            center: [-102, 23],
            scale: 1100,
          }}
          width={800}
          height={600}
          className="w-full h-auto"
          style={{ width: "100%", height: "auto" }}
        >
          <ZoomableGroup center={[-102, 23]} disablePanning>
            <Geographies geography={geographyData}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={(evt) => handleMouseEnter(evt, geo)}
                    onMouseLeave={handleMouseLeave}
                    onFocus={(evt) => handleMouseEnter(evt, geo)}
                    onBlur={handleMouseLeave}
                    style={{
                      default: {
                        fill: DEFAULT_FILL,
                        outline: "none",
                        stroke: "#94a3b8",
                        strokeWidth: 0.5,
                      },
                      hover: {
                        fill: HOVER_FILL,
                        outline: "none",
                        stroke: "#0d9488",
                        strokeWidth: 1,
                        cursor: "pointer",
                      },
                      pressed: {
                        fill: PRESSED_FILL,
                        outline: "none",
                        stroke: "#0f766e",
                        strokeWidth: 1,
                      },
                    }}
                    className="focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
                  />
                ))
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {tooltip.show && (
        <div
          className="fixed z-50 px-3 py-2 text-sm font-medium text-white bg-gray-800 dark:bg-gray-700 rounded-lg shadow-lg pointer-events-none"
          style={{
            left: tooltip.x + 12,
            top: tooltip.y + 12,
          }}
          role="tooltip"
        >
          <p className="font-semibold">{tooltip.name}</p>
          <p className="text-xs text-gray-300 mt-0.5">
            Haz clic para más detalles
          </p>
        </div>
      )}
    </div>
  );
}
