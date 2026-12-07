"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowIcon } from "./Icons";
import { Laptop, Tablet } from "./Devices";

const ease = [0.2, 0.8, 0.2, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const laptopY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const tabletY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -130]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden bg-black pb-20 pt-28 text-center text-yd-text md:pb-32 md:pt-36">
      {/* Halo de marque */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute left-1/2 top-[38%] h-[70vw] max-h-[900px] w-[120vw] max-w-[1500px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(139,61,255,0.35),rgba(58,123,255,0.18)_50%,transparent)] blur-2xl"
      />

      <div className="relative mx-auto max-w-[980px] px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="text-[15px] font-semibold tracking-[0.18em] text-yd-text-2 md:text-[17px]"
        >
          YOYO DISPLAY
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease }}
          className="mt-3 text-balance text-[44px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[64px] md:text-[80px]"
        >
          Votre bureau, <span className="text-gradient">en plus grand.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.16, ease }}
          className="mx-auto mt-5 max-w-[560px] text-pretty text-[19px] leading-[1.4] text-yd-text-2 md:text-[23px]"
        >
          Transformez votre tablette Android en second écran pour votre Mac ou votre PC Windows.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.24, ease }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7"
        >
          <a
            href="#telechargement"
            className="inline-flex min-h-11 items-center rounded-full bg-accent-strong px-6 text-[17px] font-medium text-white shadow-[0_8px_30px_-8px_rgba(58,104,224,0.8)] transition-[background-color,transform,box-shadow] duration-200 hover:bg-accent-hover hover:shadow-[0_10px_40px_-6px_rgba(58,104,224,0.9)] active:scale-[0.97]"
          >
            Télécharger
          </a>
          <a href="#fonctionnement" className="group inline-flex min-h-11 items-center gap-1 text-[17px] text-accent transition-colors hover:text-[#7ea4ff]">
            Voir comment ça marche
            <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>

      {/* Scène appareils */}
      <div className="relative mx-auto mt-16 max-w-[1180px] px-4 md:mt-20 md:px-8">
        <div className="relative mx-auto aspect-[1180/640] w-full">
          <motion.div style={{ y: laptopY }} className="absolute left-0 top-0 w-[72%]">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease }}
            >
              <Laptop src="/images/mac-real.png" alt="La vraie app YOYO DISPLAY pour Mac, avec le code d'appairage et les réglages d'affichage" preload sizes="(max-width: 768px) 72vw, 850px" />
            </motion.div>
          </motion.div>

          <motion.div style={{ y: tabletY }} className="absolute bottom-[4%] right-0 z-10 w-[44%]">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: "-45%", scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1.4, delay: 0.75, ease }}
            >
              <Tablet src="/images/tablet-screen.png" alt="Une tablette Android utilisée comme écran étendu d'un Mac, avec deux fenêtres d'app" preload sizes="(max-width: 768px) 45vw, 520px" />
            </motion.div>
          </motion.div>

          {/* Orbite du logo */}
          <svg viewBox="0 0 1180 640" className="pointer-events-none absolute inset-0 z-20 h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="orbit" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#B062FF" stopOpacity="0" />
                <stop offset="0.25" stopColor="#B062FF" />
                <stop offset="0.6" stopColor="#3A7BFF" />
                <stop offset="1" stopColor="#5ACEFB" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M40 520 C 260 640, 820 560, 1150 210"
              fill="none"
              stroke="url(#orbit)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 1.8, delay: 1.1, ease }}
              style={{ filter: "drop-shadow(0 0 8px rgba(91,140,255,0.8))" }}
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
