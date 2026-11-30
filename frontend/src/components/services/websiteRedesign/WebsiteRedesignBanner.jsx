import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPaintBrush,
  FaMobileAlt,
  FaRocket,
  FaSearch,
  FaCheckCircle,
  FaCode,
  FaLaptopCode,
  FaBolt,
  FaChartLine,
} from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";

const features = [
  { icon: <FaPaintBrush />, title: "Modern UI/UX" },
  { icon: <FaMobileAlt />, title: "Fully Responsive" },
  { icon: <FaSearch />, title: "SEO Optimized" },
  { icon: <FaRocket />, title: "Fast Performance" },
];

const WebsiteRedesignBanner = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const viewport = { once: true, amount: 0.2 };

  return (
    <section className="relative overflow-hidden bg-[#22233b] px-5 py-12 text-white sm:px-8 md:py-16 lg:py-20">

      <style>{`
        @keyframes redesignFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes redesignPulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.08); }
        }

        @keyframes redesignShine {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .redesign-float {
          animation: redesignFloat 4s ease-in-out infinite;
        }

        .redesign-pulse {
          animation: redesignPulse 3s ease-in-out infinite;
        }

        .redesign-shine {
          background-size: 200% 100%;
          animation: redesignShine 4s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .redesign-float,
          .redesign-pulse,
          .redesign-shine {
            animation: none;
          }
        }
      `}</style>

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#EF6D58]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#F3D1BF]/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Breadcrumb */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-10 mt-6 flex flex-wrap items-center gap-2 text-xs text-gray-400 sm:mt-0 sm:text-sm"
        >
          <Link to="/" className="transition hover:text-[#EF6D58]">
            Home
          </Link>

          <span>/</span>

          <Link to="/services" className="transition hover:text-[#EF6D58]">
            Services
          </Link>

          <span>/</span>

          <span className="font-medium text-[#EF6D58]">
            Website Redesign
          </span>
        </motion.div>

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >

            {/* Label */}
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#EF6D58]/30 bg-[#EF6D58]/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#EF6D58] shadow-[0_0_10px_#EF6D58]" />

              <span className="text-xs font-bold uppercase tracking-[2.5px] text-[#F3D1BF]">
                Website Redesign Solutions
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-center text-3xl font-extrabold leading-[1.2] sm:text-4xl md:text-5xl lg:text-left lg:text-[54px]">
              Transform Your
              <br />

              Old Website Into
              <span className="block bg-gradient-to-r from-[#EF6D58] to-[#F3D1BF] bg-clip-text text-transparent">
                A Modern Experience.
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-7 text-gray-300 sm:text-base md:leading-8 lg:mx-0 lg:text-left">
              Give your website a fresh new look with modern UI/UX,
              improved performance, mobile responsiveness and SEO
              optimization. Turn outdated designs into high-converting
              digital experiences.
            </p>

            {/* Features */}
            <div className="mx-auto mt-8 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2 lg:mx-0">

              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 15,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewport}
                  transition={{ delay: index * 0.1 }}
                  className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition duration-300 hover:border-[#EF6D58]/40 hover:bg-[#EF6D58]/10"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EF6D58]/15 text-[#EF6D58] transition duration-300 group-hover:bg-[#EF6D58] group-hover:text-white">
                    {feature.icon}
                  </div>

                  <span className="text-sm font-medium text-gray-200">
                    {feature.title}
                  </span>
                </motion.div>
              ))}

            </div>

            {/* Buttons */}
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#EF6D58] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#EF6D58]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#F3D1BF] hover:text-[#22233b] sm:text-base"
              >
                Get Free Audit

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-[#EF6D58] hover:bg-white/10 sm:text-base"
              >
                View Portfolio

                <FaLaptopCode className="text-[#EF6D58]" />
              </Link>

            </div>

            {/* Trust Note */}
            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-400 sm:text-sm lg:justify-start">
              <FaCheckCircle className="text-[#EF6D58]" />
              <span>Better Design. Better Performance. Better Results.</span>
            </div>

          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative mx-auto w-full max-w-[510px] lg:ml-auto"
          >

            {/* Glow */}
            <div className="redesign-pulse pointer-events-none absolute inset-10 rounded-full bg-[#EF6D58]/20 blur-[80px]" />

            {/* Floating Badge Top */}
            <motion.div
              animate={
                shouldReduceMotion ? {} : { y: [0, -10, 0] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 top-5 z-20 flex items-center gap-3 rounded-xl border border-white/10 bg-[#2D2F4B] px-4 py-3 shadow-xl sm:-right-5"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EF6D58]/15 text-[#EF6D58]">
                <FaPaintBrush />
              </div>

              <div>
                <p className="text-xs font-bold text-white">
                  Modern Design
                </p>
                <p className="text-[10px] text-gray-400">
                  Fresh UI Experience
                </p>
              </div>
            </motion.div>

            {/* Main Preview Card */}
            <div className="relative overflow-hidden rounded-[2rem] border border-[#505273] bg-[#2D2F4B] p-4 shadow-[0_25px_70px_rgba(0,0,0,0.4)] sm:p-6">

              {/* Browser Header */}
              <div className="mb-5 flex items-center justify-between rounded-xl bg-[#22233b] px-4 py-3">

                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF6D58]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F3D1BF]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>

                <div className="flex items-center gap-2 rounded-md bg-white/5 px-3 py-1.5">
                  <FaCode className="text-[10px] text-[#EF6D58]" />
                  <span className="text-[10px] text-gray-400">
                    website-preview.com
                  </span>
                </div>

                <FaSearch className="text-xs text-gray-500" />

              </div>

              {/* Before / After */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">

                {/* BEFORE */}
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#383A57]">

                  <div className="border-b border-white/10 px-3 py-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[2px] text-gray-400">
                        Before
                      </span>

                      <span className="rounded-full bg-red-400/10 px-2 py-1 text-[8px] font-bold text-red-300">
                        OLD
                      </span>
                    </div>
                  </div>

                  {/* Old Website Preview */}
                  <div className="min-h-[210px] p-3 sm:min-h-[235px] sm:p-4">

                    <div className="mb-4 flex items-center justify-between">
                      <div className="h-3 w-12 rounded-sm bg-gray-500" />
                      <div className="flex gap-1">
                        <div className="h-2 w-5 rounded-sm bg-gray-600" />
                        <div className="h-2 w-5 rounded-sm bg-gray-600" />
                      </div>
                    </div>

                    <div className="mb-3 h-2 w-4/5 rounded bg-gray-500" />
                    <div className="mb-5 h-2 w-3/5 rounded bg-gray-600" />

                    <div className="mb-4 flex h-20 items-center justify-center rounded-lg bg-[#4A4C69] sm:h-24">
                      <FaLaptopCode className="text-3xl text-gray-500 sm:text-4xl" />
                    </div>

                    <div className="mb-2 h-2 w-full rounded bg-gray-600" />
                    <div className="mb-4 h-2 w-4/5 rounded bg-gray-600" />

                    <div className="h-7 w-20 rounded bg-gray-500" />

                  </div>

                  <div className="border-t border-white/10 px-3 py-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[10px] text-gray-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                        Outdated Design
                      </div>

                      <div className="flex items-center gap-2 text-[10px] text-gray-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                        Poor Experience
                      </div>

                      <div className="flex items-center gap-2 text-[10px] text-gray-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                        Slow Performance
                      </div>
                    </div>
                  </div>

                </div>

                {/* AFTER */}
                <div className="overflow-hidden rounded-xl border border-[#EF6D58]/40 bg-[#EF6D58]/10 shadow-[0_0_25px_rgba(239,109,88,0.1)]">

                  <div className="border-b border-[#EF6D58]/20 px-3 py-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#F3D1BF]">
                        After
                      </span>

                      <span className="rounded-full bg-green-400/15 px-2 py-1 text-[8px] font-bold text-green-300">
                        NEW
                      </span>
                    </div>
                  </div>

                  {/* New Website Preview */}
                  <div className="min-h-[210px] bg-white p-3 sm:min-h-[235px] sm:p-4">

                    <div className="mb-4 flex items-center justify-between">
                      <div className="h-3 w-12 rounded bg-[#22233b]" />

                      <div className="flex gap-1">
                        <div className="h-2 w-5 rounded bg-gray-300" />
                        <div className="h-2 w-5 rounded bg-gray-300" />
                      </div>
                    </div>

                    <div className="mb-3 h-3 w-4/5 rounded bg-[#22233b]" />
                    <div className="mb-5 h-2 w-3/5 rounded bg-gray-300" />

                    <div className="relative mb-4 flex h-20 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#EF6D58] to-[#F3D1BF] sm:h-24">
                      <div className="absolute -right-3 -top-5 h-20 w-20 rounded-full bg-white/20" />
                      <FaRocket className="relative z-10 text-3xl text-white sm:text-4xl" />
                    </div>

                    <div className="mb-2 h-2 w-full rounded bg-gray-200" />
                    <div className="mb-4 h-2 w-4/5 rounded bg-gray-200" />

                    <div className="h-7 w-20 rounded bg-[#EF6D58]" />

                  </div>

                  <div className="border-t border-[#EF6D58]/20 px-3 py-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[10px] text-[#F3D1BF]">
                        <FaCheckCircle className="text-green-400" />
                        Modern Design
                      </div>

                      <div className="flex items-center gap-2 text-[10px] text-[#F3D1BF]">
                        <FaCheckCircle className="text-green-400" />
                        Better Experience
                      </div>

                      <div className="flex items-center gap-2 text-[10px] text-[#F3D1BF]">
                        <FaCheckCircle className="text-green-400" />
                        Fast Performance
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Bottom Upgrade Card */}
              <div className="mt-5 rounded-xl border border-white/10 bg-[#22233b] p-4 sm:p-5">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EF6D58]/15 text-xl text-[#EF6D58]">
                    <FaChartLine />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white sm:text-base">
                      Upgrade Your Website
                    </h3>

                    <p className="mt-1 text-[11px] leading-5 text-gray-400 sm:text-xs">
                      Better design, performance and digital experience.
                    </p>
                  </div>

                </div>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={viewport}
                    transition={{
                      duration: 1.5,
                      delay: 0.3,
                      ease: "easeOut",
                    }}
                    className="redesign-shine h-full rounded-full bg-gradient-to-r from-[#EF6D58] via-[#F3D1BF] to-[#EF6D58]"
                  />
                </div>

              </div>

            </div>

            {/* Floating Performance Badge */}
            <motion.div
              animate={
                shouldReduceMotion ? {} : { y: [0, 10, 0] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -left-3 z-20 flex items-center gap-3 rounded-xl border border-white/10 bg-[#2D2F4B] px-4 py-3 shadow-xl sm:-left-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-400/10 text-green-400">
                <FaBolt />
              </div>

              <div>
                <p className="text-xs font-bold text-white">
                  Performance Focused
                </p>
                <p className="text-[10px] text-gray-400">
                  Optimized Experience
                </p>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WebsiteRedesignBanner;