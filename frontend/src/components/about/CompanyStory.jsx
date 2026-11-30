import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const CompanyStory = () => {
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
      {
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    "Modern UI/UX Design",
    "SEO Friendly Websites",
    "Mobile Responsive",
    "High Performance",
  ];

  const companyImage =
    "https://images.unsplash.com/photo-1778146476147-5f8d4bd03c79?auto=format&fit=crop&w=1200&q=85";

  return (
    <section
      ref={sectionRef}
      className={`company-story relative overflow-hidden bg-[#F3D1BF] py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-10 ${
        isVisible ? "is-visible" : ""
      }`}
    >

      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#EF6D58]/10 rounded-full blur-[100px] pointer-events-none story-bg-glow" />

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/40 rounded-full blur-[100px] pointer-events-none story-bg-glow story-bg-glow-two" />

      <div className="relative max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT IMAGE */}
          <div className="story-image relative max-w-[460px] w-full mx-auto">

            {/* Decorative Border */}
            <div className="story-image-border absolute -top-3 -left-3 sm:-top-5 sm:-left-5 w-full h-full border-2 border-[#EF6D58]/30 rounded-2xl" />

            {/* Main Image */}
            <div className="relative overflow-hidden rounded-2xl shadow-xl story-image-wrapper">

              <img
                src={companyImage}
                alt="Modern web development workspace"
                loading="lazy"
                className="story-main-img w-full aspect-[4/3] lg:aspect-[5/5] object-cover"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#22233b]/70 via-transparent to-transparent" />

              {/* Image Text */}
              <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7 story-image-caption">

                <p className="text-white/75 text-[10px] sm:text-xs uppercase tracking-[2px] mb-2">
                  Creative Digital Agency
                </p>

                <h3 className="text-white text-lg sm:text-xl font-semibold">
                  Ideas Into Reality.
                </h3>

              </div>

            </div>

            {/* Achievement Card */}
            <div className="story-stat absolute -bottom-7 right-2 sm:-right-5 bg-[#22233b] text-white rounded-xl sm:rounded-2xl px-5 py-4 sm:px-6 sm:py-5 shadow-xl min-w-[175px] sm:min-w-[210px]">

              <div className="flex items-center justify-between mb-2">

                <p className="text-white/60 text-[10px] sm:text-xs uppercase tracking-[1.5px]">
                  Our Achievement
                </p>

                <span className="story-star w-7 h-7 rounded-full bg-[#EF6D58]/20 flex items-center justify-center text-[#EF6D58]">
                  ✦
                </span>

              </div>

              <div className="flex items-baseline gap-1">

                <span className="text-[#EF6D58] text-4xl sm:text-5xl font-bold tracking-tight">
                  95+
                </span>

              </div>

              <p className="text-white/90 text-xs sm:text-sm font-medium mt-1">
                Projects Delivered
              </p>

              <div className="h-[3px] bg-white/10 rounded-full mt-4 overflow-hidden">
                <div className="story-progress h-full w-4/5 bg-[#EF6D58] rounded-full" />
              </div>

            </div>

            {/* Decorative Circle */}
            <div className="story-decoration absolute -top-10 -right-5 w-20 h-20 sm:w-28 sm:h-28 rounded-full border-[12px] border-[#EF6D58]/20 -z-10" />

          </div>


          {/* RIGHT CONTENT */}
          <div className="story-content pt-6 lg:pt-0">

            {/* Subtitle */}
            <div className="story-reveal flex items-center gap-3 mb-4">

              <span className="w-8 h-[2px] bg-[#EF6D58]" />

              <p className="uppercase tracking-[3px] text-[#EF6D58] text-xs font-bold">
                Our Story
              </p>

            </div>


            {/* Heading */}
            <h2 className="story-reveal story-delay-1 text-[#391400] text-[clamp(1.9rem,3.5vw,3.1rem)] font-bold leading-[1.2] tracking-tight">

              Turning Ideas Into

              <span className="block text-[#EF6D58]">
                Powerful Digital
              </span>

              <span className="block">
                Experiences.
              </span>

            </h2>


            {/* Accent Line */}
            <div className="story-line w-16 h-1 rounded-full bg-[#EF6D58] mt-5" />


            {/* Description */}
            <div className="story-reveal story-delay-2 mt-6 space-y-4">

              <p className="text-[#6B4F45] text-[15px] sm:text-base leading-7">

                At{" "}
                <span className="font-bold text-[#391400]">
                  webSTWK
                </span>
                , we believe every business deserves a powerful digital
                presence. We transform ideas into beautiful, functional
                websites that help brands stand out and connect with
                their audience.

              </p>

              <p className="text-[#6B4F45] text-sm sm:text-[15px] leading-7">

                From engaging landing pages to complete full-stack
                applications, we combine creative design with modern
                technology to build digital experiences that are fast,
                responsive and scalable.

              </p>

              <p className="text-[#6B4F45] text-sm sm:text-[15px] leading-7">

                Our focus is simple — understand your vision, deliver
                quality solutions and help your business grow with
                confidence in the digital world.

              </p>

            </div>


            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 mt-7">

              {features.map((feature, index) => (

                <div
                  key={index}
                  style={{ "--item-index": index }}
                  className="story-feature flex items-center gap-3 group"
                >

                  <span className="w-8 h-8 flex-shrink-0 rounded-lg bg-white text-[#EF6D58] shadow-sm flex items-center justify-center transition-all duration-300 group-hover:bg-[#EF6D58] group-hover:text-white group-hover:-translate-y-1">

                    ✓

                  </span>

                  <p className="text-[#391400] font-semibold text-sm">
                    {feature}
                  </p>

                </div>

              ))}

            </div>


            {/* Button */}
            <div className="story-reveal story-delay-3 mt-8">

              <Link
                to="/portfolio"
                className="story-button inline-flex items-center gap-3 bg-[#EF6D58] text-white px-7 py-3.5 rounded-lg font-semibold text-sm"
              >

                Explore Our Work

                <span className="story-arrow text-lg">
                  →
                </span>

              </Link>

            </div>

          </div>

        </div>

      </div>


      {/* ANIMATION STYLES */}
      <style>{`

        /* Image Reveal */

        .story-image {
          opacity: 0;
          transform: translateX(-45px);
          transition:
            opacity 1s ease,
            transform 1s cubic-bezier(.16,1,.3,1);
        }

        .is-visible .story-image {
          opacity: 1;
          transform: translateX(0);
        }

        .story-main-img {
          transform: scale(1.12);
          transition: transform 1.5s cubic-bezier(.16,1,.3,1);
        }

        .is-visible .story-main-img {
          transform: scale(1);
        }

        .story-image-wrapper:hover .story-main-img {
          transform: scale(1.06);
        }

        /* Image Caption */

        .story-image-caption {
          opacity: 0;
          transform: translateY(20px);
          transition: all .8s ease .7s;
        }

        .is-visible .story-image-caption {
          opacity: 1;
          transform: translateY(0);
        }

        /* Border Animation */

        .story-image-border {
          opacity: 0;
          transform: scale(.95);
          transition: all 1s ease .3s;
        }

        .is-visible .story-image-border {
          opacity: 1;
          transform: scale(1);
        }

        /* Achievement Card */

        .story-stat {
          opacity: 0;
          transform: translateY(35px) scale(.9);
          transition:
            opacity .8s ease .6s,
            transform .8s cubic-bezier(.16,1,.3,1) .6s;
        }

        .is-visible .story-stat {
          opacity: 1;
          transform: translateY(0) scale(1);
          animation: statFloat 4s ease-in-out 1.5s infinite;
        }

        @keyframes statFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-7px);
          }
        }

        /* Star Animation */

        .story-star {
          animation: starRotate 6s linear infinite;
        }

        @keyframes starRotate {
          to {
            transform: rotate(360deg);
          }
        }

        /* Progress Bar */

        .story-progress {
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 1.3s ease 1.2s;
        }

        .is-visible .story-progress {
          transform: scaleX(1);
        }

        /* Content Reveal */

        .story-reveal {
          opacity: 0;
          transform: translateY(25px);
          transition:
            opacity .8s ease,
            transform .8s cubic-bezier(.16,1,.3,1);
        }

        .is-visible .story-reveal {
          opacity: 1;
          transform: translateY(0);
        }

        .story-delay-1 {
          transition-delay: .15s;
        }

        .story-delay-2 {
          transition-delay: .3s;
        }

        .story-delay-3 {
          transition-delay: .75s;
        }

        /* Accent Line */

        .story-line {
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .8s ease .4s;
        }

        .is-visible .story-line {
          transform: scaleX(1);
        }

        /* Feature Animation */

        .story-feature {
          opacity: 0;
          transform: translateY(18px);
          transition:
            opacity .6s ease,
            transform .6s cubic-bezier(.16,1,.3,1);
          transition-delay: calc(.45s + var(--item-index) * .12s);
        }

        .is-visible .story-feature {
          opacity: 1;
          transform: translateY(0);
        }

        /* Button Hover */

        .story-button {
          transition: all .3s ease;
          box-shadow: 0 6px 18px rgba(239,109,88,.18);
        }

        .story-button:hover {
          background: #22233b;
          transform: translateY(-4px);
          box-shadow: 0 12px 25px rgba(34,35,59,.2);
        }

        .story-arrow {
          display: inline-block;
          transition: transform .3s ease;
        }

        .story-button:hover .story-arrow {
          transform: translateX(6px);
        }

        /* Background Glow */

        .story-bg-glow {
          animation: glowMove 9s ease-in-out infinite alternate;
        }

        .story-bg-glow-two {
          animation-delay: -4s;
        }

        @keyframes glowMove {
          from {
            transform: translate(0, 0);
          }

          to {
            transform: translate(25px, -20px);
          }
        }

        /* Decorative Circle */

        .story-decoration {
          animation: decorationFloat 6s ease-in-out infinite;
        }

        @keyframes decorationFloat {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }

          50% {
            transform: translateY(-10px) rotate(12deg);
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .story-image,
          .story-main-img,
          .story-image-caption,
          .story-image-border,
          .story-stat,
          .story-star,
          .story-progress,
          .story-reveal,
          .story-line,
          .story-feature,
          .story-bg-glow,
          .story-decoration {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }

      `}</style>

    </section>
  );
};

export default CompanyStory;