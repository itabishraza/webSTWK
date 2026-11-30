import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
  FaRocket,
  FaWhatsapp,
  FaCode,
} from "react-icons/fa";

const CTASection = () => {
  const shouldReduceMotion = useReducedMotion();

  const whatsappLink =
    "https://wa.me/919319901092?text=Hello%20webSTWK,%20I%20want%20to%20discuss%20a%20project.";

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#22233b] py-16 sm:py-20 md:py-24 px-5 sm:px-6 md:px-10">

      {/* Background Decorations */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-[#EF6D58]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#F3D1BF]/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative overflow-hidden rounded-2xl md:rounded-3xl
          bg-gradient-to-br from-[#EF6D58] via-[#f47760] to-[#ff9475]
          p-7 sm:p-10 md:p-14 lg:p-16
          shadow-[0_25px_70px_rgba(239,109,88,0.18)]"
        >

          {/* Animated Background Circles */}
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { x: [0, 25, 0], y: [0, -20, 0], scale: [1, 1.12, 1] }
            }
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 -right-20 w-64 h-64 md:w-80 md:h-80
            bg-white/10 rounded-full blur-3xl pointer-events-none"
          />

          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { x: [0, -20, 0], y: [0, 20, 0], scale: [1, 1.15, 1] }
            }
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-28 -left-20 w-72 h-72
            bg-black/10 rounded-full blur-3xl pointer-events-none"
          />

          {/* Decorative Icon */}
          <div className="absolute right-8 top-8 md:right-14 md:top-12 text-white/10 pointer-events-none">
            <FaCode className="text-7xl md:text-9xl rotate-12" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-[1.5fr_0.8fr] gap-10 lg:gap-16 items-center">

            {/* Left Content */}
            <motion.div
              variants={fadeUp}
              className="text-center lg:text-left"
            >
              {/* Label */}
              <div className="inline-flex items-center gap-2 px-4 py-2
              rounded-full border border-white/30 bg-white/10
              text-white text-xs sm:text-sm font-semibold
              tracking-widest uppercase mb-5">

                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>

                Ready To Grow?
              </div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.6rem]
              font-bold text-white leading-[1.15] tracking-tight">

                Let's Build Something
                <br className="hidden sm:block" />

                <span className="text-[#22233b]">
                  Amazing Together.
                </span>

              </h2>

              {/* Description */}
              <p className="text-white/90 mt-5 md:mt-6 leading-7 md:leading-8
              text-sm sm:text-base max-w-xl mx-auto lg:mx-0">

                Whether you're launching a startup, redesigning your
                website, or building a custom web application,

                <span className="font-bold text-white"> webSTWK </span>

                is here to turn your ideas into reality.

              </p>

            </motion.div>

            {/* Right Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center lg:items-end gap-4"
            >

              {/* Start Project Button */}
              <Link
                to="/contact"
                className="group w-full sm:w-auto min-w-[220px]
                flex items-center justify-center gap-3
                bg-white text-[#EF6D58]
                px-7 py-4 rounded-xl
                font-bold text-sm sm:text-base
                shadow-lg shadow-black/10
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-xl"
              >
                <FaRocket className="text-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-12" />

                Start Your Project

                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* WhatsApp Button */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto min-w-[220px]
                flex items-center justify-center gap-3
                border-2 border-white/80
                text-white px-7 py-[14px] rounded-xl
                font-semibold text-sm sm:text-base
                transition-all duration-300
                hover:bg-white hover:text-[#EF6D58]
                hover:-translate-y-1"
              >
                <FaWhatsapp className="text-xl transition-transform duration-300 group-hover:scale-110" />

                Contact Me

                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              {/* Small Note */}
              <p className="text-white/75 text-xs sm:text-sm mt-1">
                Let's discuss your next big idea.
              </p>

            </motion.div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default CTASection;