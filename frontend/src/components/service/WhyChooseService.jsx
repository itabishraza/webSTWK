import React from "react";
import {
  FaBolt,
  FaMobileAlt,
  FaSearch,
  FaShieldAlt,
  FaHeadset,
  FaRocket,
} from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";

const features = [
  {
    icon: <FaBolt />,
    title: "Fast Performance",
    description:
      "Lightning-fast websites optimized for speed, smooth performance, and better user experience.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Fully Responsive",
    description:
      "Your website will look perfect on desktop, tablet, and every mobile device.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Friendly",
    description:
      "Built with clean code and best SEO practices to improve your online visibility.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Development",
    description:
      "Strong authentication, secure APIs, and industry-standard coding practices.",
  },
  {
    icon: <FaHeadset />,
    title: "Ongoing Support",
    description:
      "Even after launch, we're here for updates, maintenance, and technical support.",
  },
  {
    icon: <FaRocket />,
    title: "Scalable Solutions",
    description:
      "Websites designed to grow with your business and handle future expansion.",
  },
];

const WhyChooseService = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] py-16 sm:py-20 md:py-24 px-5 sm:px-6 md:px-10">

      {/* Background Decoration */}
      <div className="absolute top-0 left-[-100px] w-72 h-72 bg-white/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-[-100px] w-80 h-80 bg-[#EF6D58]/10 blur-[110px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="uppercase tracking-[3px] sm:tracking-[4px] text-[#EF6D58] text-xs sm:text-sm mb-3 font-semibold">
            Why Choose webSTWK
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#391400] leading-tight">
            More Than Just
            <br className="hidden sm:block" />
            Development
          </h2>

          <p className="text-[#6B4F45] mt-5 max-w-3xl mx-auto leading-7 sm:leading-8 text-sm sm:text-base">
            At webSTWK, we don't just build websites—we create digital
            experiences that help businesses attract customers, build trust,
            and grow online.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7 lg:gap-9">

          {features.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 50,
                scale: shouldReduceMotion ? 1 : 0.94,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -7,
                      transition: { duration: 0.3 },
                    }
              }
              className="feature-card"
            >

              {/* Outer Gradient Card */}
              <div className="feature-card-outer">

                {/* Inner White Card */}
                <div className="feature-card-inner group">

                  {/* Icon */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EF6D58] text-white flex items-center justify-center text-xl sm:text-2xl mb-6 shadow-lg shadow-[#EF6D58]/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#391400] mb-3 group-hover:text-[#EF6D58] transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#6B4F45] text-sm sm:text-base leading-7">
                    {item.description}
                  </p>

                  {/* Bottom Decoration */}
                  <div className="mt-7 flex items-center gap-2">
                    <span className="w-8 h-[3px] rounded-full bg-[#EF6D58] group-hover:w-14 transition-all duration-300" />
                    <span className="w-2 h-2 rounded-full bg-[#F3D1BF]" />
                    <span className="w-2 h-2 rounded-full bg-[#F3D1BF]" />
                  </div>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

      {/* Card Styling */}
      <style>{`

        .feature-card {
          width: 100%;
          min-width: 0;
          border-radius: 22px;
          padding: 3px;
          background: linear-gradient(
            163deg,
            #EF6D58 0%,
            #F3D1BF 48%,
            #22233b 100%
          );
          transition: box-shadow 0.35s ease;
        }

        .feature-card-outer {
          width: 100%;
          height: 100%;
          border-radius: 19px;
          background: transparent;
        }

        .feature-card-inner {
          width: 100%;
          height: 100%;
          min-height: 275px;
          padding: 30px;
          background: #ffffff;
          border-radius: 19px;
          transition:
            transform 0.25s ease,
            border-radius 0.25s ease;
        }

        .feature-card:hover {
          box-shadow: 0 0 30px 1px rgba(239, 109, 88, 0.30);
        }

        .feature-card:hover .feature-card-inner {
          transform: scale(0.985);
          border-radius: 19px;
        }

        @media (max-width: 640px) {
          .feature-card-inner {
            min-height: auto;
            padding: 25px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .feature-card,
          .feature-card-inner {
            transition: none !important;
          }
        }

      `}</style>

    </section>
  );
};

export default WhyChooseService;