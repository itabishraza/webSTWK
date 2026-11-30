import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
  FaCheckCircle,
  FaRocket,
  FaGlobe,
} from "react-icons/fa";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";
import { motion, useReducedMotion } from "framer-motion";

const technologies = [
  { name: "React.js", icon: <SiReact /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
];

const features = [
  { icon: <FaCode />, label: "Clean Code" },
  { icon: <FaLaptopCode />, label: "Modern UI" },
  { icon: <FaMobileAlt />, label: "Responsive" },
  { icon: <FaRocket />, label: "SEO Ready" },
];

const WebDevBanner = () => {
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
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#22233b] text-white">

      {/* Background Effects */}
      <div className="absolute top-[-130px] left-[-120px] w-96 h-96 rounded-full bg-[#EF6D58]/15 blur-[110px] pointer-events-none" />

      <div className="absolute bottom-[-150px] right-[-100px] w-[450px] h-[450px] rounded-full bg-[#F3D1BF]/10 blur-[120px] pointer-events-none" />

      <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:45px_45px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16 lg:py-20">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-6 sm:mt-0 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400 mb-10 sm:mb-14"
        >
          <Link
            to="/"
            className="hover:text-[#EF6D58] transition-colors duration-300"
          >
            Home
          </Link>

          <span className="text-white/30">/</span>

          <Link
            to="/services"
            className="hover:text-[#EF6D58] transition-colors duration-300"
          >
            Services
          </Link>

          <span className="text-white/30">/</span>

          <span className="text-[#EF6D58] font-medium">
            Web Development
          </span>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.13,
                },
              },
            }}
            className="max-w-2xl"
          >

            {/* Label */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EF6D58]/10 border border-[#EF6D58]/25 px-4 py-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#EF6D58] animate-pulse" />

                <span className="uppercase tracking-[3px] text-[#EF6D58] text-[11px] sm:text-xs font-semibold">
                  Web Development
                </span>
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="text-[34px] sm:text-5xl lg:text-[58px] xl:text-[64px] font-bold leading-[1.15] tracking-tight"
            >
              Custom Websites
              <br />
              Built For
              <span className="block text-[#EF6D58] mt-1">
                Business Growth.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-6 text-gray-300 leading-7 sm:leading-8 text-sm sm:text-base md:text-lg max-w-xl"
            >
              We design and develop modern, responsive and SEO-friendly
              websites that help businesses establish a strong online
              presence, generate more leads and grow faster.
            </motion.p>

            {/* Features */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 gap-x-5 gap-y-5 mt-8 max-w-md"
            >
              {features.map((feature, index) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-3 text-gray-200 text-sm sm:text-base"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#EF6D58]/10 border border-[#EF6D58]/20 flex items-center justify-center text-[#EF6D58] flex-shrink-0">
                    {feature.icon}
                  </span>

                  <span>{feature.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 mt-9"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-[#EF6D58] text-white px-7 py-4 rounded-xl font-semibold shadow-lg shadow-[#EF6D58]/20 hover:bg-[#f17b67] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                Get Free Quote

                <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 border border-white/20 bg-white/[0.04] px-7 py-4 rounded-xl font-semibold hover:bg-white hover:text-[#22233b] hover:-translate-y-1 transition-all duration-300"
              >
                View Portfolio
              </Link>
            </motion.div>

            {/* Trust Note */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-2 mt-7 text-gray-400 text-xs sm:text-sm"
            >
              <FaCheckCircle className="text-[#EF6D58]" />
              <span>Modern Design • Quality Development • Reliable Support</span>
            </motion.div>

          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 60,
              scale: shouldReduceMotion ? 1 : 0.92,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex justify-center lg:justify-end mt-4 lg:mt-0"
          >

            <div className="relative w-full max-w-[440px]">

              {/* Outer Glow */}
              <div className="absolute inset-5 bg-[#EF6D58]/20 blur-[80px] rounded-full" />

              {/* Floating Badge - Top */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [0, -10, 0] }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-5 -left-2 sm:-left-7 z-20 bg-[#343653] border border-white/10 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EF6D58] flex items-center justify-center text-white text-lg">
                  <FaCode />
                </div>

                <div>
                  <p className="text-white text-xs font-bold">
                    Clean Code
                  </p>
                  <p className="text-gray-400 text-[10px] mt-1">
                    Quality Development
                  </p>
                </div>
              </motion.div>

              {/* Main Card */}
              <div className="relative z-10 rounded-[28px] bg-[#2D2F4B] border border-[#4A4D70] p-6 sm:p-8 shadow-2xl">

                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5">

                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#EF6D58]" />
                    <span className="w-3 h-3 rounded-full bg-[#F3D1BF]" />
                    <span className="w-3 h-3 rounded-full bg-white/30" />
                  </div>

                  <span className="text-gray-400 text-xs tracking-widest">
                    WEBSTWK
                  </span>

                </div>

                {/* Main Icon */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: [0, -7, 0],
                          rotate: [0, 3, 0],
                        }
                  }
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto mt-8 rounded-[28px] bg-gradient-to-br from-[#EF6D58] to-[#D95442] flex items-center justify-center text-white text-5xl shadow-xl shadow-[#EF6D58]/20"
                >
                  <FaLaptopCode />
                </motion.div>

                {/* Card Heading */}
                <h3 className="text-2xl sm:text-3xl font-bold text-center text-white mt-7">
                  Modern Web
                  <span className="text-[#EF6D58]"> Development</span>
                </h3>

                <p className="text-gray-400 text-center leading-7 mt-4 text-sm sm:text-base max-w-sm mx-auto">
                  High-performance websites built with modern
                  technologies for your business growth.
                </p>

                {/* Technologies */}
                <div className="grid grid-cols-2 gap-3 mt-7">

                  {technologies.map((tech, index) => (
                    <motion.div
                      key={tech.name}
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : { scale: 1.04, y: -3 }
                      }
                      className="flex items-center gap-3 bg-[#22233b] rounded-xl px-3 py-3 border border-[#414466] hover:border-[#EF6D58] transition-colors duration-300"
                    >
                      <span className="text-[#EF6D58] text-xl">
                        {tech.icon}
                      </span>

                      <span className="text-gray-200 text-xs sm:text-sm font-medium">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}

                </div>

                {/* Footer */}
                <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between">

                  <div className="flex items-center gap-2">
                    <FaGlobe className="text-[#EF6D58]" />
                    <span className="text-gray-300 text-xs sm:text-sm">
                      Built for the web
                    </span>
                  </div>

                  <span className="text-[#EF6D58] text-xs sm:text-sm font-semibold">
                    Fast • Secure • Scalable
                  </span>

                </div>

              </div>

              {/* Floating Badge - Bottom */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [0, 10, 0] }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 -right-2 sm:-right-7 z-20 bg-[#343653] border border-white/10 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#EF6D58] text-lg">
                  <FaRocket />
                </div>

                <div>
                  <p className="text-white text-xs font-bold">
                    Ready to Launch
                  </p>
                  <p className="text-gray-400 text-[10px] mt-1">
                    Let's build something great
                  </p>
                </div>
              </motion.div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default WebDevBanner;