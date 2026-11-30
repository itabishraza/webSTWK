import React from "react";
import { Link } from "react-router-dom";

import {
  FaSyncAlt,
  FaBug,
  FaShieldAlt,
  FaDatabase,
  FaChartLine,
  FaHeadset,
  FaArrowRight,
  FaCheckCircle,
  FaLayerGroup,
} from "react-icons/fa";

import { motion, useReducedMotion } from "framer-motion";

const services = [
  {
    icon: <FaSyncAlt />,
    title: "Regular Updates",
    description:
      "Keep your website updated with the latest features, plugins, frameworks, and security patches.",
    features: ["Software Updates", "Plugin Updates", "Security Patches"],
    code: "MNT-01-UPD",
    number: "01",
    type: "Updates",
  },
  {
    icon: <FaBug />,
    title: "Bug Fixes",
    description:
      "Quickly identify and resolve technical issues to ensure your website runs smoothly.",
    features: ["Error Fixing", "Issue Resolution", "Code Debugging"],
    code: "MNT-02-BUG",
    number: "02",
    type: "Bug Fixes",
  },
  {
    icon: <FaShieldAlt />,
    title: "Security Monitoring",
    description:
      "Protect your website against malware, vulnerabilities, and unauthorized access.",
    features: ["Malware Checks", "Threat Monitoring", "Access Protection"],
    code: "MNT-03-SEC",
    number: "03",
    type: "Security",
  },
  {
    icon: <FaDatabase />,
    title: "Backup & Recovery",
    description:
      "Automatic backups and reliable recovery solutions to keep your business data safe.",
    features: ["Data Backups", "File Recovery", "Database Protection"],
    code: "MNT-04-BAK",
    number: "04",
    type: "Backup",
  },
  {
    icon: <FaChartLine />,
    title: "Performance Optimization",
    description:
      "Improve loading speed, optimize resources, and ensure a seamless user experience.",
    features: ["Speed Optimization", "Resource Management", "Performance Checks"],
    code: "MNT-05-PER",
    number: "05",
    type: "Performance",
  },
  {
    icon: <FaHeadset />,
    title: "Technical Support",
    description:
      "Dedicated maintenance support whenever you need updates, fixes, or technical assistance.",
    features: ["Technical Assistance", "Website Fixes", "Ongoing Support"],
    code: "MNT-06-SUP",
    number: "06",
    type: "Support",
  },
];

const MaintenanceServices = () => {
  const shouldReduceMotion = useReducedMotion();

  const viewport = {
    once: true,
    amount: 0.15,
  };

  return (
    <section className="relative overflow-hidden bg-[#22233b] px-5 py-16 sm:px-8 md:py-20">

      <style>{`
        @keyframes maintenanceGrid {
          from {
            background-position: 0 0;
          }
          to {
            background-position: 0 40px;
          }
        }

        @keyframes maintenanceGlow {
          0%, 100% {
            filter: drop-shadow(0 0 3px rgba(239,109,88,0.3));
          }
          50% {
            filter: drop-shadow(0 0 8px rgba(239,109,88,0.65));
          }
        }

        .maintenance-grid {
          background-image:
            linear-gradient(rgba(239,109,88,0.09) 1px, transparent 1px),
            linear-gradient(90deg, rgba(239,109,88,0.09) 1px, transparent 1px);
          background-size: 24px 24px;
          animation: maintenanceGrid 12s linear infinite;
        }

        .maintenance-ticket {
          transform-style: preserve-3d;
          transition:
            transform 0.5s cubic-bezier(.23,1,.32,1),
            box-shadow 0.5s ease,
            border-color 0.4s ease;
        }

        .maintenance-ticket:hover {
          transform: translateY(-7px) rotateX(2deg);
          border-color: rgba(239,109,88,0.75);
          box-shadow:
            0 20px 40px rgba(0,0,0,0.3),
            0 0 20px rgba(239,109,88,0.12);
        }

        .maintenance-ticket::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: inherit;
          background: linear-gradient(
            110deg,
            transparent 30%,
            rgba(255,255,255,0.08) 45%,
            rgba(243,209,191,0.16) 50%,
            rgba(255,255,255,0.08) 55%,
            transparent 70%
          );
          background-size: 250% 100%;
          background-position: 100% 0;
          transition: background-position 0.8s ease;
          z-index: 5;
        }

        .maintenance-ticket:hover::after {
          background-position: -100% 0;
        }

        .maintenance-barcode {
          background: repeating-linear-gradient(
            90deg,
            #F3D1BF 0px,
            #F3D1BF 2px,
            transparent 2px,
            transparent 4px,
            #F3D1BF 4px,
            #F3D1BF 5px,
            transparent 5px,
            transparent 8px,
            #F3D1BF 8px,
            #F3D1BF 11px,
            transparent 11px,
            transparent 14px
          );
        }

        .maintenance-cutout {
          position: absolute;
          width: 25px;
          height: 25px;
          border-radius: 50%;
          background: #22233b;
          z-index: 3;
        }

        @media (prefers-reduced-motion: reduce) {
          .maintenance-grid {
            animation: none;
          }

          .maintenance-ticket,
          .maintenance-ticket::after {
            transition: none;
          }
        }
      `}</style>

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#EF6D58]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#F3D1BF]/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 30,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
        >

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/30 bg-[#EF6D58]/10 px-5 py-2">

            <FaLayerGroup className="text-[#EF6D58]" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#F3D1BF]">
              Maintenance Services
            </span>

          </div>

          <h2 className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
            Website{" "}
            <span className="text-[#EF6D58]">Maintenance</span>
            <br className="hidden sm:block" />
            Services
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base md:leading-8">
            We take care of everything behind the scenes to keep your
            website secure, updated, fast and running smoothly.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-[#EF6D58] to-[#F3D1BF]" />

        </motion.div>


        {/* Ticket Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {services.map((service, index) => (

            <motion.div
              key={service.code}
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 35,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : (index % 3) * 0.1,
                ease: "easeOut",
              }}
              className="min-w-0"
            >

              <div className="group relative h-full [perspective:1000px]">

                <div className="maintenance-ticket relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#505273] bg-[#2D2F4B] shadow-[0_15px_30px_rgba(0,0,0,0.2)]">

                  {/* Main Ticket */}
                  <div className="relative flex flex-1 flex-col overflow-hidden p-5 sm:p-6">

                    {/* Animated Grid */}
                    <div className="maintenance-grid pointer-events-none absolute inset-0 opacity-60" />

                    {/* Glow */}
                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#EF6D58]/10 blur-3xl transition duration-500 group-hover:bg-[#EF6D58]/20" />

                    <div className="relative z-10 flex flex-1 flex-col">

                      {/* Header */}
                      <div className="mb-5 flex items-center justify-between gap-2">

                        <div className="flex items-center gap-2">

                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EF6D58] text-white shadow-lg shadow-[#EF6D58]/20">
                            <FaLayerGroup className="text-xs" />
                          </div>

                          <span className="text-sm font-black tracking-tight text-white">
                            webSTWK
                          </span>

                        </div>

                        <span className="rounded-full border border-[#EF6D58]/50 bg-[#EF6D58]/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[1.5px] text-[#EF6D58]">
                          {service.type}
                        </span>

                      </div>


                      {/* Title */}
                      <div className="mb-2">

                        <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[2.5px] text-[#EF6D58]">
                          Website Care / {service.number}
                        </span>

                        <div className="flex items-start justify-between gap-3">

                          <h3 className="max-w-[220px] text-xl font-extrabold leading-tight text-white sm:text-2xl">
                            {service.title}
                          </h3>

                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EF6D58]/30 bg-[#EF6D58]/10 text-lg text-[#EF6D58] transition duration-500 group-hover:rotate-6 group-hover:scale-110"
                            style={
                              shouldReduceMotion
                                ? {}
                                : {
                                    animation:
                                      "maintenanceGlow 3s ease-in-out infinite",
                                  }
                            }
                          >
                            {service.icon}
                          </div>

                        </div>

                      </div>


                      {/* Description */}
                      <p className="mb-5 mt-2 min-h-[60px] text-sm leading-6 text-gray-400">
                        {service.description}
                      </p>


                      {/* Details */}
                      <div className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-dashed border-white/15 pt-4">

                        <div>
                          <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[2px] text-gray-500">
                            Service
                          </span>

                          <span className="text-xs font-bold text-[#F3D1BF]">
                            Website Care
                          </span>
                        </div>

                        <div>
                          <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[2px] text-gray-500">
                            Priority
                          </span>

                          <span className="text-xs font-bold text-[#F3D1BF]">
                            Quality First
                          </span>
                        </div>

                      </div>


                      {/* Features */}
                      <div className="mt-5 space-y-2.5">

                        {service.features.map((feature) => (

                          <div
                            key={feature}
                            className="flex items-center gap-3 text-sm text-gray-300"
                          >

                            <FaCheckCircle className="shrink-0 text-sm text-[#EF6D58]" />

                            <span>{feature}</span>

                          </div>

                        ))}

                      </div>

                    </div>

                  </div>


                  {/* Perforation */}
                  <div className="relative flex h-0 items-center">

                    <div className="maintenance-cutout -left-[13px] -translate-y-1/2" />

                    <div className="maintenance-cutout -right-[13px] -translate-y-1/2" />

                    <div className="mx-5 w-full border-t-2 border-dashed border-white/20" />

                  </div>


                  {/* Footer Stub */}
                  <div className="relative flex items-center justify-between gap-3 bg-[#252740] px-5 py-4 sm:px-6">

                    <div className="min-w-0">

                      <span className="mb-1.5 block text-[9px] font-semibold uppercase tracking-[2px] text-gray-500">
                        Maintenance Category
                      </span>

                      <div className="mb-2 font-mono text-[10px] font-bold tracking-[1.5px] text-[#F3D1BF]">
                        {service.code}
                      </div>

                      <Link
                        to="/contact"
                        className="group/link inline-flex items-center gap-2 text-sm font-bold text-[#EF6D58] transition-colors hover:text-white"
                      >
                        Get This Service

                        <FaArrowRight className="text-xs transition-transform duration-300 group-hover/link:translate-x-1" />

                      </Link>

                    </div>


                    {/* Barcode */}
                    <div className="flex shrink-0 flex-col items-center gap-2">

                      <div className="maintenance-barcode h-8 w-16 opacity-80 sm:w-20" />

                      <span className="text-[9px] font-bold tracking-[2px] text-gray-500">
                        {service.number}
                      </span>

                    </div>

                  </div>


                  {/* Number Watermark */}
                  <div className="pointer-events-none absolute right-4 top-20 select-none text-6xl font-black text-white/[0.025]">
                    {service.number}
                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>


        {/* Bottom CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center md:mt-16"
        >

          <p className="mb-5 text-sm text-gray-400 sm:text-base">
            Want to keep your website secure, fast and up to date?
          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-xl bg-[#EF6D58] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#EF6D58]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#F3D1BF] hover:text-[#22233b] sm:text-base"
          >

            Get Your Maintenance Plan

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />

          </Link>

        </motion.div>

      </div>

    </section>
  );
};

export default MaintenanceServices;