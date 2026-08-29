import Link from "next/link";
import { EarthSatellite } from "@/components/EarthSatellite";
import { SatelliteBackdrop } from "@/components/SatelliteBackdrop";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-void text-ink">
      <SatelliteBackdrop />

      <section
        id="about"
        className="relative z-20 grid min-h-[82dvh] items-center gap-12 border-t border-line px-6 py-20 sm:px-10 md:grid-cols-2 md:gap-20"
      >
        <div>
          <p className="font-mono text-micro uppercase tracking-[0.2em] text-signal">
            01 / About SatQuery
          </p>
          <h2 className="mt-5 max-w-xl font-display text-display-sm font-semibold uppercase leading-[0.98] tracking-tight text-ink sm:text-display-lg">
            Ask the planet what changed.
          </h2>
        </div>
        <div className="max-w-md border-l border-line pl-5 sm:pl-7">
          <p className="text-body text-ink-dim">
            SatQuery turns satellite imagery into a place you can investigate in plain language. Find change,
            inspect evidence, and keep every conclusion connected to the map that produced it.
          </p>
          <p className="mt-7 font-mono text-caption uppercase tracking-[0.16em] text-signal">
            Less searching. More seeing.
          </p>
        </div>
      </section>

      <section
        id="fun-facts"
        className="relative z-20 min-h-[74dvh] border-t border-line px-6 py-20 sm:px-10"
      >
        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-micro uppercase tracking-[0.2em] text-signal">
              02 / Signal Notes
            </p>
            <h2 className="mt-5 font-display text-display-sm font-semibold uppercase leading-[0.98] tracking-tight text-ink sm:text-display-lg">
              Fun facts,
              <br />
              measured from orbit.
            </h2>
          </div>
          <p className="max-w-sm text-body text-ink-dim">
            A few reasons the view from above is exceptionally useful.
          </p>
        </div>

        <div className="mt-14 grid border-t border-line md:grid-cols-3">
          <article className="border-b border-line py-7 md:border-b-0 md:border-r md:pr-8">
            <p className="font-mono text-micro tracking-[0.16em] text-signal">01</p>
            <h3 className="mt-6 font-display text-section font-semibold text-ink">One image is rarely enough.</h3>
            <p className="mt-4 max-w-xs text-small text-ink-dim">
              Change becomes visible when scenes from different dates are compared in the same place.
            </p>
          </article>
          <article className="border-b border-line py-7 md:border-b-0 md:border-r md:px-8">
            <p className="font-mono text-micro tracking-[0.16em] text-signal">02</p>
            <h3 className="mt-6 font-display text-section font-semibold text-ink">Plants reflect a hidden signal.</h3>
            <p className="mt-4 max-w-xs text-small text-ink-dim">
              Vegetation indices translate reflected light into a readable measure of plant health.
            </p>
          </article>
          <article className="py-7 md:pl-8">
            <p className="font-mono text-micro tracking-[0.16em] text-signal">03</p>
            <h3 className="mt-6 font-display text-section font-semibold text-ink">Perspective is evidence.</h3>
            <p className="mt-4 max-w-xs text-small text-ink-dim">
              Wide-area observations help reveal patterns that are hard to notice from the ground.
            </p>
          </article>
        </div>
      </section>

      {/* Corner telemetry */}
      <footer className="relative z-20 flex min-h-[48dvh] items-end justify-between border-t border-line bg-void/80 px-6 pb-6 backdrop-blur-sm sm:px-10">
        <div>
          <p className="font-mono text-micro uppercase tracking-[0.2em] text-signal">Signal received</p>
          <p className="mt-3 font-display text-section font-semibold text-ink">Ready to look closer?</p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-signal/70">
frontend/components/ScrollSatellite.tsx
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
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "58vh"]);
  const scale = useTransform(scrollYProgress, [0, 0.82, 1], [0.72, 0.58, 0.34]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const opacity = useTransform(scrollYProgress, [0, 0.08, 1], [0.92, 1, 0.84]);
  );
  const scale = useTransform(scrollYProgress, [0, 0.8, 1], [0.62, 0.52, 0.3]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 18]);
  const opacity = useTransform(scrollYProgress, [0, 0.08, 1], [0.9, 1, 0.84]);

      aria-hidden="true"
      className="pointer-events-none fixed right-[-8rem] top-20 z-10 hidden origin-center md:block lg:right-[-3rem]"
      style={{ y, scale, rotate, opacity }}
      className="pointer-events-none fixed left-1/2 top-20 z-10 hidden origin-center md:block"
      style={{ x, y, scale, rotate, opacity }}
    >  return (
    <main className="relative min-h-[230dvh] overflow-hidden bg-void text-ink">
    <main className="relative overflow-hidden bg-void text-ink">
      <SatelliteBackdrop />

      <section
        id="about"
        className="relative z-20 grid min-h-[82dvh] items-center gap-12 border-t border-line px-6 py-20 sm:px-10 md:grid-cols-2 md:gap-20"
      >
        <div>
          <p className="font-mono text-micro uppercase tracking-[0.2em] text-signal">
            01 / About SatQuery
          </p>
          <h2 className="mt-5 max-w-xl font-display text-display-sm font-semibold uppercase leading-[0.98] tracking-tight text-ink sm:text-display-lg">
            Ask the planet what changed.
          </h2>
        </div>
        <div className="max-w-md border-l border-line pl-5 sm:pl-7">
          <p className="text-body text-ink-dim">
            SatQuery turns satellite imagery into a place you can investigate in plain language. Find change,
            inspect evidence, and keep every conclusion connected to the map that produced it.
          </p>
          <p className="mt-7 font-mono text-caption uppercase tracking-[0.16em] text-signal">
            Less searching. More seeing.
          </p>
        </div>
      </section>

      <section
        id="fun-facts"
        className="relative z-20 min-h-[74dvh] border-t border-line px-6 py-20 sm:px-10"
      >
        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-micro uppercase tracking-[0.2em] text-signal">
              02 / Signal Notes
            </p>
            <h2 className="mt-5 font-display text-display-sm font-semibold uppercase leading-[0.98] tracking-tight text-ink sm:text-display-lg">
              Fun facts,
              <br />
              measured from orbit.
            </h2>
          </div>
          <p className="max-w-sm text-body text-ink-dim">
            A few reasons the view from above is exceptionally useful.
          </p>
        </div>

        <div className="mt-14 grid border-t border-line md:grid-cols-3">
          <article className="border-b border-line py-7 md:border-b-0 md:border-r md:pr-8">
            <p className="font-mono text-micro tracking-[0.16em] text-signal">01</p>
            <h3 className="mt-6 font-display text-section font-semibold text-ink">One image is rarely enough.</h3>
            <p className="mt-4 max-w-xs text-small text-ink-dim">
              Change becomes visible when scenes from different dates are compared in the same place.
            </p>
          </article>
          <article className="border-b border-line py-7 md:border-b-0 md:border-r md:px-8">
            <p className="font-mono text-micro tracking-[0.16em] text-signal">02</p>
            <h3 className="mt-6 font-display text-section font-semibold text-ink">Plants reflect a hidden signal.</h3>
            <p className="mt-4 max-w-xs text-small text-ink-dim">
              Vegetation indices translate reflected light into a readable measure of plant health.
            </p>
          </article>
          <article className="py-7 md:pl-8">
            <p className="font-mono text-micro tracking-[0.16em] text-signal">03</p>
            <h3 className="mt-6 font-display text-section font-semibold text-ink">Perspective is evidence.</h3>
            <p className="mt-4 max-w-xs text-small text-ink-dim">
              Wide-area observations help reveal patterns that are hard to notice from the ground.
            </p>
          </article>
        </div>
      </section>

      {/* Corner telemetry */}
      <footer className="relative z-20 mt-[58dvh] flex min-h-[38dvh] items-end justify-between border-t border-line bg-void/80 px-6 pb-6 backdrop-blur-sm sm:px-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-signal/70">
          Scanning - Grid 478
        </span>
      <footer className="relative z-20 flex min-h-[48dvh] items-end justify-between border-t border-line bg-void/80 px-6 pb-6 backdrop-blur-sm sm:px-10">
        <div>
          <p className="font-mono text-micro uppercase tracking-[0.2em] text-signal">Signal received</p>
          <p className="mt-3 font-display text-section font-semibold text-ink">Ready to look closer?</p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-signal/70">
