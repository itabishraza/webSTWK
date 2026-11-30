import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaLaptopCode,
  FaPaintBrush,
  FaTools,
  FaShoppingCart,
  FaUserTie,
  FaRocket,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Web Development",
    description:
      "Modern, fast and scalable websites built with the latest technologies.",
    features: [
      "Business Websites",
      "Custom Web Apps",
      "Responsive Design",
      "SEO Friendly",
    ],
    link: "/services/web-development",
  },
  {
    icon: <FaPaintBrush />,
    title: "Website Redesign",
    description:
      "Give your existing website a modern look and improved performance.",
    features: [
      "Modern UI/UX",
      "Mobile Friendly",
      "Performance Boost",
      "Better Conversion",
    ],
    link: "/services/website-redesign",
  },
  {
    icon: <FaTools />,
    title: "Website Maintenance",
    description:
      "Keep your website secure, updated and running smoothly all year.",
    features: [
      "Bug Fixes",
      "Security Updates",
      "Backups",
      "Ongoing Support",
    ],
    link: "/services/website-maintenance",
  },
  {
    icon: <FaShoppingCart />,
    title: "E-Commerce Development",
    description:
      "Powerful online stores with smooth shopping experiences and secure payment integration.",
    features: [
      "Shopping Cart",
      "Payment Gateway",
      "Admin Dashboard",
      "Inventory",
    ],
    link: "/services/ecommerce-development",
  },
  {
    icon: <FaUserTie />,
    title: "Portfolio Websites",
    description:
      "Professional portfolios for developers, freelancers and creators.",
    features: [
      "Modern Design",
      "Fast Loading",
      "SEO Ready",
      "Personal Branding",
    ],
    link: "/services/portfolio-website",
  },
  {
    icon: <FaRocket />,
    title: "Landing Pages",
    description:
      "High-converting landing pages that help businesses generate leads and sales.",
    features: [
      "Marketing Pages",
      "Lead Generation",
      "Fast Speed",
      "Mobile Optimized",
    ],
    link: "/services/landing-page",
  },
];

const ServicesGrid = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] py-16 sm:py-20 md:py-24 px-5 sm:px-6 md:px-10">

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EF6D58]/20 text-[#EF6D58] uppercase tracking-[2px] text-[11px] sm:text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-[#EF6D58] animate-pulse" />
            Our Services
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#391400] leading-tight">
            Digital Solutions
            <br />
            <span className="text-[#EF6D58]">
              Designed For Growth
            </span>
          </h2>

          <p className="mt-5 text-[#6B4F45] text-sm sm:text-base md:text-lg leading-7 md:leading-8">
            We build modern websites and web applications that help
            businesses grow, generate leads and create memorable
            digital experiences.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7 md:gap-8">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 55,
                scale: shouldReduceMotion ? 1 : 0.96,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="service-parent"
            >

              <div className="service-card">

                {/* Decorative Glass Circles */}
                <div className="service-logo">
                  <span className="service-circle circle-one" />
                  <span className="service-circle circle-two" />
                  <span className="service-circle circle-three" />
                  <span className="service-circle circle-four" />

                  <span className="service-circle circle-five">
                    {service.icon}
                  </span>
                </div>

                {/* Card Content */}
                <div className="service-content">

                  {/* Top Row */}
                  <div className="flex items-center justify-between mb-7">

                    <span className="text-[#6B4F45]/60 text-xs font-bold tracking-[2px]">
                      WEBSTWK / 0{index + 1}
                    </span>

                    <div className="service-icon">
                      {service.icon}
                    </div>

                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#391400] leading-snug">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#6B4F45] text-sm leading-7 mt-3 min-h-[70px]">
                    {service.description}
                  </p>

                  {/* Divider */}
                  <div className="service-divider" />

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-x-3 gap-y-4 mt-5">

                    {service.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-[#391400] text-xs sm:text-sm"
                      >
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#EF6D58]/10 flex items-center justify-center">
                          <FaCheck className="text-[9px] text-[#EF6D58]" />
                        </span>

                        <span>{feature}</span>
                      </div>
                    ))}

                  </div>

                </div>

                {/* Bottom Link */}
                <div className="service-bottom">
                  <Link
                    to={service.link}
                    className="service-link"
                  >
                    <span>Explore Service</span>

                    <span className="service-arrow">
                      <FaArrowRight />
                    </span>
                  </Link>
                </div>

              </div>

            </motion.div>
          ))}

        </div>
      </div>

      {/* Card Styling */}
      <style>{`

        .service-parent {
          width: 100%;
          min-width: 0;
          perspective: 1100px;
        }

        .service-card {
          position: relative;
          isolation: isolate;
          width: 100%;
          min-height: 390px;
          height: 100%;
          overflow: hidden;
          border-radius: 28px;

          /* Mostly White Card */
          background: linear-gradient(
            145deg,
            #ffffff 0%,
            #ffffff 75%,
            #fff7f3 100%
          );

          border: 1px solid rgba(239,109,88,0.12);

          box-shadow:
            0 12px 30px rgba(57,20,0,0.07),
            0 3px 8px rgba(57,20,0,0.04);

          transform-style: preserve-3d;

          transition:
            transform 0.5s ease,
            box-shadow 0.5s ease,
            border-color 0.4s ease;
        }

        /* Subtle Glass Layer */

        .service-card::before {
          content: "";
          position: absolute;
          width: 180px;
          height: 180px;
          top: -95px;
          right: -75px;
          border-radius: 50%;

          background: rgba(239,109,88,0.09);
          filter: blur(15px);

          z-index: -1;
          transition: transform 0.5s ease;
        }

        .service-card::after {
          content: "";
          position: absolute;
          inset: 7px;
          border: 1px solid rgba(239,109,88,0.09);
          border-radius: 22px;
          pointer-events: none;
          z-index: -1;
        }

        /* Decorative Circles */

        .service-logo {
          position: absolute;
          top: 0;
          right: 0;
          width: 175px;
          height: 175px;
          transform-style: preserve-3d;
          pointer-events: none;
          z-index: 0;
        }

        .service-circle {
          position: absolute;
          top: 0;
          right: 0;
          display: block;
          aspect-ratio: 1;
          border-radius: 50%;

          background: rgba(239,109,88,0.055);
          border: 1px solid rgba(239,109,88,0.08);

          transition: all 0.5s ease;
        }

        .circle-one {
          width: 170px;
          top: -5px;
          right: -5px;
        }

        .circle-two {
          width: 135px;
          top: 8px;
          right: 8px;
        }

        .circle-three {
          width: 100px;
          top: 18px;
          right: 18px;
        }

        .circle-four {
          width: 70px;
          top: 28px;
          right: 28px;
        }

        .circle-five {
          width: 43px;
          top: 41px;
          right: 41px;

          display: grid;
          place-items: center;

          color: white;
          font-size: 16px;

          background: #EF6D58;
          box-shadow: 0 5px 15px rgba(239,109,88,0.25);
        }

        /* Content */

        .service-content {
          position: relative;
          z-index: 2;
          padding: 27px 27px 85px;
          transform: translateZ(25px);
        }

        .service-icon {
          width: 48px;
          height: 48px;
          border-radius: 15px;

          display: flex;
          align-items: center;
          justify-content: center;

          color: #EF6D58;
          font-size: 21px;

          background: #fff1eb;
          border: 1px solid rgba(239,109,88,0.12);

          box-shadow: 0 5px 15px rgba(57,20,0,0.05);

          transition: all 0.4s ease;
        }

        .service-divider {
          width: 100%;
          height: 1px;
          margin-top: 24px;

          background: linear-gradient(
            to right,
            rgba(239,109,88,0.35),
            rgba(57,20,0,0.05)
          );
        }

        /* Bottom Link */

        .service-bottom {
          position: absolute;
          left: 27px;
          right: 27px;
          bottom: 20px;

          z-index: 3;
          transform: translateZ(30px);
        }

        .service-link {
          display: flex;
          align-items: center;
          justify-content: space-between;

          color: #EF6D58;
          font-size: 14px;
          font-weight: 700;

          transition: color 0.3s ease;
        }

        .service-arrow {
          width: 35px;
          height: 35px;
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          color: white;
          background: #EF6D58;

          transition: all 0.3s ease;
        }

        /* Hover Effects */

        @media (hover: hover) and (pointer: fine) {

          .service-parent:hover .service-card {
            transform: rotate3d(1, 1, 0, 5deg) translateY(-8px);

            border-color: rgba(239,109,88,0.4);

            box-shadow:
              0 25px 45px rgba(57,20,0,0.13),
              0 8px 18px rgba(239,109,88,0.09);
          }

          .service-parent:hover .service-card::before {
            transform: scale(1.5);
          }

          .service-parent:hover .circle-two {
            transform: translate3d(0, 0, 35px);
            background: rgba(239,109,88,0.09);
          }

          .service-parent:hover .circle-three {
            transform: translate3d(0, 0, 55px);
            background: rgba(239,109,88,0.12);
          }

          .service-parent:hover .circle-four {
            transform: translate3d(0, 0, 75px);
            background: rgba(239,109,88,0.16);
          }

          .service-parent:hover .circle-five {
            transform: translate3d(0, 0, 95px);
          }

          .service-parent:hover .service-icon {
            transform: rotate(-8deg) scale(1.08);
            background: #EF6D58;
            color: white;
          }

          .service-parent:hover .service-arrow {
            background: #22233b;
            transform: translateX(3px);
          }

        }

        /* Tablet */

        @media (max-width: 1024px) {

          .service-card {
            min-height: 390px;
          }

          .service-content {
            padding: 25px 23px 85px;
          }

          .service-bottom {
            left: 23px;
            right: 23px;
          }

        }

        /* Mobile */

        @media (max-width: 640px) {

          .service-card {
            min-height: 365px;
            border-radius: 24px;
          }

          .service-content {
            padding: 23px 21px 80px;
          }

          .service-logo {
            transform: scale(0.85);
            transform-origin: top right;
          }

          .service-content p {
            min-height: auto;
          }

          .service-bottom {
            left: 21px;
            right: 21px;
            bottom: 17px;
          }

        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .service-card,
          .service-circle,
          .service-icon,
          .service-arrow {
            transition: none !important;
          }
        }

      `}</style>

    </section>
  );
};

export default ServicesGrid;