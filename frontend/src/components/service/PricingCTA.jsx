import React from "react";
import {
  FaArrowRight,
  FaCheckCircle,
  FaWhatsapp,
  FaCode,
  FaRocket,
} from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

const PricingCTA = () => {
  const shouldReduceMotion = useReducedMotion();

  const features = [
    "Free Project Consultation",
    "Transparent Pricing",
    "No Hidden Charges",
    "Flexible Solutions For Every Budget",
  ];

  return (
    <section className="relative overflow-hidden bg-[#22233b] py-16 sm:py-20 md:py-24 px-5 sm:px-6 md:px-10">

      {/* Background Decorations */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 rounded-full bg-[#EF6D58]/10 blur-[100px] pointer-events-none" />

      <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 rounded-full bg-[#F3D1BF]/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Main CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="pricing-cta relative overflow-hidden rounded-[28px] sm:rounded-[35px]"
        >

          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#303251] via-[#2D2F4B] to-[#22233b]" />

          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    x: [0, 35, 0],
                    y: [0, -25, 0],
                  }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-[#EF6D58]/15 blur-[80px]"
          />

          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    x: [0, -25, 0],
                    y: [0, 30, 0],
                  }
            }
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-40 left-[35%] w-96 h-96 rounded-full bg-[#F3D1BF]/10 blur-[90px]"
          />

          {/* Decorative Icons */}
          <div className="absolute top-8 right-8 sm:top-12 sm:right-12 text-white/[0.06] text-6xl sm:text-8xl pointer-events-none">
            <FaCode />
          </div>

          <div className="absolute bottom-8 left-[45%] text-[#EF6D58]/10 text-6xl pointer-events-none">
            <FaRocket />
          </div>

          {/* Content Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2">

            {/* Left Content */}
            <motion.div
              initial={{
                opacity: 0,
                x: shouldReduceMotion ? 0 : -40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="p-7 sm:p-10 md:p-14 lg:p-16"
            >

              {/* Label */}
              <div className="inline-flex items-center gap-2 bg-[#EF6D58]/10 border border-[#EF6D58]/20 rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#EF6D58] animate-pulse" />

                <span className="uppercase tracking-[3px] text-[#EF6D58] text-[11px] sm:text-xs font-semibold">
                  Pricing
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                Every Project is
                <br className="hidden sm:block" />
                <span className="text-[#EF6D58]">
                  Uniquely Priced.
                </span>
              </h2>

              {/* Description */}
              <p className="text-gray-300 mt-5 sm:mt-6 leading-7 sm:leading-8 text-sm sm:text-base md:text-lg max-w-xl">
                Every business has different goals and requirements.
                That's why I provide custom pricing based on your
                project scope, features and timeline.
              </p>

              {/* Features */}
              <div className="mt-8 space-y-4">

                {features.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{
                      opacity: 0,
                      x: shouldReduceMotion ? 0 : -20,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + index * 0.12,
                    }}
                    className="flex items-center gap-3 text-gray-200"
                  >
                    <FaCheckCircle className="text-[#EF6D58] text-lg flex-shrink-0" />

                    <span className="text-sm sm:text-base">
                      {item}
                    </span>
                  </motion.div>
                ))}

              </div>

            </motion.div>

            {/* Right CTA Panel */}
            <motion.div
              initial={{
                opacity: 0,
                x: shouldReduceMotion ? 0 : 40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex items-center justify-center p-7 sm:p-10 md:p-14 lg:p-12"
            >

              {/* Coral Panel */}
              <div className="relative overflow-hidden w-full max-w-lg rounded-[25px] sm:rounded-[30px] bg-gradient-to-br from-[#F17A64] via-[#EF6D58] to-[#D95542] p-7 sm:p-9 md:p-10 shadow-2xl shadow-black/20">

                {/* Panel Decorations */}
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full border-[25px] border-white/[0.08]" />

                <div className="absolute -bottom-20 -left-16 w-56 h-56 rounded-full border-[30px] border-white/[0.07]" />

                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/10 to-transparent pointer-events-none" />

                {/* Panel Content */}
                <div className="relative z-10 text-center">

                  {/* Icon */}
                  <motion.div
                    animate={
                      shouldReduceMotion
                        ? {}
                        : {
                            y: [0, -7, 0],
                            rotate: [0, 5, 0],
                          }
                    }
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 border border-white/20 text-white flex items-center justify-center text-3xl sm:text-4xl mx-auto mb-6 backdrop-blur-sm"
                  >
                    <FaRocket />
                  </motion.div>

                  <h3 className="text-white text-3xl sm:text-4xl font-bold">
                    Need a Quote?
                  </h3>

                  <p className="text-orange-50 mt-5 leading-7 sm:leading-8 text-sm sm:text-base max-w-sm mx-auto">
                    Tell me about your project and I'll provide a
                    personalized estimate within 24 hours.
                  </p>

                  {/* Buttons */}
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">

                    <Link
                      to="/contact"
                      className="group flex-1 flex items-center justify-center gap-3 bg-white text-[#391400] px-6 py-4 rounded-xl font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                      Get Free Quote

                      <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>

                    <a
                      href="https://wa.me/919319901092?text=Hello%20webSTWK,%20I%20want%20to%20discuss%20a%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 border-2 border-white/80 text-white px-6 py-4 rounded-xl font-bold text-sm sm:text-base hover:bg-white hover:text-[#EF6D58] hover:-translate-y-1 transition-all duration-300"
                    >
                      <FaWhatsapp className="text-lg" />
                      WhatsApp
                    </a>

                  </div>

                  {/* Bottom Note */}
                  <div className="mt-7 flex items-center justify-center gap-2 text-orange-50/90 text-xs sm:text-sm">
                    <FaCheckCircle />
                    <span>No obligation. Just a friendly discussion.</span>
                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </motion.div>

      </div>

      <style>{`

        .pricing-cta {
          box-shadow: 0 25px 70px rgba(0,0,0,0.22);
          border: 1px solid rgba(255,255,255,0.08);
        }

        @media (max-width: 640px) {
          .pricing-cta {
            border-radius: 24px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pricing-cta * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }

      `}</style>

    </section>
  );
};

export default PricingCTA;