import React from "react";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaArrowRight,
  FaCode,
  FaLaptopCode,
  FaRocket,
  FaGlobe,
  FaMobileAlt,
} from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";

const features = [
  "Custom Website Development",
  "Responsive Mobile-First Design",
  "SEO Optimized Structure",
  "Fast Loading Performance",
  "Scalable Architecture",
  "Secure Development Practices",
];

const technologies = ["React.js", "Tailwind CSS", "Node.js", "MongoDB"];

const WebDevOverview = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -45 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : 45 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const viewport = { once: true, amount: 0.2 };

  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] px-5 py-16 sm:px-8 md:py-24">

      {/* Background Decorations */}
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#EF6D58]/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-white/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

          {/* IMAGE SECTION */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative order-2 lg:order-1"
          >

            {/* Image Background Shape */}
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border-2 border-[#EF6D58]/40 sm:-left-6 sm:-top-6" />

            <div className="absolute -bottom-8 -right-5 h-40 w-40 rounded-full bg-[#EF6D58]/20 blur-2xl" />

            {/* Main Image */}
            <div className="group relative overflow-hidden rounded-[2rem] border border-white/60 bg-white p-2 shadow-[0_25px_70px_rgba(57,20,0,0.15)]">

              <div className="relative overflow-hidden rounded-[1.5rem]">

                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern web development workspace"
                  loading="lazy"
                  className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[420px] lg:h-[510px]"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#22233b]/80 via-transparent to-transparent" />

                {/* Image Bottom Content */}
                <div className="absolute bottom-0 left-0 w-full p-5 sm:p-7">

                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                    <span className="text-xs font-semibold uppercase tracking-[2px] text-white/80">
                      Building Digital Experiences
                    </span>
                  </div>

                  <h3 className="max-w-sm text-2xl font-bold leading-tight text-white sm:text-3xl">
                    Turning Your Ideas Into
                    <span className="text-[#F3D1BF]"> Digital Reality.</span>
                  </h3>

                </div>

              </div>
            </div>

            {/* Floating Code Card */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { y: [0, -12, 0], rotate: [0, 2, 0] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-3 top-10 z-20 flex items-center gap-3 rounded-2xl border border-white/70 bg-white px-4 py-3 shadow-xl sm:-right-7 sm:px-5 sm:py-4"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EF6D58]/10">
                <FaCode className="text-xl text-[#EF6D58]" />
              </div>

              <div>
                <p className="text-sm font-bold text-[#391400]">
                  Clean Code
                </p>
                <p className="text-xs text-[#6B4F45]">
                  Built With Quality
                </p>
              </div>
            </motion.div>

            {/* Floating Responsive Card */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { y: [0, 12, 0], rotate: [0, -2, 0] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 -left-3 z-20 flex items-center gap-3 rounded-2xl border border-white/70 bg-white px-4 py-3 shadow-xl sm:-left-7 sm:px-5 sm:py-4"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#22233b]/10">
                <FaMobileAlt className="text-xl text-[#22233b]" />
              </div>

              <div>
                <p className="text-sm font-bold text-[#391400]">
                  100% Responsive
                </p>
                <p className="text-xs text-[#6B4F45]">
                  Every Screen Size
                </p>
              </div>
            </motion.div>

          </motion.div>

          {/* CONTENT SECTION */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="order-1 lg:order-2"
          >

            {/* Label */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mb-5 flex items-center justify-center gap-3 lg:justify-start"
            >
              <span className="h-[2px] w-9 bg-[#EF6D58]" />

              <span className="text-sm font-bold uppercase tracking-[4px] text-[#EF6D58]">
                Web Development
              </span>
            </motion.div>

            {/* Heading */}
            <h2 className="text-center text-3xl font-extrabold leading-[1.2] text-[#391400] sm:text-4xl md:text-5xl lg:text-left">
              Build A Website
              <br className="hidden sm:block" />
              That Actually
              <span className="text-[#EF6D58]">
                {" "}Grows Your Business.
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-7 text-[#6B4F45] sm:text-base md:leading-8 lg:mx-0 lg:text-left">
              Your website is often the first impression customers have of
              your business. At <strong>webSTWK</strong>, we develop
              modern, responsive and high-performance websites that
              not only look beautiful but also convert visitors into
              customers.
            </p>

            <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-7 text-[#6B4F45] sm:text-base md:leading-8 lg:mx-0 lg:text-left">
              Whether you need a startup website, business website,
              portfolio, landing page or a complete web application,
              every project is designed with performance, security,
              SEO and scalability in mind.
            </p>

            {/* Technology Tags */}
            <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">

              {technologies.map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={viewport}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-full border border-[#EF6D58]/25 bg-white/70 px-4 py-2 text-xs font-semibold text-[#391400] shadow-sm sm:text-sm"
                >
                  {tech}
                </motion.span>
              ))}

            </div>

            {/* Features */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

              {features.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 15,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewport}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  className="group flex items-center gap-3 rounded-xl border border-white/60 bg-white/50 px-3 py-3 transition duration-300 hover:-translate-y-1 hover:border-[#EF6D58]/40 hover:bg-white hover:shadow-md"
                >
                  <FaCheckCircle className="shrink-0 text-lg text-[#EF6D58] transition duration-300 group-hover:scale-110" />

                  <span className="text-sm font-medium text-[#391400]">
                    {item}
                  </span>
                </motion.div>
              ))}

            </div>

            {/* CTA */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-9 flex justify-center lg:justify-start"
            >
              <Link
                to="/contact"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#EF6D58] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#EF6D58]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#22233b] hover:shadow-xl sm:w-auto sm:text-base"
              >
                Let's Build Your Website

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
              </Link>
            </motion.div>

            {/* Bottom Trust Note */}
            <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-[#6B4F45] lg:justify-start sm:text-sm">
              <FaRocket className="text-[#EF6D58]" />
              <span>Modern Technology. Better Digital Experiences.</span>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WebDevOverview;