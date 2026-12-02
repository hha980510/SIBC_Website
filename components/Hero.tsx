"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ChevronDown, CalendarDays } from "lucide-react";
import { YoutubeIcon, InstagramIcon } from "./icons/Social";
import { siteConfig } from "@/lib/site-config";
import { useIsCoarsePointer } from "@/hooks/useIsCoarsePointer";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const markY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const markScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const markRotate = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  // Scroll-linked parallax is the main source of jank on phones (every
  // scroll frame recomputes and repaints it, on top of blurred floating
  // blobs). Skip it on touch/small-screen devices and just show the
  // hero in its resting position.
  const isCoarse = useIsCoarsePointer();
  const bgStyle = isCoarse ? undefined : { y: bgY };
  const markStyle = isCoarse
    ? undefined
    : { y: markY, scale: markScale, rotate: markRotate };
  const textStyle = isCoarse ? undefined : { y: textY, opacity: textOpacity };

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden hero-gradient"
    >
      {/* organic floating light blobs */}
      <motion.div
        style={bgStyle}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-ocean-100/40 blur-3xl sm:animate-float-slow" />
        <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full bg-white/20 blur-3xl sm:animate-float" />
        <div className="absolute bottom-0 left-1/4 w-[360px] h-[360px] rounded-full bg-gold-400/20 blur-3xl sm:animate-float-slow" />
      </motion.div>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-accent eyebrow uppercase text-ocean-50/90 text-[11px] sm:text-xs mb-6"
        >
          {siteConfig.orgName}
        </motion.p>

        <motion.a
          href="#seminar"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#seminar")?.scrollIntoView({ behavior: "smooth" });
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm ring-1 ring-white/30 text-white text-xs sm:text-sm font-medium px-4 py-2 transition-all duration-300"
        >
          <CalendarDays className="w-4 h-4 text-gold-400 shrink-0" />
          <span>
            Upcoming: {siteConfig.seminar.title} &middot; {siteConfig.seminar.dateLabel}
          </span>
          <span className="text-gold-400 font-semibold">Learn More &rarr;</span>
        </motion.a>

        <motion.div
          style={markStyle}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative w-32 h-32 sm:w-40 sm:h-40 mb-8 sm:animate-float"
        >
          <div className="absolute inset-0 rounded-full bg-white/25 blur-2xl scale-90" />
          <Image
            src="/images/logo-mark.png"
            alt="Life Word Mission logo"
            fill
            sizes="160px"
            className="object-contain drop-shadow-[0_20px_40px_rgba(8,21,43,0.55)]"
            priority
          />
        </motion.div>

        <motion.div style={textStyle}>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-white text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-balance drop-shadow-[0_4px_30px_rgba(8,21,43,0.35)]"
          >
            {siteConfig.churchName}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-white/90 text-lg sm:text-xl font-light"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#seminar"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#seminar")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold px-7 py-3.5 text-sm tracking-wide shadow-[0_14px_40px_-10px_rgba(201,162,39,0.8)] transition-all duration-300 hover:-translate-y-0.5"
            >
              Bible Study
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full border border-white/50 text-white font-medium px-7 py-3.5 text-sm tracking-wide hover:bg-white/10 transition-all duration-300"
            >
              About Us
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex items-center justify-center gap-4"
          >
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-10 h-10 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white/10 transition-all duration-300"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-white/10 transition-all duration-300"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/80"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
