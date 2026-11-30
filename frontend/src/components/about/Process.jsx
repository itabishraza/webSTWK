import React, { useEffect, useRef, useState } from "react";
import {
  FaSearch,
  FaClipboardList,
  FaPalette,
  FaCode,
  FaRocket,
  FaArrowRight,
} from "react-icons/fa";

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    subtitle: "Understanding Your Vision",
    desc: "We understand your business, goals and target audience before starting the project. This helps us create the right strategy for your brand.",
    icon: <FaSearch />,
  },
  {
    number: "02",
    title: "Planning",
    subtitle: "Building The Foundation",
    desc: "We prepare a complete roadmap including project structure, wireframes, essential features and the right technologies.",
    icon: <FaClipboardList />,
  },
  {
    number: "03",
    title: "Design",
    subtitle: "Creating The Experience",
    desc: "We design modern and visually engaging interfaces that reflect your brand identity and deliver an excellent user experience.",
    icon: <FaPalette />,
  },
  {
    number: "04",
    title: "Development",
    subtitle: "Turning Ideas Into Reality",
    desc: "Our development process focuses on clean code, responsive layouts, smooth functionality and scalable architecture.",
    icon: <FaCode />,
  },
  {
    number: "05",
    title: "Launch",
    subtitle: "Ready To Go Live",
    desc: "After testing and optimization, we launch your website and provide ongoing assistance to keep everything running smoothly.",
    icon: <FaRocket />,
  },
];

const Process = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F3D1BF] px-5 py-16 sm:px-6 md:px-10 md:py-20 lg:py-24"
    >
      {/* Background Decorations */}
      <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[#EF6D58]/10 blur-[100px]" />

      <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#22233b]/[0.06] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <div
          className={`mx-auto mb-14 max-w-3xl text-center md:mb-20 ${
            isVisible ? "process-heading-visible" : "process-hidden"
          }`}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/25 bg-white/40 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#EF6D58] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#EF6D58] animate-pulse" />
            Our Process
          </span>

          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.15] text-[#391400]">
            How We Build
            <br />
            <span className="text-[#EF6D58]">Your Website</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#6B4F45] sm:text-base md:leading-8">
            Every great website starts with a clear process. From the first
            conversation to the final launch, we make every step simple,
            transparent and focused on your success.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Desktop Center Line */}
          <div className="process-center-line absolute bottom-0 left-1/2 top-0 hidden w-[2px] -translate-x-1/2 lg:block" />

          {/* Mobile Timeline Line */}
          <div className="absolute bottom-5 left-[21px] top-5 w-[2px] bg-[#EF6D58]/25 sm:left-[25px] lg:hidden" />

          <div className="space-y-8 sm:space-y-10 lg:space-y-12">
            {processSteps.map((step, index) => (
              <div
                key={step.number}
                className={`process-row relative flex flex-col items-start lg:flex-row lg:items-center ${
                  index % 2 !== 0 ? "lg:flex-row-reverse" : ""
                } ${
                  isVisible ? "process-row-visible" : "process-hidden"
                }`}
                style={{ animationDelay: `${0.15 + index * 0.15}s` }}
              >

                {/* Card */}
                <div className="w-full pl-14 sm:pl-16 lg:w-[calc(50%-40px)] lg:pl-0">

                  <div className="process-card">
                    <div className="process-card-inner">

                      {/* Card Top */}
                      <div className="flex items-center justify-between gap-3">

                        <div className="process-icon">
                          {step.icon}
                        </div>

                        <span className="process-card-number">
                          {step.number}
                        </span>

                      </div>

                      {/* Card Content */}
                      <div className="relative z-10 mt-6">

                        <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#EF6D58] sm:text-xs">
                          {step.subtitle}
                        </span>

                        <h3 className="mt-2 text-xl font-bold text-[#391400] sm:text-2xl">
                          {step.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[#6B4F45] sm:text-base">
                          {step.desc}
                        </p>

                      </div>

                      {/* Bottom Accent */}
                      <div className="mt-6 flex items-center justify-between border-t border-[#391400]/10 pt-4">

                        <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#8D7165]">
                          Step {step.number}
                        </span>

                        <span className="process-arrow">
                          <FaArrowRight />
                        </span>

                      </div>

                    </div>
                  </div>

                </div>

                {/* Timeline Circle */}
                <div className="absolute left-0 top-7 z-20 flex h-[44px] w-[44px] items-center justify-center rounded-full border-[5px] border-[#F3D1BF] bg-[#22233b] text-xs font-bold text-white shadow-lg sm:h-[52px] sm:w-[52px] sm:text-sm lg:static lg:mx-auto lg:h-[60px] lg:w-[60px] lg:shrink-0">
                  {step.number}
                </div>

                {/* Empty Side */}
                <div className="hidden w-[calc(50%-40px)] lg:block" />

              </div>
            ))}
          </div>

        </div>

        {/* Bottom Note */}
        <div
          className={`mt-14 text-center md:mt-20 ${
            isVisible ? "process-heading-visible" : "process-hidden"
          }`}
        >
          <p className="text-sm font-medium text-[#6B4F45] sm:text-base">
            Have a project in mind?
            <a
              href="/contact"
              className="ml-2 inline-flex items-center gap-2 font-bold text-[#EF6D58] transition-colors hover:text-[#391400]"
            >
              Let's discuss it
              <FaArrowRight className="text-xs" />
            </a>
          </p>
        </div>

      </div>

      {/* CSS Animations */}
      <style>{`

        /* Initial State */
        .process-hidden {
          opacity: 0;
        }

        /* Heading Animation */
        .process-heading-visible {
          animation: processFadeUp 0.8s ease forwards;
        }

        /* Timeline Line */
        .process-center-line {
          background: linear-gradient(
            to bottom,
            transparent,
            rgba(239, 109, 88, 0.5) 10%,
            rgba(239, 109, 88, 0.5) 90%,
            transparent
          );
        }

        /* Timeline Cards */
        .process-row-visible {
          animation: processFadeUp 0.8s ease forwards;
        }

        /* Card Wrapper - Gradient Border */
        .process-card {
          width: 100%;
          padding: 2px;
          border-radius: 22px;
          background: linear-gradient(
            135deg,
            rgba(239, 109, 88, 0.25),
            rgba(255, 255, 255, 0.7),
            rgba(34, 35, 59, 0.18)
          );
          transition:
            transform 0.4s ease,
            box-shadow 0.4s ease,
            background 0.4s ease;
          box-shadow: 0 8px 25px rgba(57, 20, 0, 0.06);
        }

        /* Inner Card */
        .process-card-inner {
          position: relative;
          height: 100%;
          overflow: hidden;
          border-radius: 20px;
          padding: 24px 22px;
          background: linear-gradient(
            145deg,
            #fffaf6 0%,
            #fff 100%
          );
          transition:
            transform 0.3s ease,
            border-radius 0.3s ease;
        }

        /* Subtle Background Decoration */
        .process-card-inner::before {
          content: "";
          position: absolute;
          top: -70px;
          right: -70px;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          background: rgba(239, 109, 88, 0.045);
          transition: transform 0.5s ease;
        }

        /* Card Icon */
        .process-icon {
          position: relative;
          z-index: 2;
          display: flex;
          width: 48px;
          height: 48px;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: rgba(239, 109, 88, 0.1);
          color: #EF6D58;
          font-size: 19px;
          transition:
            transform 0.4s ease,
            background 0.4s ease,
            color 0.4s ease;
        }

        /* Number */
        .process-card-number {
          color: rgba(57, 20, 0, 0.08);
          font-size: 42px;
          font-weight: 800;
          line-height: 1;
          transition: color 0.4s ease;
        }

        /* Arrow */
        .process-arrow {
          display: flex;
          height: 32px;
          width: 32px;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(239, 109, 88, 0.1);
          color: #EF6D58;
          font-size: 12px;
          transition:
            transform 0.3s ease,
            background 0.3s ease,
            color 0.3s ease;
        }

        /* Hover Animation */
        .process-card:hover {
          background: linear-gradient(
            135deg,
            #EF6D58 0%,
            #f4a08e 45%,
            #22233b 100%
          );
          transform: translateY(-5px);
          box-shadow: 0 18px 35px rgba(57, 20, 0, 0.13);
        }

        .process-card:hover .process-card-inner {
          transform: scale(0.985);
          border-radius: 19px;
        }

        .process-card:hover .process-card-inner::before {
          transform: scale(1.5);
        }

        .process-card:hover .process-icon {
          transform: translateY(-3px) rotate(-5deg);
          background: #EF6D58;
          color: white;
        }

        .process-card:hover .process-card-number {
          color: rgba(239, 109, 88, 0.2);
        }

        .process-card:hover .process-arrow {
          transform: translateX(4px);
          background: #EF6D58;
          color: white;
        }

        /* Entry Animation */
        @keyframes processFadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Mobile */
        @media (max-width: 640px) {
          .process-card-inner {
            padding: 21px 18px;
          }

          .process-card-number {
            font-size: 36px;
          }

          .process-icon {
            width: 44px;
            height: 44px;
          }
        }

        /* Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          .process-heading-visible,
          .process-row-visible {
            animation: none !important;
            opacity: 1;
            transform: none;
          }

          .process-card,
          .process-card-inner,
          .process-card-inner::before,
          .process-icon,
          .process-arrow {
            transition: none !important;
          }
        }

      `}</style>
    </section>
  );
};

export default Process;