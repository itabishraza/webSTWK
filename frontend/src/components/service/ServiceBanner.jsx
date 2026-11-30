import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaCode, FaLaptopCode } from "react-icons/fa";

const ServiceBanner = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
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

  return (
    <section className="relative isolate overflow-hidden bg-[#22233b] text-white">

      {/* Background Glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, 30, 0],
                y: [0, 25, 0],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-20 -left-20 md:-top-32 md:-left-32
        h-56 w-56 md:h-80 md:w-80 rounded-full
        bg-[#EF6D58]/20 blur-[80px] pointer-events-none"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, -25, 0],
                y: [0, -20, 0],
                scale: [1, 1.2, 1],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-24 -right-20 md:-bottom-32 md:-right-32
        h-64 w-64 md:h-96 md:w-96 rounded-full
        bg-[#EF6D58]/10 blur-[100px] pointer-events-none"
      />

      {/* Decorative Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-14 sm:py-16 md:py-24 lg:py-28">

        {/* Breadcrumb */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 mb-8"
        >
          <Link
            to="/"
            className="hover:text-[#EF6D58] transition-colors duration-300"
          >
            Home
          </Link>

          <span className="text-gray-600">/</span>

          <span className="text-[#EF6D58] font-medium">
            Services
          </span>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-12 lg:gap-8 items-center">

          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-3xl"
          >

            {/* Label */}
            <div className="inline-flex items-center gap-2.5
            rounded-full border border-[#EF6D58]/30
            bg-[#EF6D58]/10 px-4 py-2 mb-6">

              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#EF6D58] opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EF6D58]" />
              </span>

              <span className="uppercase tracking-[2px] text-[#EF6D58]
              text-[10px] sm:text-xs font-semibold">
                Our Services
              </span>

            </div>

            {/* Heading */}
            <h1 className="text-[2.35rem] sm:text-5xl md:text-6xl
            lg:text-[4.2rem] font-bold leading-[1.12] tracking-tight">

              Smart Digital

              <br className="hidden sm:block" />

              Solutions for{" "}

              <span className="relative inline-block text-[#EF6D58]">
                Your Business
              </span>

            </h1>

            {/* Description */}
            <p className="mt-6 text-gray-300 text-sm sm:text-base
            md:text-lg leading-7 md:leading-8 max-w-2xl">

              From modern websites to scalable web applications,
              webSTWK helps startups, businesses and personal brands
              build a powerful online presence with fast, secure and
              user-friendly digital solutions.

            </p>

            {/* Buttons */}
            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4">

              {/* Get Free Quote */}
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center
                gap-3 rounded-xl bg-[#EF6D58]
                px-7 py-3.5 sm:py-4
                text-sm sm:text-base font-semibold text-white
                shadow-lg shadow-[#EF6D58]/20
                transition-all duration-300
                hover:-translate-y-1 hover:bg-[#f47b66]
                hover:shadow-xl hover:shadow-[#EF6D58]/30"
              >
                Get Free Quote

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* View Portfolio */}
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center
                gap-3 rounded-xl border border-white/25
                px-7 py-3.5 sm:py-4
                text-sm sm:text-base font-semibold text-white
                transition-all duration-300
                hover:-translate-y-1 hover:bg-white
                hover:text-[#22233b]"
              >
                View Portfolio

                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

            </div>

          </motion.div>

          {/* Right Decorative Visual */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: "easeOut",
            }}
            className="hidden lg:flex justify-center items-center relative"
          >

            {/* Outer Circle */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { rotate: 360 }
              }
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[330px] h-[330px]
              rounded-full border border-dashed border-white/15"
            />

            {/* Inner Circle */}
            <div className="relative w-64 h-64 rounded-full
            border border-[#EF6D58]/30 bg-[#EF6D58]/5
            flex items-center justify-center">

              <div className="w-48 h-48 rounded-full
              bg-gradient-to-br from-[#EF6D58]/20 to-transparent
              border border-white/10 flex items-center justify-center">

                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : { y: [0, -10, 0] }
                  }
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-28 h-28 rounded-3xl
                  bg-[#EF6D58] flex items-center justify-center
                  shadow-[0_15px_50px_rgba(239,109,88,0.3)]"
                >
                  <FaLaptopCode className="text-5xl text-white" />
                </motion.div>

              </div>

              {/* Floating Code Icon */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [0, -8, 0], rotate: [0, 8, 0] }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-3 right-5 w-14 h-14
                rounded-2xl bg-[#22233b] border border-white/10
                shadow-xl flex items-center justify-center"
              >
                <FaCode className="text-2xl text-[#EF6D58]" />
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [0, 8, 0] }
                }
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-3 -left-8
                bg-[#22233b] border border-white/10
                rounded-xl px-5 py-3 shadow-xl"
              >
                <p className="text-white text-sm font-bold">
                  webSTWK
                </p>

                <p className="text-gray-400 text-xs mt-1">
                  Digital Solutions
                </p>
              </motion.div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default ServiceBanner;