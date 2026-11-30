import React from "react";
import { Link } from "react-router-dom";

import {
  FaPalette,
  FaMobileAlt,
  FaRocket,
  FaSearch,
  FaCode,
  FaChartLine,
  FaArrowRight,
} from "react-icons/fa";

import { motion, useReducedMotion } from "framer-motion";

const services = [
  {
    icon: FaPalette,
    title: "Modern UI/UX Design",
    description:
      "Transform outdated designs into modern, visually appealing interfaces that enhance user engagement and brand credibility.",
    code: "RED-01-UI",
  },
  {
    icon: FaMobileAlt,
    title: "Responsive Redesign",
    description:
      "Ensure your website looks and performs perfectly across desktops, tablets, and smartphones.",
    code: "RED-02-RS",
  },
  {
    icon: FaRocket,
    title: "Performance Optimization",
    description:
      "Improve loading speed, Core Web Vitals, and overall website performance for a better user experience.",
    code: "RED-03-PO",
  },
  {
    icon: FaSearch,
    title: "SEO Improvements",
    description:
      "Optimize your website structure, metadata, and content to increase visibility in search engines.",
    code: "RED-04-SEO",
  },
  {
    icon: FaCode,
    title: "Code Refactoring",
    description:
      "Replace outdated code with clean, maintainable, and scalable development practices using modern technologies.",
    code: "RED-05-CR",
  },
  {
    icon: FaChartLine,
    title: "Conversion Optimization",
    description:
      "Redesign layouts and user journeys that help generate more leads, sales, and customer engagement.",
    code: "RED-06-CO",
  },
];

const RedesignServices = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.13,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 45,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#EF6D58]/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-white/50 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/30 bg-white/60 px-4 py-2 text-[11px] font-bold uppercase tracking-[2.5px] text-[#EF6D58] sm:text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#EF6D58]" />
            Redesign Services
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#391400] sm:text-4xl lg:text-5xl">
            Everything Your Website
            <span className="block text-[#EF6D58]">
              Needs To Perform Better
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[#6B4F45] sm:text-base sm:leading-8">
            Our website redesign service focuses on improving design,
            performance, usability, and conversions while keeping your
            business goals at the center of every decision.
          </p>
        </motion.div>


        {/* Ticket Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.code}
                variants={cardVariants}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -8,
                        rotateX: 3,
                        rotateY: -3,
                        transition: { duration: 0.3 },
                      }
                }
                className="group relative mx-auto w-full max-w-[420px] cursor-default"
                style={{ perspective: "1000px" }}
              >

                {/* Ticket */}
                <div className="ticket-card relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#22233b] text-white shadow-[0_15px_35px_rgba(34,35,59,0.20)] transition-all duration-500 group-hover:border-[#EF6D58]/70 group-hover:shadow-[0_25px_45px_rgba(34,35,59,0.30)]">

                  {/* Grid Background */}
                  <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(239,109,88,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(239,109,88,0.5) 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                      }}
                    />
                  </div>

                  {/* Glow */}
                  <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#EF6D58]/10 blur-3xl transition-all duration-500 group-hover:bg-[#EF6D58]/25" />


                  {/* Main Ticket Content */}
                  <div className="relative flex flex-1 flex-col p-6 sm:p-7">

                    {/* Header */}
                    <div className="mb-7 flex items-center justify-between gap-3">

                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EF6D58] text-sm text-white shadow-lg shadow-[#EF6D58]/20">
                          <FaCode />
                        </div>

                        <span className="text-sm font-black tracking-tight text-white">
                          webSTWK
                        </span>
                      </div>

                      <span className="rounded-full border border-[#EF6D58]/50 bg-[#EF6D58]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[2px] text-[#EF6D58]">
                        Service Pass
                      </span>

                    </div>


                    {/* Icon & Number */}
                    <div className="relative mb-5 flex items-center justify-between">

                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#EF6D58]/30 bg-[#EF6D58]/10 text-2xl text-[#EF6D58] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#EF6D58] group-hover:text-white">
                        <Icon />
                      </div>

                      <span className="text-5xl font-black tracking-tighter text-white/[0.06]">
                        0{index + 1}
                      </span>

                    </div>


                    {/* Title */}
                    <h3 className="relative text-xl font-bold leading-snug text-white sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 flex-grow text-sm leading-7 text-white/60 sm:text-[15px]">
                      {service.description}
                    </p>


                    {/* Perforation */}
                    <div className="relative my-6 flex items-center">
                      <div className="h-px flex-1 border-t-2 border-dashed border-white/20" />
                    </div>


                    {/* Ticket Footer */}
                    <div className="flex items-end justify-between gap-3">

                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-[2px] text-white/40">
                          Service Category
                        </p>

                        <p className="mt-1 text-xs font-bold tracking-wide text-[#F3D1BF]">
                          WEBSITE REDESIGN
                        </p>

                        <p className="mt-2 font-mono text-[9px] tracking-[2px] text-white/35">
                          {service.code}
                        </p>
                      </div>


                      {/* Barcode */}
                      <div className="flex flex-col items-end gap-1.5">

                        <div
                          className="h-8 w-[76px] opacity-80"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(90deg, #fff 0px, #fff 2px, transparent 2px, transparent 4px, #EF6D58 4px, #EF6D58 5px, transparent 5px, transparent 8px)",
                          }}
                        />

                        <span className="text-[8px] tracking-[2px] text-white/40">
                          WEBSTWK
                        </span>

                      </div>

                    </div>

                  </div>


                  {/* Bottom Coral Strip */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#F3D1BF] via-[#EF6D58] to-[#F3D1BF]" />


                  {/* Shine Effect */}
                  <div className="ticket-shine pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                </div>

              </motion.div>
            );
          })}
        </motion.div>


        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative mt-14 overflow-hidden rounded-3xl bg-[#22233b] px-6 py-10 text-center shadow-xl sm:mt-20 sm:px-10 sm:py-14 lg:px-16"
        >

          {/* CTA Decoration */}
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#EF6D58]/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#F3D1BF]/10 blur-3xl" />

          <div className="relative z-10">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#EF6D58]">
              Give Your Website A New Life
            </span>

            <h3 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Is Your Website Looking Outdated?
            </h3>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              A modern website builds trust, improves user experience, and
              increases conversions. Let us transform your existing website
              into a powerful business asset.
            </p>

            <Link
              to="/contact"
              className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#EF6D58] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#EF6D58]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#22233b] sm:w-auto"
            >
              Request Website Audit

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

          </div>

        </motion.div>

      </div>


      {/* Custom Ticket Shine Animation */}
      <style>{`
        .ticket-shine {
          background: linear-gradient(
            115deg,
            transparent 20%,
            transparent 40%,
            rgba(255,255,255,0.10) 47%,
            rgba(255,255,255,0.18) 50%,
            rgba(255,255,255,0.10) 53%,
            transparent 60%,
            transparent 100%
          );
          background-size: 250% 250%;
          background-position: 100% 100%;
          transition: background-position 0.7s ease, opacity 0.5s ease;
          mix-blend-mode: screen;
        }

        .group:hover .ticket-shine {
          background-position: 0% 0%;
        }

        @media (prefers-reduced-motion: reduce) {
          .ticket-shine {
            transition: none;
          }
        }
      `}</style>

    </section>
  );
};

export default RedesignServices;