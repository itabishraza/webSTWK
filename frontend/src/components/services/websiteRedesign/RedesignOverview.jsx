import React from "react";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaArrowRight,
  FaRocket,
  FaPalette,
  FaMobileAlt,
  FaSearch,
  FaBolt,
  FaChartLine,
} from "react-icons/fa";

import { motion, useReducedMotion } from "framer-motion";

import redesignImg from "../../../assets/websiteRedesign.svg";

const features = [
  {
    icon: FaPalette,
    title: "Modern UI & UX",
    description: "Clean and attractive website design.",
  },
  {
    icon: FaMobileAlt,
    title: "Mobile Responsive",
    description: "Perfect experience on every device.",
  },
  {
    icon: FaSearch,
    title: "SEO Optimized",
    description: "Better structure for search engines.",
  },
  {
    icon: FaBolt,
    title: "Faster Performance",
    description: "Fast loading and smooth navigation.",
  },
  {
    icon: FaChartLine,
    title: "Better Conversions",
    description: "Turn visitors into potential customers.",
  },
  {
    icon: FaRocket,
    title: "Improved Experience",
    description: "Make every interaction effortless.",
  },
];

const RedesignOverview = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const imageReveal = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : -50,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.9,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">

      {/* Background Decoration */}
      <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[#EF6D58]/10 blur-3xl" />

      <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-white/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT IMAGE */}
          <motion.div
            variants={imageReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative order-2 lg:order-1"
          >

            {/* Decorative Background */}
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[30px] border-2 border-[#EF6D58]/30 sm:-left-6 sm:-top-6" />

            <div className="absolute -bottom-7 -right-5 h-36 w-36 rounded-full bg-[#EF6D58]/15 blur-2xl" />

            {/* Image Container */}
            <div className="group relative overflow-hidden rounded-[26px] bg-white p-2 shadow-[0_25px_60px_rgba(57,20,0,0.15)] sm:p-3">

              <img
                src={redesignImg}
                alt="Professional Website Redesign"
                className="relative z-10 h-[260px] w-full rounded-[20px] object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-[360px] md:h-[420px] lg:h-[480px]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-2 z-20 rounded-[20px] bg-gradient-to-t from-[#22233b]/20 to-transparent sm:inset-3" />

            </div>

            {/* Floating Badge */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { y: [0, -9, 0] }
              }
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 left-3 z-30 flex items-center gap-3 rounded-2xl border border-white/70 bg-white px-4 py-3 shadow-xl sm:bottom-8 sm:-left-8 sm:px-5 sm:py-4"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EF6D58]/10 text-xl text-[#EF6D58]">
                <FaRocket />
              </div>

              <div>
                <p className="text-sm font-bold text-[#391400]">
                  Website Upgrade
                </p>

                <p className="mt-0.5 text-xs text-[#6B4F45]">
                  Design. Performance. Growth.
                </p>
              </div>

            </motion.div>

            {/* Small Decorative Circle */}
            <div className="absolute -right-3 -top-5 z-20 flex h-16 w-16 items-center justify-center rounded-full border-[6px] border-[#F3D1BF] bg-[#EF6D58] text-2xl text-white shadow-lg sm:-right-5 sm:-top-7 sm:h-20 sm:w-20">
              <FaCheckCircle />
            </div>

          </motion.div>


          {/* RIGHT CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
            className="order-1 lg:order-2"
          >

            {/* Section Label */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/30 bg-white/60 px-4 py-2 text-[11px] font-bold uppercase tracking-[2.5px] text-[#EF6D58] sm:text-xs">

                <span className="h-2 w-2 animate-pulse rounded-full bg-[#EF6D58]" />

                Why Redesign Your Website?

              </span>
            </motion.div>


            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              className="mt-6 text-3xl font-bold leading-[1.2] tracking-tight text-[#391400] sm:text-4xl lg:text-[46px] xl:text-[50px]"
            >
              Give Your Website

              <span className="block">
                A Fresh Look That
              </span>

              <span className="mt-1 block text-[#EF6D58]">
                Delivers Results.
              </span>
            </motion.h2>


            {/* Description */}
            <motion.div
              variants={fadeUp}
              className="mt-6 space-y-4 text-[15px] leading-7 text-[#6B4F45] sm:text-base sm:leading-8"
            >

              <p>
                Your website is often the first interaction customers have
                with your business. If it looks outdated, loads slowly or
                doesn't work properly on mobile devices, you're likely
                losing valuable leads and potential customers.
              </p>

              <p>
                At <strong className="font-bold text-[#391400]">webSTWK</strong>,
                we redesign websites with a focus on modern aesthetics,
                better performance, SEO and user experience. Our goal is
                to transform your existing website into a powerful
                marketing tool that builds trust and drives business growth.
              </p>

            </motion.div>


            {/* Feature Heading */}
            <motion.div
              variants={fadeUp}
              className="mb-4 mt-8 flex items-center gap-3"
            >

              <span className="h-[2px] w-8 bg-[#EF6D58]" />

              <h3 className="text-sm font-bold uppercase tracking-[2px] text-[#391400]">
                What You Get
              </h3>

            </motion.div>


            {/* Features Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    variants={fadeUp}
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : {
                            y: -5,
                            transition: { duration: 0.25 },
                          }
                    }
                    className="group flex items-start gap-3 rounded-xl border border-white/80 bg-white/80 p-4 shadow-sm transition-all duration-300 hover:border-[#EF6D58]/40 hover:bg-white hover:shadow-lg"
                  >

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EF6D58]/10 text-lg text-[#EF6D58] transition-all duration-300 group-hover:bg-[#EF6D58] group-hover:text-white">
                      <Icon />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-[#391400] sm:text-base">
                        {feature.title}
                      </h4>

                      <p className="mt-1 text-xs leading-5 text-[#6B4F45] sm:text-sm">
                        {feature.description}
                      </p>
                    </div>

                  </motion.div>
                );
              })}

            </div>


            {/* CTA */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col items-start gap-4 sm:mt-10 sm:flex-row sm:items-center"
            >

              <Link
                to="/contact"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#EF6D58] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#EF6D58]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#22233b] hover:shadow-xl sm:w-auto"
              >

                Request Website Audit

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />

              </Link>

              <div className="flex items-center gap-2 text-sm font-medium text-[#6B4F45]">
                <FaCheckCircle className="text-[#EF6D58]" />
                Let's improve your website
              </div>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default RedesignOverview;