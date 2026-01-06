"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    Waypoint: any;
  }
}

export default function Progress() {
  const pathname = usePathname();
  const isDestroyedRef = useRef(false);

  useEffect(() => {
    isDestroyedRef.current = false;

    const loadPlugins = async () => {
      require("plugins/waypoints");
      const ProgressBar = await import("plugins/progressbar");

      const pline = document.querySelectorAll(".progressbar.line");
      const pcircle = document.querySelectorAll(".progressbar.semi-circle");

      const destroyCallbacks: (() => void)[] = [];

      pline.forEach((e) => {
        const line = new ProgressBar.Line(e, {
          strokeWidth: 6,
          trailWidth: 6,
          duration: 3000,
          easing: "easeInOut",
          text: {
            style: {
              color: "inherit",
              position: "absolute",
              right: "0",
              top: "-30px",
              padding: 0,
              margin: 0,
              transform: null
            },
            autoStyleContainer: false
          },
          step: (_: any, line: any) => {
            if (!isDestroyedRef.current && line && line.setText) {
              line.setText(Math.round(line.value() * 100) + " %");
            }
          }
        });

        const value = Number(e.getAttribute("data-value")) / 100;
        const waypoint = new window.Waypoint({
          element: e,
          offset: "bottom-in-view",
          handler: () => {
            if (!isDestroyedRef.current && line && line.animate && line._progressPath !== null) {
              try {
                line.animate(value);
              } catch (error) {

                console.warn("Progress bar animation error:", error);
              }
            }
          }
        });

        destroyCallbacks.push(() => {
          try {
            if (line && line.destroy) line.destroy();
          } catch (error) {
            console.warn("Progress line destroy error:", error);
          }
          try {
            if (waypoint && waypoint.destroy) waypoint.destroy();
          } catch (error) {
            console.warn("Waypoint destroy error:", error);
          }
        });
      });

      pcircle.forEach((e) => {
        const circle = new ProgressBar.SemiCircle(e, {
          strokeWidth: 6,
          trailWidth: 6,
          duration: 2000,
          easing: "easeInOut",
          step: (_: any, circle: any) => {
            if (!isDestroyedRef.current && circle && circle.setText) {
              circle.setText(Math.round(circle.value() * 100));
            }
          }
        });

        const value = Number(e.getAttribute("data-value")) / 100;
        const waypoint = new window.Waypoint({
          element: e,
          offset: "bottom-in-view",
          handler: () => {
            if (!isDestroyedRef.current && circle && circle.animate && circle._progressPath !== null) {
              try {
                circle.animate(value);
              } catch (error) {

                console.warn("Progress bar animation error:", error);
              }
            }
          }
        });

        destroyCallbacks.push(() => {
          try {
            if (circle && circle.destroy) circle.destroy();
          } catch (error) {
            console.warn("Progress circle destroy error:", error);
          }
          try {
            if (waypoint && waypoint.destroy) waypoint.destroy();
          } catch (error) {
            console.warn("Waypoint destroy error:", error);
          }
        });
      });

      return () => {
        isDestroyedRef.current = true;
        destroyCallbacks.forEach((callback) => {
          try {
            callback();
          } catch (error) {
            console.warn("Cleanup callback error:", error);
          }
        });
      };
    };

    let cleanup: (() => void) | undefined;

    loadPlugins().then((cleanupFn) => {
      cleanup = cleanupFn;
    });

    return () => {
      isDestroyedRef.current = true;
      if (cleanup) {
        try {
          cleanup();
        } catch (error) {
          console.warn("Cleanup error:", error);
        }
      }
    };
  }, [pathname]);

  return null;
}
