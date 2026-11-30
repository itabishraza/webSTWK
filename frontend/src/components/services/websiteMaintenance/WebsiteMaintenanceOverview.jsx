import React from "react";
import { Link } from "react-router-dom";

import maintenanceImg from "../../../assets/websiteMaintenance.svg";

import {
  FaShieldAlt,
  FaSyncAlt,
  FaRocket,
  FaLifeRing,
  FaArrowRight,
  FaCheckCircle,
  FaTools,
} from "react-icons/fa";

import { motion, useReducedMotion } from "framer-motion";

const features = [
  {
    icon: FaShieldAlt,
    title: "Security Protection",
    description: "Keep your website safe and protected.",
  },
  {
    icon: FaSyncAlt,
    title: "Regular Updates",
    description: "Keep software and plugins up to date.",
  },
  {
    icon: FaRocket,
    title: "Performance Boost",
    description: "Improve speed and website performance.",
  },
  {
    icon: FaLifeRing,
    title: "Technical Support",
    description: "Get help with website issues and fixes.",
  },
];

const WebsiteMaintenanceOverview = () => {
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
      x: shouldReduceMotion ? 0 : -45,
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
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#EF6D58]/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-white/50 blur-3xl" />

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

            {/* Decorative Border */}
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[30px] border-2 border-[#EF6D58]/30 sm:-left-6 sm:-top-6" />

            {/* Background Glow */}
            <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-[#EF6D58]/20 blur-3xl" />

            {/* Main Image */}
            <div className="group relative overflow-hidden rounded-[26px] border-[6px] border-white bg-white shadow-[0_25px_60px_rgba(57,20,0,0.15)]">

              <img
                src={maintenanceImg}
                alt="Website Maintenance Services"
                className="relative z-10 h-[270px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[360px] md:h-[420px] lg:h-[470px]"
              />

            </div>


            {/* Floating Monitoring Badge */}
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
              className="absolute -bottom-7 left-3 z-20 flex items-center gap-3 rounded-2xl border border-white/70 bg-white px-4 py-3 shadow-xl sm:bottom-8 sm:-left-8 sm:px-5 sm:py-4"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EF6D58] text-xl text-white shadow-lg shadow-[#EF6D58]/20">
                <FaTools />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold leading-none text-[#391400] sm:text-3xl">
                  24/7
                </h3>

                <p className="mt-1 text-xs font-medium text-[#6B4F45] sm:text-sm">
                  Website Monitoring
                </p>
              </div>

            </motion.div>


            {/* Top Right Badge */}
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

            {/* Label */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/30 bg-white/60 px-4 py-2 text-[11px] font-bold uppercase tracking-[2.5px] text-[#EF6D58] sm:text-xs">

                <span className="h-2 w-2 animate-pulse rounded-full bg-[#EF6D58]" />

                Website Maintenance

              </span>
            </motion.div>


            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              className="mt-6 text-3xl font-bold leading-[1.2] tracking-tight text-[#391400] sm:text-4xl lg:text-[46px] xl:text-[50px]"
            >
              Keep Your Website

              <span className="block">
                Running At Its
              </span>

              <span className="block text-[#EF6D58]">
                Best Performance.
              </span>
            </motion.h2>


            {/* Description */}
            <motion.div
              variants={fadeUp}
              className="mt-6 space-y-4 text-[15px] leading-7 text-[#6B4F45] sm:text-base sm:leading-8"
            >

              <p>
                Launching your website is only the beginning. Regular
                maintenance keeps your website secure, fast, updated and
                performing smoothly so your visitors always enjoy the
                best experience.
              </p>

              <p>
                Our maintenance services include security monitoring,
                software updates, bug fixing, backups, content updates,
                speed optimization and ongoing technical support to
                ensure your business stays online without interruptions.
              </p>

            </motion.div>


            {/* Feature Heading */}
            <motion.div
              variants={fadeUp}
              className="mb-4 mt-8 flex items-center gap-3"
            >

              <span className="h-[2px] w-8 bg-[#EF6D58]" />

              <h3 className="text-sm font-bold uppercase tracking-[2px] text-[#391400]">
                What We Take Care Of
              </h3>

            </motion.div>


            {/* Features Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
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

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EF6D58]/10 text-lg text-[#EF6D58] transition-all duration-300 group-hover:bg-[#EF6D58] group-hover:text-white">
                      <Icon />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-[#391400] sm:text-base">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs leading-5 text-[#6B4F45] sm:text-sm">
                        {item.description}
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

                Get Maintenance Plan

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />

              </Link>

              <div className="flex items-center gap-2 text-sm font-medium text-[#6B4F45]">
                <FaCheckCircle className="text-[#EF6D58]" />
                Reliable Website Care
              </div>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default WebsiteMaintenanceOverview;