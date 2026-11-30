import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Code2,
  Sparkles,
  CheckCircle2,
  MousePointer2,
  Layers3,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

import Iconwhatsapp from "../common/Iconwhatsapp";
import herosectionlogo from "../../assets/herosectionlogo.svg";

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.13,
      },
    },
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const imageAnimation = {
    hidden: {
      opacity: 0,
      scale: 0.85,
      x: 30,
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const floatingAnimation = shouldReduceMotion
    ? {}
    : {
        y: [0, -10, 0],
        transition: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };

  const floatingReverse = shouldReduceMotion
    ? {}
    : {
        y: [0, 10, 0],
        transition: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };

  const highlights = [
    "Responsive Design",
    "Modern Development",
    "User Focused",
  ];

  return (
   <section className="relative h-auto min-h-0 bg-[#22233b] text-white flex items-center overflow-hidden py-0 md:py-5 lg:py-5">      {/* BACKGROUND GLOW */}

      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.12, 0.22, 0.12],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-orange-500/20 blur-[140px] pointer-events-none"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.08, 0.16, 0.08],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-indigo-500/20 blur-[140px] pointer-events-none"
      />

      {/* BACKGROUND GRID */}

      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      {/* MAIN CONTAINER */}

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 lg:px-12 xl:px-16 pt-28 pb-16 lg:pt-24 lg:pb-12">

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-12 lg:gap-8 xl:gap-12">

          {/* LEFT CONTENT */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left w-full"
          >

            {/* BADGE */}

            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-orange-400/20 bg-orange-400/5 mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
              </span>

              <span className="text-orange-300 text-[11px] md:text-xs uppercase tracking-[2px] font-semibold">
                Freelance Web Developer
              </span>
            </motion.div>

            {/* HEADING */}

            {/* HEADING */}

{/* HEADING */}

<motion.h1
  variants={fadeUp}
  className="text-4xl sm:text-5xl md:text-6xl lg:text-[54px] xl:text-[64px] font-bold leading-[1.12] tracking-tight"
>
  Hi, I'm{" "}

  <span className="inline-flex overflow-hidden align-baseline">
    {"Tabish Raza.".split("").map((letter, index) => (
      <motion.span
        key={index}
        initial={{
          y: "110%",
          opacity: 0,
          rotateX: -60,
        }}
        animate={{
          y: 0,
          opacity: 1,
          rotateX: 0,
        }}
        transition={{
          duration: 0.65,
          delay: 0.45 + index * 0.07,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-orange-600 via-orange-400 to-orange-300"
        style={{
          transformOrigin: "bottom",
          textShadow: "0 0 35px rgba(249,115,22,0.12)",
        }}
      >
        {letter === " " ? "\u00A0" : letter}
      </motion.span>
    ))}
  </span>

  <br />

  I Build

  <br />

  <span className="text-white/60">
    Digital Experiences.
  </span>
</motion.h1>

{/* DESCRIPTION */}

<motion.p
  variants={fadeUp}
  className="mt-6 max-w-[520px] mx-auto lg:mx-0 text-gray-300/80 text-base lg:text-[16px] xl:text-lg leading-7"
>
  I design and develop modern, fast and responsive websites
  that help businesses build a strong online presence.
  Turning creative ideas into meaningful digital experiences.
</motion.p>

{/* BUTTONS */}

<motion.div
  variants={fadeUp}
  className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
>
  <Link
    to="/projects"
    className="group relative overflow-hidden inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-orange-500/20 hover:-translate-y-1"
  >
    <span className="relative z-10">
      Explore My Work
    </span>

    <ArrowUpRight
      size={19}
      className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
    />

    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700" />
  </Link>

  <a
    href="#contact"
    className="group inline-flex items-center justify-center gap-3 border border-white/20 hover:border-orange-400 hover:bg-orange-400/10 px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1"
  >
    Let's Talk

    <ArrowUpRight
      size={19}
      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
    />
  </a>
</motion.div>
            {/* HIGHLIGHTS */}

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-x-5 gap-y-3 justify-center lg:justify-start"
            >
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs md:text-sm text-gray-300"
                >
                  <CheckCircle2
                    size={16}
                    className="text-orange-400"
                  />

                  {item}
                </div>
              ))}
            </motion.div>

            {/* BOTTOM LABEL */}

            <motion.div
              variants={fadeUp}
              className="hidden lg:flex items-center gap-3 mt-8 text-white/30"
            >
              <div className="w-10 h-px bg-orange-400/50" />

              <span className="text-[10px] uppercase tracking-[3px]">
                Turning Ideas Into Reality
              </span>
            </motion.div>

          </motion.div>

          {/* RIGHT IMAGE */}

          <motion.div
            initial="hidden"
            animate="visible"
            variants={imageAnimation}
            className="relative flex justify-center items-center w-full"
          >

            {/* MAIN GLOW */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 1.15, 1],
                      opacity: [0.15, 0.28, 0.15],
                    }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute w-72 h-72 sm:w-[400px] sm:h-[400px] lg:w-[390px] lg:h-[390px] xl:w-[450px] xl:h-[450px] bg-orange-500/20 rounded-full blur-[90px]"
            />

            {/* OUTER CIRCLE */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      rotate: 360,
                    }
              }
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] lg:w-[400px] lg:h-[400px] xl:w-[460px] xl:h-[460px] border border-dashed border-white/10 rounded-full"
            />

            {/* INNER CIRCLE */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      rotate: -360,
                    }
              }
              transition={{
                duration: 50,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] lg:w-[340px] lg:h-[340px] xl:w-[400px] xl:h-[400px] border border-orange-400/20 rounded-full"
            />

            {/* HERO IMAGE */}

            <motion.div
              animate={floatingAnimation}
              className="relative z-10 w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[390px] xl:max-w-[440px]"
            >
              <img
                src={herosectionlogo}
                alt="Tabish Raza - Freelance Web Developer"
                className="relative z-10 w-full object-contain drop-shadow-2xl"
              />

              {/* TOP FLOATING CARD */}

              <motion.div
                animate={floatingReverse}
                whileHover={{ scale: 1.05 }}
                className="absolute top-[12%] -left-3 sm:-left-7 z-20 flex items-center gap-3 bg-[#30314d]/95 border border-white/10 backdrop-blur-xl px-3 py-3 rounded-xl shadow-2xl"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-500/15 flex items-center justify-center">
                  <Code2
                    size={20}
                    className="text-orange-400"
                  />
                </div>

                <div>
                  <p className="text-[11px] text-gray-400">
                    Building
                  </p>

                  <p className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                    Digital Solutions
                  </p>
                </div>
              </motion.div>

              {/* BOTTOM FLOATING CARD */}

              <motion.div
                animate={floatingAnimation}
                whileHover={{ scale: 1.05 }}
                className="absolute bottom-[13%] -right-3 sm:-right-7 z-20 flex items-center gap-3 bg-[#30314d]/95 border border-white/10 backdrop-blur-xl px-3 py-3 rounded-xl shadow-2xl"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-500/15 flex items-center justify-center">
                  <Sparkles
                    size={20}
                    className="text-orange-400"
                  />
                </div>

                <div>
                  <p className="text-[11px] text-gray-400">
                    Focused On
                  </p>

                  <p className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                    Quality & Creativity
                  </p>
                </div>
              </motion.div>

              {/* TOP RIGHT ICON */}

              <motion.div
                animate={floatingReverse}
                className="absolute top-[5%] right-[8%] z-20 w-11 h-11 rounded-xl bg-[#30314d] border border-white/10 flex items-center justify-center shadow-xl"
              >
                <Layers3
                  size={21}
                  className="text-orange-400"
                />
              </motion.div>

              {/* BOTTOM LEFT ICON */}

              <motion.div
                animate={floatingAnimation}
                className="absolute bottom-[8%] left-[8%] z-20 w-11 h-11 rounded-xl bg-[#30314d] border border-white/10 flex items-center justify-center shadow-xl"
              >
                <MousePointer2
                  size={21}
                  className="text-orange-400"
                />
              </motion.div>
            </motion.div>

            {/* WHATSAPP */}

            <Iconwhatsapp />

          </motion.div>

        </div>

        {/* SCROLL INDICATOR */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="hidden lg:flex absolute bottom-3 left-1/2 -translate-x-1/2 flex-col items-center gap-1"
        >
          <span className="text-[9px] uppercase tracking-[3px] text-white/30">
            Scroll to Explore
          </span>

          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, 6, 0],
                  }
            }
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-5 h-7 rounded-full border border-white/30 flex justify-center pt-1"
          >
            <div className="w-1 h-2 rounded-full bg-orange-400" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;