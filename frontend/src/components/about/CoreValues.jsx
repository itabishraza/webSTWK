import React from "react";
import {
  FaUsers,
  FaRocket,
  FaCode,
  FaHandshake,
} from "react-icons/fa";

const CoreValues = () => {
  const values = [
    {
      icon: <FaUsers />,
      number: "01",
      title: "Client First",
      description:
        "Every project starts with understanding your goals. We build solutions that solve real business problems.",
      tag: "Your Goals, Our Priority",
      code: "CLIENT-FIRST",
    },
    {
      icon: <FaRocket />,
      number: "02",
      title: "Innovation",
      description:
        "We use modern technologies and creative thinking to build websites that stand out from the competition.",
      tag: "Think Beyond Limits",
      code: "INNOVATION",
    },
    {
      icon: <FaCode />,
      number: "03",
      title: "Clean Development",
      description:
        "Writing scalable, maintainable and secure code is our priority for long-term success.",
      tag: "Built For The Future",
      code: "CLEAN-CODE",
    },
    {
      icon: <FaHandshake />,
      number: "04",
      title: "Trust & Support",
      description:
        "We believe in long-term relationships by providing reliable support even after project delivery.",
      tag: "Growing Together",
      code: "TRUST-SUPPORT",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] py-16 md:py-24 px-5 sm:px-6 md:px-10">

      <style>{`
        .core-ticket {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: #22233b;
          border-radius: 18px;
          box-shadow: 0 12px 30px rgba(34, 35, 59, 0.16);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .core-ticket:hover {
          transform: translateY(-9px);
          box-shadow: 0 22px 40px rgba(34, 35, 59, 0.24);
        }

        /* Holographic shine */
        .core-ticket::before {
          content: "";
          position: absolute;
          inset: -50%;
          z-index: -1;
          opacity: 0;
          background: linear-gradient(
            115deg,
            transparent 35%,
            rgba(239, 109, 88, 0.20) 45%,
            rgba(243, 209, 191, 0.17) 50%,
            rgba(239, 109, 88, 0.20) 55%,
            transparent 65%
          );
          transform: translateX(-70%);
          transition: opacity 0.4s ease;
          pointer-events: none;
        }

        .core-ticket:hover::before {
          opacity: 1;
          animation: coreShine 2.2s ease-in-out infinite;
        }

        @keyframes coreShine {
          0% {
            transform: translateX(-70%);
          }
          100% {
            transform: translateX(70%);
          }
        }

        /* Ticket cutouts */
        .core-ticket::after {
          content: "";
          position: absolute;
          top: 50%;
          right: -13px;
          transform: translateY(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #F3D1BF;
        }

        .ticket-top-cutout {
          position: absolute;
          top: -13px;
          left: 50%;
          transform: translateX(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #F3D1BF;
        }

        .ticket-bottom-cutout {
          position: absolute;
          bottom: -13px;
          left: 50%;
          transform: translateX(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #F3D1BF;
        }

        .ticket-divider {
          border-top: 2px dashed rgba(243, 209, 191, 0.28);
        }

        .ticket-icon {
          transition: transform 0.4s ease;
        }

        .core-ticket:hover .ticket-icon {
          transform: rotate(-8deg) scale(1.08);
        }

        .ticket-barcode {
          height: 32px;
          width: 76px;
          background: repeating-linear-gradient(
            90deg,
            #F3D1BF 0px,
            #F3D1BF 2px,
            transparent 2px,
            transparent 4px,
            #F3D1BF 4px,
            #F3D1BF 5px,
            transparent 5px,
            transparent 8px
          );
          opacity: 0.75;
        }

        @media (prefers-reduced-motion: reduce) {
          .core-ticket,
          .ticket-icon {
            transition: none;
          }

          .core-ticket:hover {
            transform: none;
          }

          .core-ticket:hover::before {
            animation: none;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">

          <p className="uppercase tracking-[3px] md:tracking-[5px] text-[#EF6D58] text-xs sm:text-sm mb-4 font-semibold">
            Core Values
          </p>

          <h2 className="text-[#391400] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            What Drives
            <br />
            <span className="text-[#EF6D58]">webSTWK</span>
          </h2>

          <p className="text-[#6B4F45] mt-5 md:mt-6 leading-7 md:leading-8 text-base md:text-lg px-2">
            Our values shape every website we build. We focus on
            quality, innovation, transparency, and creating digital
            experiences that help businesses grow.
          </p>

        </div>

        {/* Ticket Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-7">

          {values.map((value) => (
            <div
              key={value.number}
              className="core-ticket min-h-[350px] sm:min-h-[370px] flex flex-col"
            >

              {/* Ticket Cutouts */}
              <div className="ticket-top-cutout" />
              <div className="ticket-bottom-cutout" />

              {/* Ticket Header */}
              <div className="flex items-center justify-between px-6 sm:px-7 pt-9 pb-5">

                <span className="text-[#F3D1BF]/50 text-xs uppercase tracking-[2px] font-semibold">
                  webSTWK
                </span>

                <span className="text-[#EF6D58] text-sm font-bold tracking-widest">
                  #{value.number}
                </span>

              </div>

              {/* Ticket Body */}
              <div className="px-6 sm:px-7 flex-1">

                {/* Icon */}
                <div className="ticket-icon w-14 h-14 rounded-xl bg-[#EF6D58] text-white flex items-center justify-center text-2xl mb-6 shadow-lg shadow-[#EF6D58]/20">
                  {value.icon}
                </div>

                {/* Title */}
                <h3 className="text-white text-xl md:text-2xl font-bold mb-3">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="text-[#F3D1BF]/75 text-sm leading-7">
                  {value.description}
                </p>

              </div>

              {/* Dashed Divider */}
              <div className="ticket-divider mx-6 sm:mx-7 mt-6" />

              {/* Ticket Footer */}
              <div className="px-6 sm:px-7 py-5 flex items-center justify-between gap-3">

                <div className="min-w-0">

                  <p className="text-[#F3D1BF]/40 text-[10px] uppercase tracking-[2px] mb-1">
                    Our Promise
                  </p>

                  <p className="text-[#F3D1BF] text-xs font-semibold tracking-wide">
                    {value.tag}
                  </p>

                  <p className="text-[#F3D1BF]/35 text-[9px] mt-2 tracking-[1.5px]">
                    {value.code}
                  </p>

                </div>

                {/* Barcode */}
                <div className="shrink-0 text-right">

                  <div className="ticket-barcode mb-1" />

                  <span className="text-[#F3D1BF]/40 text-[8px] tracking-[2px]">
                    WEBSTWK
                  </span>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Bottom Text */}
        <div className="text-center mt-12 md:mt-16">

          <p className="text-[#6B4F45] text-sm md:text-base">
            <span className="font-bold text-[#391400]">webSTWK</span>
            {" "}— Building with purpose. Delivering with passion.
          </p>

        </div>

      </div>
    </section>
  );
};

export default CoreValues;