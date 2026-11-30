import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaCode,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

import { Sparkles, ArrowUpRight } from "lucide-react";

/* ================= TECHNOLOGIES ================= */

const technologies = [
  {
    id: "react",
    title: "React.js",
    icon: FaReact,
    color: "#61DAFB",
    colIndex: 0,
  },
  {
    id: "next",
    title: "Next.js",
    icon: SiNextdotjs,
    color: "#ffffff",
    colIndex: 0,
  },
  {
    id: "node",
    title: "Node.js",
    icon: FaNodeJs,
    color: "#68A063",
    colIndex: 0,
  },

  {
    id: "mongodb",
    title: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    colIndex: 1,
  },
  {
    id: "express",
    title: "Express.js",
    icon: SiExpress,
    color: "#ffffff",
    colIndex: 1,
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#38BDF8",
    colIndex: 1,
  },

  {
    id: "javascript",
    title: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    colIndex: 2,
  },
  {
    id: "typescript",
    title: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    colIndex: 2,
  },
  {
    id: "git",
    title: "Git",
    icon: FaGitAlt,
    color: "#F05032",
    colIndex: 2,
  },

  {
    id: "github",
    title: "GitHub",
    icon: FaGithub,
    color: "#ffffff",
    colIndex: 3,
  },
  {
    id: "docker",
    title: "Docker",
    icon: FaDocker,
    color: "#2496ED",
    colIndex: 3,
  },
  {
    id: "vercel",
    title: "Vercel",
    icon: SiVercel,
    color: "#ffffff",
    colIndex: 3,
  },
];

/* ================= COMPONENT ================= */

const Technologies = () => {
  const [hoveredTech, setHoveredTech] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const columns = [0, 1, 2, 3].map((colIndex) =>
    technologies.filter((tech) => tech.colIndex === colIndex)
  );

  /* ================= CONNECTOR PATHS ================= */

  const connectorPaths = [
    {
      id: 0,
      d: "M 62 10 L 62 350 C 62 420, 135 455, 250 480",
    },
    {
      id: 1,
      d: "M 187 10 L 187 380 C 187 425, 215 455, 250 480",
    },
    {
      id: 2,
      d: "M 313 10 L 313 380 C 313 425, 285 455, 250 480",
    },
    {
      id: 3,
      d: "M 438 10 L 438 350 C 438 420, 365 455, 250 480",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#22233b] px-5 py-20 sm:px-6 md:px-10 md:py-24 lg:py-28">

      {/* ================= BACKGROUND DECORATIONS ================= */}

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#EF6D58]/[0.08] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* ================= HEADING ================= */}

        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/25 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#EF6D58]">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            Technologies We Use
          </div>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Our Tech
            <span className="text-[#EF6D58]"> Stack</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base md:leading-8">
            We combine modern technologies and powerful tools to create
            fast, secure, scalable and high-performance websites
            and web applications.
          </p>

        </div>

        {/* ================= ANIMATION AREA ================= */}

        <div className="relative mx-auto w-full max-w-[760px]">

          {/* ================= CONNECTING SVG BEAMS ================= */}

          <div className="pointer-events-none absolute inset-0 z-0">

            <svg
              viewBox="0 0 500 600"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              fill="none"
            >

              <defs>
                <linearGradient
                  id="techBeamGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor="#EF6D58"
                    stopOpacity="0.8"
                  />

                  <stop
                    offset="100%"
                    stopColor="#818CF8"
                    stopOpacity="0.95"
                  />
                </linearGradient>

                <filter id="techGlow">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* FOUR INDEPENDENT CONNECTOR LINES */}

              {connectorPaths.map((path) => {

                const isActive =
                  hoveredTech &&
                  technologies.find((tech) => tech.id === hoveredTech)
                    ?.colIndex === path.id;

                return (
                  <g key={path.id}>

                    {/* Base Path */}

                    <path
                      d={path.d}
                      stroke={isActive ? "#EF6D58" : "#41435F"}
                      strokeWidth={isActive ? "2.5" : "1.5"}
                      opacity={isActive ? "0.9" : "0.65"}
                      fill="none"
                      strokeLinecap="round"
                      className="transition-all duration-300"
                    />

                    {/* Animated Beam */}

                    {!shouldReduceMotion && (
                      <motion.path
                        d={path.d}
                        stroke="url(#techBeamGradient)"
                        strokeWidth={isActive ? "3" : "1.8"}
                        strokeLinecap="round"
                        strokeDasharray="7 15"
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: -110 }}
                        transition={{
                          repeat: Infinity,
                          duration: isActive ? 1.5 : 3,
                          ease: "linear",
                        }}
                        fill="none"
                      />
                    )}

                    {/* Moving Particle */}

                    {!shouldReduceMotion && (
                      <motion.circle
                        r={isActive ? 4 : 2.8}
                        fill="#EF6D58"
                        filter="url(#techGlow)"
                        initial={{ offsetDistance: "0%" }}
                        animate={{ offsetDistance: "100%" }}
                        transition={{
                          repeat: Infinity,
                          duration: 3 + path.id * 0.5,
                          ease: "linear",
                        }}
                        style={{
                          offsetPath: `path('${path.d}')`,
                        }}
                      />
                    )}

                  </g>
                );
              })}

              {/* CENTRAL CONNECTION POINT */}

              <circle
                cx="250"
                cy="480"
                r="12"
                fill="#EF6D58"
                opacity="0.12"
              />

              <circle
                cx="250"
                cy="480"
                r="5"
                fill="#EF6D58"
                filter="url(#techGlow)"
              />

              {/* CENTRAL VERTICAL LINE TO POWERED BY */}

              <path
                d="M 250 480 L 250 550"
                stroke="#EF6D58"
                strokeWidth="1.8"
                strokeDasharray="5 6"
                strokeLinecap="round"
                opacity="0.8"
              />

              {/* Central Animated Pulse */}

              {!shouldReduceMotion && (
                <motion.circle
                  cx="250"
                  cy="480"
                  r="7"
                  stroke="#EF6D58"
                  strokeWidth="1.5"
                  fill="none"
                  animate={{
                    scale: [1, 2.3],
                    opacity: [0.8, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              )}

            </svg>

          </div>

          {/* ================= TECHNOLOGY GRID ================= */}

          <div className="relative z-10 grid grid-cols-4 gap-x-2 gap-y-7 sm:gap-x-5 sm:gap-y-9 md:gap-x-8">

            {columns.map((column, colIndex) => (

              <div
                key={colIndex}
                className="flex flex-col items-center gap-7 sm:gap-9"
              >

                {column.map((tech, index) => {

                  const Icon = tech.icon;
                  const isHovered = hoveredTech === tech.id;

                  return (

                    <motion.div
                      key={tech.id}
                      onMouseEnter={() => setHoveredTech(tech.id)}
                      onMouseLeave={() => setHoveredTech(null)}
                      onFocus={() => setHoveredTech(tech.id)}
                      onBlur={() => setHoveredTech(null)}
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : { scale: 1.07, y: -5 }
                      }
                      whileTap={{ scale: 0.97 }}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 20,
                      }}
                      className="group flex w-full cursor-pointer flex-col items-center"
                      style={{
                        animationDelay: `${index * 100}ms`,
                      }}
                    >

                      {/* TECHNOLOGY CARD */}

                      <div
                        className={`
                          relative flex aspect-square w-full max-w-[76px]
                          items-center justify-center overflow-hidden
                          rounded-xl border p-3 shadow-lg
                          transition-all duration-300
                          sm:max-w-[88px] sm:rounded-2xl sm:p-4
                          md:max-w-[96px]
                          ${
                            isHovered
                              ? "border-[#EF6D58]/70 bg-[#30324d] shadow-[0_10px_30px_rgba(239,109,88,0.16)]"
                              : "border-[#41435F]/70 bg-[#292b46]/90 hover:border-[#EF6D58]/50"
                          }
                        `}
                      >

                        {/* CARD GLOW */}

                        <div
                          className={`
                            absolute inset-0 rounded-xl bg-[#EF6D58]/[0.08]
                            opacity-0 blur-xl transition-opacity duration-300
                            sm:rounded-2xl
                            ${isHovered ? "opacity-100" : ""}
                          `}
                        />

                        {/* ICON */}

                        <Icon
                          className="relative z-10 text-[27px] transition-all duration-300 sm:text-3xl md:text-4xl"
                          style={{
                            color: tech.color,
                            filter: isHovered
                              ? "drop-shadow(0 0 10px currentColor)"
                              : "none",
                          }}
                        />

                        {/* SMALL CORNER ACCENT */}

                        <div
                          className={`
                            absolute bottom-0 left-1/2 h-[2px]
                            -translate-x-1/2 rounded-full bg-[#EF6D58]
                            transition-all duration-300
                            ${isHovered ? "w-1/2" : "w-0"}
                          `}
                        />

                      </div>

                      {/* TECHNOLOGY NAME */}

                      <div className="mt-2.5 flex min-h-[30px] items-center justify-center gap-1 text-center sm:mt-3">

                        <span
                          className={`
                            text-[9px] font-semibold leading-tight
                            transition-colors duration-300
                            sm:text-xs md:text-sm
                            ${
                              isHovered
                                ? "text-[#EF6D58]"
                                : "text-gray-300"
                            }
                          `}
                        >
                          {tech.title}
                        </span>

                        <ArrowUpRight
                          className={`
                            hidden h-3 w-3 transition-all duration-300
                            sm:block
                            ${
                              isHovered
                                ? "translate-x-0 opacity-100 text-[#EF6D58]"
                                : "-translate-x-1 opacity-0"
                            }
                          `}
                        />

                      </div>

                    </motion.div>

                  );
                })}

              </div>

            ))}

          </div>

          {/* ================= BOTTOM DEVELOPMENT BADGE ================= */}

          <div className="relative z-10 mx-auto mt-14 flex max-w-sm flex-col items-center pt-5 sm:mt-16">

            {/* CONNECTION POINT */}

            <div className="mb-3 h-2.5 w-2.5 rounded-full border-2 border-[#EF6D58] bg-[#22233b] shadow-[0_0_15px_rgba(239,109,88,0.7)]" />

            {/* BADGE */}

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 1, y: 0 }
              }
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group flex w-full items-center justify-center gap-3 rounded-2xl border border-[#41435F] bg-[#292b46]/95 px-5 py-4 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-[#EF6D58]/60 hover:shadow-[0_10px_35px_rgba(239,109,88,0.12)] sm:px-7"
            >

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EF6D58]/10 text-[#EF6D58] transition-transform duration-300 group-hover:rotate-6">
                <FaCode className="text-lg" />
              </div>

              <div className="text-left">

                <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#EF6D58]">
                  Powered By
                </p>

                <h3 className="mt-1 text-sm font-bold text-white sm:text-base">
                  Full-Stack Development
                </h3>

              </div>

              <ArrowUpRight className="ml-auto h-4 w-4 text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EF6D58]" />

            </motion.div>

          </div>

        </div>

        {/* ================= BOTTOM DESCRIPTION ================= */}

        <div className="mx-auto mt-16 max-w-xl text-center sm:mt-20">

          <p className="text-xs leading-6 text-gray-400 sm:text-sm sm:leading-7">
            The right tools make the difference. We choose technologies
            based on your project's needs to deliver reliable,
            maintainable and future-ready solutions.
          </p>

        </div>

      </div>

    </section>
  );
};

export default Technologies;