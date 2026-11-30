import React from "react";

const AboutBanner = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#22233b] text-white">

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#22233b] via-[#22233b] to-[#17182c]" />

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="about-glow absolute -top-24 -left-24 w-56 h-56 sm:w-72 sm:h-72 bg-[#EF6D58]/15 rounded-full blur-[90px]" />

        <div className="about-glow-reverse absolute -bottom-24 -right-20 w-64 h-64 sm:w-96 sm:h-96 bg-[#EF6D58]/15 rounded-full blur-[100px]" />

        {/* Decorative Circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] border border-white/[0.04] rounded-full" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] sm:w-[320px] sm:h-[320px] border border-white/[0.04] rounded-full" />

      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-24 md:py-28 lg:py-32 text-center">

        {/* Subtitle */}
        <div className="about-fade-up">

          <span className="inline-flex items-center gap-2 text-[#EF6D58] uppercase tracking-[3px] sm:tracking-[5px] text-[11px] sm:text-sm font-semibold">

            <span className="w-6 sm:w-8 h-[1px] bg-[#EF6D58]" />

            About webSTWK

            <span className="w-6 sm:w-8 h-[1px] bg-[#EF6D58]" />

          </span>

        </div>

        {/* Heading */}
        <h1 className="about-fade-up delay-200 mt-6 text-white text-[clamp(2.25rem,6vw,5.2rem)] font-bold leading-[1.12] tracking-tight">

          We Build Websites

          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#EF6D58] via-[#ff927f] to-[#EF6D58]">
            That Grow Businesses
          </span>

        </h1>

        {/* Description */}
        <p className="about-fade-up delay-400 mt-6 sm:mt-8 max-w-3xl mx-auto text-gray-300 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 px-1 sm:px-3">

          webSTWK is a modern web development agency focused on building
          beautiful, high-performance websites and scalable web applications
          that help startups, businesses and personal brands succeed online.

        </p>

        {/* Breadcrumb */}
        <div className="about-fade-up delay-600 mt-8 sm:mt-10 flex justify-center items-center gap-3 text-xs sm:text-sm">

          <a
            href="/"
            className="text-[#EF6D58] hover:text-white transition-colors duration-300"
          >
            Home
          </a>

          <span className="text-gray-500">/</span>

          <span className="text-white font-medium">
            About
          </span>

        </div>

        {/* Bottom Decorative Line */}
        <div className="about-line mx-auto mt-10 sm:mt-12 w-16 h-[3px] rounded-full bg-[#EF6D58]" />

      </div>

      {/* Animations */}
      <style>{`

        .about-fade-up {
          opacity: 0;
          animation: aboutFadeUp 0.9s ease forwards;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-400 {
          animation-delay: 0.4s;
        }

        .delay-600 {
          animation-delay: 0.6s;
        }

        @keyframes aboutFadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-glow {
          animation: glowMove 8s ease-in-out infinite alternate;
        }

        .about-glow-reverse {
          animation: glowMoveReverse 10s ease-in-out infinite alternate;
        }

        @keyframes glowMove {
          from {
            transform: translate(0, 0);
          }

          to {
            transform: translate(35px, 25px);
          }
        }

        @keyframes glowMoveReverse {
          from {
            transform: translate(0, 0);
          }

          to {
            transform: translate(-30px, -25px);
          }
        }

        .about-line {
          animation: lineReveal 1s ease 0.8s both;
        }

        @keyframes lineReveal {
          from {
            opacity: 0;
            width: 0;
          }

          to {
            opacity: 1;
            width: 64px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-fade-up,
          .about-glow,
          .about-glow-reverse,
          .about-line {
            animation: none !important;
            opacity: 1;
            transform: none;
          }
        }

      `}</style>

    </section>
  );
};

export default AboutBanner;