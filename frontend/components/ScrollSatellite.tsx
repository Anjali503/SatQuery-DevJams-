"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { EarthSatellite } from "@/components/EarthSatellite";

export function ScrollSatellite() {
  const { scrollYProgress } = useScroll();
  const x = useTransform(
    scrollYProgress,
    [0, 0.24, 0.52, 0.76, 1],
    ["-46vw", "12vw", "-30vw", "18vw", "0vw"],
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.24, 0.52, 0.76, 1],
    ["-5vh", "7vh", "22vh", "36vh", "31vh"],
  );
  const scale = useTransform(scrollYProgress, [0, 0.8, 1], [0.62, 0.52, 0.3]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 18]);
  const opacity = useTransform(scrollYProgress, [0, 0.08, 1], [0.9, 1, 0.84]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-1/2 top-20 z-10 hidden origin-center md:block"
      style={{ x, y, scale, rotate, opacity }}
    >
      <EarthSatellite />
    </motion.div>
  );
}
