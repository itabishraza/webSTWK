import React from "react";
import {
  FaComments,
  FaPencilRuler,
  FaCode,
  FaRocket,
  FaArrowRight,
} from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";

const process = [
  {
    number: "01",
    icon: <FaComments />,
    title: "Discovery & Planning",
    description:
      "We begin by understanding your business goals, target audience, and project requirements to create the perfect strategy.",
  },
  {
    number: "02",
    icon: <FaPencilRuler />,
    title: "Design & Prototype",
    description:
      "Clean UI/UX designs are created before development so you can visualize your website before it's built.",
  },
  {
    number: "03",
    icon: <FaCode />,
    title: "Development",
    description:
      "Using modern technologies like React, Node.js and MongoDB, we build fast, secure and scalable applications.",
  },
  {
    number: "04",
    icon: <FaRocket />,
    title: "Launch & Support",
    description:
      "After testing and deployment, we continue providing maintenance, updates and technical support.",
  },
];

const ServiceProcess = () => {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 55,
      scale: shouldReduceMotion ? 1 : 0.94,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#22233b] py-16 sm:py-20 md:py-24 px-5 sm:px-6 md:px-10">

      {/* Background Decoration */}
      <div className="absolute top-10 left-[-100px] w-72 h-72 bg-[#EF6D58]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-[-100px] w-80 h-80 bg-[#F3D1BF]/10 blur-[110px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-20"
        >
          <p className="uppercase tracking-[3px] sm:tracking-[4px] text-[#EF6D58] text-xs sm:text-sm mb-3 font-semibold">
            Our Process
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            How We Work
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-7 sm:leading-8 text-sm sm:text-base">
            Every successful project follows a proven workflow. From
            understanding your vision to delivering a fully functional
            website, we ensure transparency at every step.
          </p>
        </motion.div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7 lg:gap-8">

          {process.map((step, index) => (
            <motion.div
              key={step.number}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: index * 0.12,
              }}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -10,
                      rotateX: 3,
                      rotateY: -3,
                      transition: { duration: 0.3 },
                    }
              }
              className="process-ticket group relative"
            >

              {/* Ticket Card */}
              <div className="process-ticket-inner relative h-full min-h-[390px] sm:min-h-[410px] rounded-2xl bg-[#2D2F4B] border border-[#505273] p-6 sm:p-7 flex flex-col overflow-hidden transition-all duration-500 group-hover:border-[#EF6D58]">

                {/* Holographic Shine */}
                <div className="ticket-shine absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Top Header */}
                <div className="relative z-10 flex items-center justify-between mb-7">

                  

                  <span className="text-sm font-bold tracking-widest text-white/40">
                    STEP {step.number}
                  </span>

                </div>

                {/* Icon and Number */}
                <div className="relative z-10 flex items-center justify-between mb-7">

                  <div className="relative">

                    <div className="w-[66px] h-[66px] rounded-2xl bg-[#EF6D58] text-white flex items-center justify-center text-2xl shadow-lg shadow-[#EF6D58]/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      {step.icon}
                    </div>

                    <div className="absolute -inset-2 rounded-2xl border border-[#EF6D58]/30 scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500" />

                  </div>

                  <span className="text-5xl font-black text-white/[0.07] group-hover:text-[#EF6D58]/20 transition-colors duration-500">
                    {step.number}
                  </span>

                </div>

                {/* Title */}
                <div className="relative z-10">

                  <h3 className="text-xl sm:text-[22px] font-bold text-white leading-snug mb-4 group-hover:text-[#F3D1BF] transition-colors duration-300">
                    {step.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7">
                    {step.description}
                  </p>

                </div>

                {/* Spacer */}
                <div className="flex-grow min-h-6" />

                {/* Ticket Divider */}
                <div className="relative z-10 flex items-center gap-3 my-5">

                  <div className="flex-1 border-t border-dashed border-white/20" />

                  <FaArrowRight className="text-[#EF6D58] text-xs rotate-45" />

                  <div className="flex-1 border-t border-dashed border-white/20" />

                </div>

                {/* Footer */}
                <div className="relative z-10 flex items-center justify-between">

                  <div>
                    <p className="text-[10px] uppercase tracking-[2px] text-gray-500 mb-1">
                      Project Journey
                    </p>

                    <p className="text-xs font-semibold text-[#F3D1BF]">
                      Step {step.number} of 04
                    </p>
                  </div>

                  {/* Barcode */}
                  <div className="barcode flex items-end gap-[3px] h-8 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                    {[18, 27, 13, 30, 21, 28, 15, 25, 18, 30, 13].map(
                      (height, i) => (
                        <span
                          key={i}
                          style={{ height: `${height}px` }}
                          className="w-[3px] bg-[#F3D1BF] rounded-sm"
                        />
                      )
                    )}
                  </div>

                </div>

              </div>

              {/* Ticket Side Cutouts */}
              <div className="ticket-cutout ticket-cutout-left" />
              <div className="ticket-cutout ticket-cutout-right" />

            </motion.div>
          ))}

        </div>

      </div>

      {/* Ticket Styling */}
      <style>{`

        .process-ticket {
          position: relative;
          perspective: 1000px;
          isolation: isolate;
        }

        .process-ticket-inner {
          box-shadow: 0 12px 30px rgba(0,0,0,0.18);
          transform-style: preserve-3d;
        }

        .process-ticket:hover .process-ticket-inner {
          box-shadow:
            0 22px 45px rgba(0,0,0,0.3),
            0 0 25px rgba(239,109,88,0.10);
        }

        /* Side Ticket Cutouts */
        .ticket-cutout {
          position: absolute;
          top: 50%;
          width: 25px;
          height: 25px;
          background: #22233b;
          border-radius: 50%;
          transform: translateY(-50%);
          z-index: 5;
          pointer-events: none;
        }

        .ticket-cutout-left {
          left: -13px;
        }

        .ticket-cutout-right {
          right: -13px;
        }

        /* Holographic Shine */
        .ticket-shine {
          background: linear-gradient(
            115deg,
            transparent 15%,
            rgba(239,109,88,0.04) 30%,
            rgba(243,209,191,0.10) 45%,
            rgba(239,109,88,0.06) 55%,
            transparent 75%
          );
          transform: translateX(-100%);
        }

        .process-ticket:hover .ticket-shine {
          animation: ticketShine 1.2s ease forwards;
        }

        @keyframes ticketShine {
          to {
            transform: translateX(100%);
          }
        }

        /* Barcode */
        .barcode span:nth-child(odd) {
          width: 2px;
        }

        .barcode span:nth-child(even) {
          width: 4px;
        }

        @media (max-width: 639px) {
          .process-ticket-inner {
            min-height: 365px;
          }

          .ticket-cutout {
            width: 21px;
            height: 21px;
          }

          .ticket-cutout-left {
            left: -11px;
          }

          .ticket-cutout-right {
            right: -11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ticket-shine {
            animation: none !important;
          }
        }

      `}</style>

    </section>
  );
};

export default ServiceProcess;