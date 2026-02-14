import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticleBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setReady(true);
    });
  }, []);

  if (!ready) return null;

  return (
    <Particles
      id="tsparticles"
      className="!fixed inset-0 z-0"
      options={{
        fullScreen: { enable: false },
        fpsLimit: 60,
        particles: {
          number: {
            value: 70,
            density: { enable: true, width: 1920, height: 1080 },
          },
          color: { value: "#00f0ff" },
          shape: { type: "circle" },
          opacity: {
            value: { min: 0.15, max: 0.5 },
          },
          size: {
            value: { min: 1, max: 3 },
          },
          move: {
            enable: true,
            speed: 0.6,
            direction: "none",
            random: true,
            straight: false,
            outModes: { default: "bounce" },
          },
          links: {
            enable: true,
            distance: 150,
            color: "#00f0ff",
            opacity: 0.12,
            width: 0.8,
          },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: "grab" },
          },
          modes: {
            grab: {
              distance: 200,
              links: { opacity: 0.25, color: "#00f0ff" },
            },
          },
        },
        detectRetina: true,
      }}
    />
  );
}
