import React, { useEffect, useRef, useState } from "react";
import {
  FaLaptopCode,
  FaMobileAlt,
  FaRocket,
  FaShieldAlt,
  FaSearch,
  FaHeadset,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const features = [
  {
    icon: <FaLaptopCode />,
    title: "Modern Development",
    desc: "Built with React, Node.js, Express and MongoDB using modern technologies.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Design",
    desc: "Seamless experiences across desktops, tablets and mobile devices.",
  },
  {
    icon: <FaRocket />,
    title: "Fast Performance",
    desc: "Optimized websites designed for faster loading and smooth interactions.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Friendly",
    desc: "Clean structure and optimized code to improve search engine visibility.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure & Reliable",
    desc: "Secure APIs, authentication and reliable development practices.",
  },
  {
    icon: <FaHeadset />,
    title: "Ongoing Support",
    desc: "Get assistance, maintenance and updates even after your website launches.",
  },
];

const benefits = [
  "Clean & Maintainable Code",
  "Business-Oriented Solutions",
  "Affordable Pricing",
];

const WhyChooseUs = () => {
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
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#22233b] px-5 py-16 sm:px-6 md:px-10 md:py-20 lg:py-24"
    >
      {/* Background Decorations */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-[#EF6D58]/[0.07] blur-[110px]" />
      <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#EF6D58]/[0.06] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <div
          className={`mx-auto mb-12 max-w-3xl text-center md:mb-16 ${
            isVisible ? "why-heading-visible" : "why-hidden"
          }`}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/20 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#EF6D58] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#EF6D58] animate-pulse" />
            Why Choose webSTWK
          </p>

          <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.15] text-white">
            More Than Just a{" "}
            <span className="text-[#EF6D58]">Website</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base md:leading-8">
            We combine creativity, technology and strategy to build digital
            experiences that help businesses grow, connect with customers
            and stand out online.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 xl:gap-20">

          {/* Left Content */}
          <div
            className={`lg:sticky lg:top-28 ${
              isVisible ? "why-left-visible" : "why-hidden"
            }`}
          >
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[3px] text-[#EF6D58]">
              What Makes Us Different
            </span>

            <h3 className="max-w-lg text-[clamp(1.8rem,3vw,2.7rem)] font-bold leading-tight text-white">
              Your Vision.
              <br />
              Our Expertise.
              <br />
              <span className="text-[#EF6D58]">Real Results.</span>
            </h3>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 sm:text-base md:leading-8">
              At webSTWK, we don't just build websites. We create digital
              experiences that help businesses attract customers, build
              trust and achieve their goals. Every project is designed
              around your unique business needs.
            </p>

            {/* Benefits */}
            <div className="mt-8 space-y-5">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit}
                  className={`flex items-center gap-4 ${
                    isVisible ? "why-benefit-visible" : "why-hidden"
                  }`}
                  style={{ animationDelay: `${0.5 + index * 0.15}s` }}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EF6D58]/20 bg-[#EF6D58]/10 text-[#EF6D58]">
                    <FaCheck className="text-sm" />
                  </span>

                  <p className="text-sm font-medium text-gray-200 sm:text-base">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-9">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-lg bg-[#EF6D58] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#e9614c] hover:shadow-xl"
              >
                Let's Work Together
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Feature Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {features.map((item, index) => (
              <div
                key={item.title}
                className={`why-3d-card ${
                  isVisible ? "why-card-visible" : "why-hidden"
                }`}
                style={{ animationDelay: `${0.2 + index * 0.12}s` }}
              >
                <div className="why-card-inner">

                  {/* Animated Circles */}
                  <div className="why-card-logo">
                    <span className="why-circle why-circle-1" />
                    <span className="why-circle why-circle-2" />
                    <span className="why-circle why-circle-3" />
                    <span className="why-circle why-circle-4" />

                    <span className="why-circle why-circle-5">
                      {item.icon}
                    </span>
                  </div>

                  {/* Glass Layer */}
                  <div className="why-card-glass" />

                  {/* Card Content */}
                  <div className="why-card-content">
                    <h4 className="text-lg font-semibold text-white sm:text-xl">
                      {item.title}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-gray-400">
                      {item.desc}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="why-card-bottom">
                    <span className="why-card-line" />
                    <span className="why-card-arrow">↗</span>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Animations & Card Styles */}
      <style>{`
        .why-hidden {
          opacity: 0;
        }

        .why-heading-visible {
          animation: whyFadeUp 0.8s ease forwards;
        }

        .why-left-visible {
          animation: whySlideLeft 0.8s ease forwards;
        }

        .why-benefit-visible {
          animation: whySlideLeft 0.6s ease forwards;
        }

        /* Card Wrapper */
        .why-3d-card {
          width: 100%;
          min-height: 235px;
          perspective: 1000px;
          opacity: 0;
        }

        /* Main Card */
        .why-card-inner {
          position: relative;
          min-height: 235px;
          height: 100%;
          overflow: hidden;
          border-radius: 22px;
          padding: 25px 22px 20px;
          background: linear-gradient(
            145deg,
            #30324d 0%,
            #292b43 100%
          );
          border: 1px solid rgba(255, 255, 255, 0.075);
          transform-style: preserve-3d;
          transition:
            transform 0.5s ease,
            box-shadow 0.5s ease,
            border-color 0.5s ease,
            background 0.5s ease;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
        }

        /* Glass Effect */
        .why-card-glass {
          position: absolute;
          inset: 7px;
          border-radius: 18px;
          border-top-right-radius: 90px;
          border: 1px solid rgba(255, 255, 255, 0.045);
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.035),
            transparent 55%
          );
          transform: translateZ(15px);
          pointer-events: none;
        }

        /* Circle Layers */
        .why-card-logo {
          position: absolute;
          top: 0;
          right: 0;
          transform-style: preserve-3d;
          pointer-events: none;
        }

        .why-circle {
          position: absolute;
          top: 0;
          right: 0;
          display: block;
          aspect-ratio: 1;
          border-radius: 50%;
          background: rgba(239, 109, 88, 0.035);
          border: 1px solid rgba(239, 109, 88, 0.09);
          transition: transform 0.5s ease, background 0.5s ease;
        }

        .why-circle-1 {
          width: 135px;
          transform: translateZ(10px);
        }

        .why-circle-2 {
          width: 110px;
          top: 10px;
          right: 10px;
          transform: translateZ(25px);
          transition-delay: 0.05s;
        }

        .why-circle-3 {
          width: 85px;
          top: 20px;
          right: 20px;
          transform: translateZ(40px);
          transition-delay: 0.1s;
        }

        .why-circle-4 {
          width: 60px;
          top: 30px;
          right: 30px;
          transform: translateZ(55px);
          transition-delay: 0.15s;
        }

        .why-circle-5 {
          width: 38px;
          top: 41px;
          right: 41px;
          display: grid;
          place-items: center;
          font-size: 16px;
          background: #EF6D58;
          color: white;
          border: none;
          transform: translateZ(70px);
          transition-delay: 0.2s;
        }

        /* Card Content */
        .why-card-content {
          position: relative;
          z-index: 2;
          padding-top: 65px;
          transform: translateZ(25px);
        }

        /* Bottom Accent */
        .why-card-bottom {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 18px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          transform: translateZ(25px);
        }

        .why-card-line {
          display: block;
          width: 25px;
          height: 2px;
          border-radius: 10px;
          background: #EF6D58;
          opacity: 0.6;
          transition: width 0.4s ease, opacity 0.4s ease;
        }

        .why-card-arrow {
          color: #EF6D58;
          font-size: 19px;
          opacity: 0.7;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }

        /* Hover Animation */
        .why-3d-card:hover .why-card-inner {
          transform: rotate3d(1, 1, 0, 7deg) translateY(-5px);
          border-color: rgba(239, 109, 88, 0.3);
          background: linear-gradient(
            145deg,
            #353750 0%,
            #2b2d46 100%
          );
          box-shadow:
            12px 20px 35px rgba(0, 0, 0, 0.22),
            0 0 18px rgba(239, 109, 88, 0.045);
        }

        .why-3d-card:hover .why-circle-2 {
          transform: translate3d(0, 0, 40px);
        }

        .why-3d-card:hover .why-circle-3 {
          transform: translate3d(0, 0, 60px);
        }

        .why-3d-card:hover .why-circle-4 {
          transform: translate3d(0, 0, 80px);
        }

        .why-3d-card:hover .why-circle-5 {
          transform: translate3d(0, 0, 100px);
        }

        .why-3d-card:hover .why-card-line {
          width: 55px;
          opacity: 1;
        }

        .why-3d-card:hover .why-card-arrow {
          transform: translate(4px, -4px);
          opacity: 1;
        }

        /* Entry Animations */
        .why-card-visible {
          animation: whyFadeUp 0.7s ease forwards;
        }

        @keyframes whyFadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes whySlideLeft {
          from {
            opacity: 0;
            transform: translateX(-25px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Mobile */
        @media (max-width: 640px) {
          .why-card-inner,
          .why-3d-card {
            min-height: 220px;
          }

          .why-3d-card:hover .why-card-inner {
            transform: translateY(-4px);
          }
        }

        /* Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          .why-heading-visible,
          .why-left-visible,
          .why-card-visible,
          .why-benefit-visible {
            animation: none !important;
            opacity: 1;
            transform: none;
          }

          .why-card-inner,
          .why-circle,
          .why-card-arrow,
          .why-card-line {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;