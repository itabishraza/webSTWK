import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaProjectDiagram,
  FaUsers,
  FaLaptopCode,
  FaGithub,
} from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";

const ProjectBanner = () => {
  const reduceMotion = useReducedMotion();

  const stats = [
    {
      icon: <FaProjectDiagram />,
      value: "50+",
      label: "Projects",
    },
    {
      icon: <FaUsers />,
      value: "25+",
      label: "Clients",
    },
    {
      icon: <FaLaptopCode />,
      value: "MERN",
      label: "Stack",
    },
    {
      icon: <FaGithub />,
      value: "Open",
      label: "Source",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#22233b] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#EF6D58]/20 blur-[100px]" />

        <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#EF6D58]/15 blur-[110px]" />

        <div className="absolute inset-0 opacity-[0.045]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "45px 45px",
            }}
          />
        </div>

      </div>

      {/* Main Container */}
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-7 lg:px-10 pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-16 lg:pb-20">

        {/* Breadcrumb */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-0 flex flex-wrap items-center gap-2 text-sm text-gray-400"
          // className="mb-5 flex flex-wrap items-center gap-2 text-sm text-gray-400"
        >
          <Link
            to="/"
            className="transition-colors duration-300 hover:text-[#EF6D58]"
          >
            Home
          </Link>

          <span className="text-gray-600">/</span>

          <span className="font-medium text-[#EF6D58]">
            Projects
          </span>
        </motion.div>

        {/* Hero Grid */}
        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="min-w-0"
          >

            {/* Label */}
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#EF6D58]/30 bg-[#EF6D58]/10 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#EF6D58]" />

              <span className="text-xs font-semibold uppercase tracking-[2px] text-[#F3D1BF]">
                Our Portfolio
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl md:text-5xl xl:text-[56px]">
              Turning Ideas Into

              <span className="mt-2 block text-[#EF6D58]">
                Successful Digital Products
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
              Explore some of our recent web development projects crafted
              using modern technologies like React.js, Node.js, Express,
              MongoDB, and Tailwind CSS. Every project is built with
              performance, scalability, and user experience in mind.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#EF6D58] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#EF6D58]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#e85e49] hover:shadow-xl hover:shadow-[#EF6D58]/30 sm:px-8"
              >
                Start Your Project

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#EF6D58] hover:bg-white hover:text-[#22233b] sm:px-8"
              >
                Our Services
              </Link>

            </div>

            {/* Bottom Note */}
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-gray-400 sm:text-sm">
              <span className="h-px w-8 bg-[#EF6D58]" />
              Modern Design
              <span className="text-gray-600">•</span>
              Clean Development
              <span className="text-gray-600">•</span>
              Reliable Solutions
            </div>

          </motion.div>

          {/* Right Project Card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[470px] min-w-0"
          >

            {/* Glow */}
            <div className="absolute -inset-5 rounded-[35px] bg-[#EF6D58]/15 blur-3xl" />

            {/* Decorative Circle */}
            <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full border border-[#EF6D58]/30" />

            {/* Main Card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#2D2F4B] p-5 shadow-2xl sm:p-7">

              {/* Card Top */}
              <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[2px] text-[#EF6D58]">
                    webSTWK
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Digital Solutions
                  </p>
                </div>

                <div className="rounded-full border border-[#EF6D58]/30 bg-[#EF6D58]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#F3D1BF]">
                  Our Work
                </div>

              </div>

              {/* Main Icon */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EF6D58] to-[#d95142] text-3xl text-white shadow-lg shadow-[#EF6D58]/20 sm:h-20 sm:w-20 sm:text-4xl">
                <FaProjectDiagram />
              </div>

              {/* Heading */}
              <h3 className="mt-6 text-center text-2xl font-bold sm:text-3xl">
                Project Highlights
              </h3>

              <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-7 text-gray-400">
                Building scalable websites and web applications for
                startups, businesses, and personal brands.
              </p>

              {/* Stats Grid */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">

                {stats.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="group rounded-2xl border border-white/10 bg-[#22233b] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#EF6D58]/50 hover:bg-[#292b47]"
                  >

                    <div className="mb-2 flex justify-center text-xl text-[#EF6D58] transition-transform duration-300 group-hover:scale-110 sm:text-2xl">
                      {item.icon}
                    </div>

                    <h4 className="text-xl font-bold text-white sm:text-2xl">
                      {item.value}
                    </h4>

                    <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                      {item.label}
                    </p>

                  </motion.div>
                ))}

              </div>

              {/* Card Footer */}
              <div className="mt-6 flex items-center justify-between border-t border-dashed border-white/20 pt-5">

                <div>
                  <p className="text-xs font-semibold text-[#F3D1BF]">
                    Built With Purpose
                  </p>

                  <p className="mt-1 text-[10px] text-gray-500">
                    Ideas into digital experiences
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  {[...Array(12)].map((_, index) => (
                    <span
                      key={index}
                      className={`h-7 w-[3px] rounded-full ${
                        index % 3 === 0
                          ? "bg-[#EF6D58]"
                          : "bg-gray-500/60"
                      }`}
                    />
                  ))}
                </div>

              </div>

            </div>

            {/* Floating Badge */}
            <motion.div
              animate={reduceMotion ? {} : { y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#22233b] px-4 py-3 shadow-xl sm:flex"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EF6D58]/15 text-[#EF6D58]">
                <FaLaptopCode />
              </div>

              <div>
                <p className="text-xs font-semibold text-white">
                  Modern Development
                </p>

                <p className="text-[10px] text-gray-400">
                  Fast • Secure • Scalable
                </p>
              </div>
            </motion.div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ProjectBanner;