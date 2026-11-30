import React from "react";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaShieldAlt,
  FaTools,
  FaServer,
  FaSyncAlt,
  FaCheckCircle,
  FaLock,
  FaBolt,
  FaCloud,
  FaGlobe,
  FaCode,
} from "react-icons/fa";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

const features = [
  { icon: FaShieldAlt, label: "Security Protection" },
  { icon: FaTools, label: "Bug Fixes" },
  { icon: FaServer, label: "Regular Backups" },
  { icon: FaSyncAlt, label: "Software Updates" },
];

const maintenanceItems = [
  { icon: FaShieldAlt, title: "Security", status: "Protected" },
  { icon: FaBolt, title: "Performance", status: "Optimized" },
  { icon: FaCloud, title: "Cloud Backup", status: "Active" },
  { icon: FaSyncAlt, title: "Updates", status: "Up to date" },
];

const WebsiteMaintenanceBanner = () => {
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

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#EF6D58]/15 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -right-20 h-[450px] w-[450px] rounded-full bg-[#EF6D58]/10 blur-3xl" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-16 md:px-10 lg:py-20">

        {/* Breadcrumb */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-10 flex flex-wrap items-center gap-2 text-xs text-gray-400 sm:text-sm sm:mb-14"
        >
          <Link to="/" className="transition-colors hover:text-[#EF6D58]">
            Home
          </Link>

          <span className="text-white/30">/</span>

          <Link to="/services" className="transition-colors hover:text-[#EF6D58]">
            Services
          </Link>

          <span className="text-white/30">/</span>

          <span className="font-medium text-[#EF6D58]">
            Website Maintenance
          </span>
        </motion.div>


        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-14">

          {/* LEFT CONTENT */}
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
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/30 bg-[#EF6D58]/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[2.5px] text-[#EF6D58] sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#EF6D58]" />
                Website Maintenance
              </span>
            </motion.div>


            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="mt-6 text-[36px] font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[55px] xl:text-[62px]"
            >
              Keep Your Website

              <span className="block text-[#EF6D58]">
                Secure, Updated &
              </span>

              <span className="block">
                Running Smoothly.
              </span>
            </motion.h1>


            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-[15px] leading-7 text-gray-300 sm:text-base sm:leading-8 lg:text-lg"
            >
              A website requires continuous monitoring, updates and
              optimization. We keep your website secure, fast and reliable
              so you can focus on growing your business.
            </motion.p>


            {/* Features */}
            <motion.div
              variants={fadeUp}
              className="mt-8 grid max-w-lg grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.label}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EF6D58]/10 text-[#EF6D58]">
                      <Icon />
                    </div>

                    <span className="text-sm font-medium text-gray-200 sm:text-base">
                      {feature.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>


            {/* Buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                to="/contact"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#EF6D58] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#EF6D58]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#22233b] sm:w-auto"
              >
                Get Maintenance Plan

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#EF6D58] hover:bg-[#EF6D58]/10 sm:w-auto"
              >
                View Portfolio
              </Link>
            </motion.div>


            {/* Trust Note */}
            <motion.div
              variants={fadeUp}
              className="mt-7 flex items-center gap-2 text-xs text-gray-400 sm:text-sm"
            >
              <FaCheckCircle className="text-[#EF6D58]" />
              Reliable support for your growing business.
            </motion.div>

          </motion.div>


          {/* RIGHT VISUAL */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.9,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full max-w-[490px] lg:mx-0 lg:ml-auto"
          >

            {/* Background Glow */}
            <div className="absolute inset-10 rounded-full bg-[#EF6D58]/20 blur-[80px]" />

            {/* Floating Security Badge */}
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-2 top-12 z-30 flex items-center gap-3 rounded-xl border border-white/10 bg-[#30324e] p-3 shadow-xl sm:-left-10 sm:p-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EF6D58] text-lg">
                <FaLock />
              </div>

              <div>
                <p className="text-xs font-bold text-white sm:text-sm">
                  Security Active
                </p>

                <p className="mt-1 text-[10px] text-gray-400">
                  Your website is protected
                </p>
              </div>
            </motion.div>


            {/* Main Dashboard */}
            <div className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-[#2D2F4B] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-7">

              {/* Dashboard Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-5">

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#EF6D58]">
                    webSTWK
                  </p>

                  <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
                    Website Health
                  </h3>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-3 py-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

                  <span className="text-[10px] font-bold text-green-400 sm:text-xs">
                    All Systems Active
                  </span>
                </div>

              </div>


              {/* Website Preview */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#22233b] p-4">

                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FaGlobe className="text-[#EF6D58]" />

                    <span className="text-xs font-semibold text-gray-300">
                      Your Website
                    </span>
                  </div>

                  <span className="text-[10px] text-green-400">
                    ● Online
                  </span>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#30324e] p-4">

                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#EF6D58]" />
                      <span className="h-2 w-2 rounded-full bg-[#F3D1BF]" />
                      <span className="h-2 w-2 rounded-full bg-green-400" />
                    </div>

                    <FaCode className="text-sm text-gray-500" />
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="h-3 w-3/4 rounded-full bg-white/15" />
                    <div className="h-2 w-full rounded-full bg-white/10" />
                    <div className="h-2 w-5/6 rounded-full bg-white/10" />

                    <div className="flex gap-3 pt-2">
                      <div className="h-14 flex-1 rounded-lg bg-[#EF6D58]/20" />
                      <div className="h-14 flex-1 rounded-lg bg-white/5" />
                      <div className="h-14 flex-1 rounded-lg bg-white/5" />
                    </div>
                  </div>

                </div>

              </div>


              {/* Maintenance Items */}
              <div className="mt-6">

                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white">
                    Maintenance Overview
                  </h4>

                  <span className="text-[10px] text-gray-400">
                    Live Status
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">

                  {maintenanceItems.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-xl border border-white/10 bg-[#22233b] p-3 transition-all duration-300 hover:border-[#EF6D58]/50 sm:p-4"
                      >

                        <div className="flex items-center justify-between">
                          <Icon className="text-lg text-[#EF6D58]" />

                          <FaCheckCircle className="text-xs text-green-400" />
                        </div>

                        <p className="mt-3 text-xs font-bold text-white sm:text-sm">
                          {item.title}
                        </p>

                        <p className="mt-1 text-[10px] text-green-400 sm:text-xs">
                          {item.status}
                        </p>

                      </div>
                    );
                  })}

                </div>

              </div>


              {/* Dashboard Footer */}
              <div className="mt-6 flex items-center justify-between rounded-xl border border-[#EF6D58]/20 bg-[#EF6D58]/10 px-4 py-3">

                <div className="flex items-center gap-2">
                  <FaShieldAlt className="text-[#EF6D58]" />

                  <span className="text-xs font-semibold text-white">
                    Complete Website Care
                  </span>
                </div>

                <FaCheckCircle className="text-[#EF6D58]" />

              </div>

            </div>


            {/* Floating Performance Badge */}
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, 9, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 -right-1 z-30 flex items-center gap-3 rounded-xl border border-white/10 bg-[#30324e] p-3 shadow-xl sm:-right-7 sm:p-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EF6D58]/15 text-lg text-[#EF6D58]">
                <FaBolt />
              </div>

              <div>
                <p className="text-xs font-bold text-white sm:text-sm">
                  Performance
                </p>

                <p className="mt-1 text-[10px] text-gray-400">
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

export default WebsiteMaintenanceBanner;