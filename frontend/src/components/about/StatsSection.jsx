import React from "react";
import CountUp from "react-countup";
import {
  FaProjectDiagram,
  FaUsers,
  FaCode,
  FaAward,
} from "react-icons/fa";

const stats = [
  {
    icon: FaProjectDiagram,
    number: 95,
    suffix: "+",
    title: "Projects Completed",
    desc: "Successfully delivered websites and web applications.",
  },
  {
    icon: FaUsers,
    number: 85,
    suffix: "+",
    title: "Happy Clients",
    desc: "Helping startups and businesses grow online.",
  },
  {
    icon: FaCode,
    number: 12,
    suffix: "+",
    title: "Technologies",
    desc: "Modern tools for scalable development.",
  },
  {
    icon: FaAward,
    number: 100,
    suffix: "%",
    title: "Client Satisfaction",
    desc: "Focused on quality and long-term relationships.",
  },
];

const StatsSection = () => {
  return (
    <section className="stats-section relative overflow-hidden px-5 py-16 sm:px-6 sm:py-20 md:px-10 md:py-24">

      <style>{`
        .stats-section {
          background: #F3D1BF;
        }

        .ticket-card {
          --ticket-cut: 13px;

          position: relative;
          isolation: isolate;
          min-height: 370px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 28px 22px 22px;
          overflow: hidden;

          background: #22233b;
          border: 1px solid rgba(255,255,255,0.12);

          border-radius: 18px;

          clip-path: polygon(
            0 0,
            100% 0,
            100% 100%,
            0 100%
          );

          box-shadow:
            0 8px 15px rgba(57,20,0,0.10),
            0 20px 35px rgba(57,20,0,0.13);

          transition:
            transform 0.4s ease,
            box-shadow 0.4s ease,
            border-color 0.4s ease;
        }

        .ticket-card::before,
        .ticket-card::after {
          content: "";
          position: absolute;
          left: 50%;
          width: 26px;
          height: 26px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: #F3D1BF;
          z-index: 5;
        }

        .ticket-card::before {
          top: -13px;
        }

        .ticket-card::after {
          bottom: -13px;
        }

        .ticket-card:hover {
          transform: translateY(-10px) rotate(-1deg);
          border-color: rgba(239,109,88,0.65);

          box-shadow:
            0 15px 25px rgba(57,20,0,0.12),
            0 30px 50px rgba(57,20,0,0.18),
            0 0 25px rgba(239,109,88,0.12);
        }

        .ticket-holographic {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: 0.10;

          background:
            radial-gradient(
              circle at 20% 20%,
              #EF6D58,
              transparent 45%
            ),
            radial-gradient(
              circle at 80% 75%,
              #F3D1BF,
              transparent 45%
            ),
            linear-gradient(
              135deg,
              #EF6D58,
              #22233b,
              #F3D1BF,
              #22233b
            );

          background-size: 200% 200%;
          animation: ticket-shimmer 7s ease infinite alternate;
          transition: opacity 0.4s ease;
        }

        .ticket-card:hover .ticket-holographic {
          opacity: 0.20;
        }

        @keyframes ticket-shimmer {
          0% {
            background-position: 0% 0%;
          }
          100% {
            background-position: 100% 100%;
          }
        }

        .ticket-card-inner {
          position: relative;
          z-index: 2;
        }

        .ticket-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 28px;
        }

        .ticket-label {
          color: #F3D1BF;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
        }

        .ticket-symbol {
          color: rgba(243,209,191,0.35);
          font-size: 22px;
          font-weight: 700;
        }

        .ticket-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 58px;
          height: 58px;
          border-radius: 16px;

          background: rgba(239,109,88,0.13);
          border: 1px solid rgba(239,109,88,0.35);

          color: #EF6D58;
          font-size: 25px;

          transition: all 0.4s ease;
        }

        .ticket-card:hover .ticket-icon {
          transform: rotate(-8deg) scale(1.08);
          background: #EF6D58;
          color: #fff;
          box-shadow: 0 5px 20px rgba(239,109,88,0.25);
        }

        .ticket-number {
          margin-top: 22px;
          color: #fff;
          font-size: clamp(36px, 4vw, 48px);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -1.5px;
        }

        .ticket-number span {
          color: #EF6D58;
        }

        .ticket-title {
          margin-top: 14px;
          color: #F3D1BF;
          font-size: 19px;
          font-weight: 700;
          line-height: 1.3;
        }

        .ticket-description {
          margin-top: 10px;
          color: rgba(255,255,255,0.55);
          font-size: 13px;
          line-height: 1.8;
        }

        .ticket-divider {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 7px;
          margin: 24px 0 17px;
          border-top: 1px dashed rgba(243,209,191,0.35);
        }

        .ticket-footer {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .ticket-footer-label {
          color: rgba(243,209,191,0.55);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .ticket-footer-value {
          color: #EF6D58;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .ticket-barcode {
          display: flex;
          align-items: stretch;
          gap: 2px;
          height: 23px;
          opacity: 0.55;
        }

        .ticket-barcode span {
          display: block;
          width: 2px;
          background: #F3D1BF;
        }

        .ticket-barcode span:nth-child(2n) {
          width: 3px;
        }

        .ticket-barcode span:nth-child(3n) {
          width: 1px;
        }

        .stats-card-glow {
          position: absolute;
          top: -100px;
          right: -100px;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: #EF6D58;
          filter: blur(90px);
          opacity: 0.08;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }

        .ticket-card:hover .stats-card-glow {
          opacity: 0.18;
        }

        @media (max-width: 640px) {
          .ticket-card {
            min-height: 340px;
            padding: 26px 22px 20px;
          }

          .ticket-number {
            font-size: 42px;
          }

          .ticket-title {
            font-size: 18px;
          }

          .ticket-description {
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ticket-card,
          .ticket-holographic,
          .ticket-icon {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#EF6D58]/20 blur-[110px]" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-white/30 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}

        <div className="mb-12 text-center md:mb-16">

          <p className="text-xs font-bold uppercase tracking-[3px] text-[#EF6D58] sm:text-sm sm:tracking-[5px]">
            Achievements
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#391400] sm:text-4xl md:text-5xl lg:text-6xl">
            Numbers That
            <br />
            Speak For Us
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#6B4F45] sm:text-base md:mt-6 md:text-lg md:leading-8">
            Every project we complete reflects our commitment to
            quality, innovation and client satisfaction.
          </p>

        </div>

        {/* Ticket Cards */}

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 xl:gap-8">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="ticket-card"
              >

                {/* Holographic Background */}

                <div className="ticket-holographic" />

                {/* Glow */}

                <div className="stats-card-glow" />

                {/* Ticket Top */}

                <div className="ticket-card-inner">

                  <div className="ticket-top">

                    <span className="ticket-label">
                      WebSTWK / 0{index + 1}
                    </span>

                    <span className="ticket-symbol">
                      ✦
                    </span>

                  </div>

                  {/* Icon */}

                  <div className="ticket-icon">
                    <Icon />
                  </div>

                  {/* Counter */}

                  <h3 className="ticket-number">
                    <CountUp
                      end={item.number}
                      duration={3}
                      enableScrollSpy
                      scrollSpyOnce
                    />
                    <span>{item.suffix}</span>
                  </h3>

                  {/* Title */}

                  <h4 className="ticket-title">
                    {item.title}
                  </h4>

                  {/* Description */}

                  <p className="ticket-description">
                    {item.desc}
                  </p>

                </div>

                {/* Ticket Footer */}

                <div>

                  <div className="ticket-divider" />

                  <div className="ticket-footer">

                    <div>
                      <p className="ticket-footer-label">
                        WebSTWK
                      </p>

                      <p className="ticket-footer-value mt-1">
                        OUR ACHIEVEMENT
                      </p>
                    </div>

                    {/* Barcode */}

                    <div className="ticket-barcode">
                      {Array.from({ length: 18 }).map((_, i) => (
                        <span
                          key={i}
                          style={{
                            height: `${12 + ((i * 7) % 12)}px`,
                            alignSelf: "center",
                          }}
                        />
                      ))}
                    </div>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default StatsSection;