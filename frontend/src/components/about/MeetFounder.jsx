import React from "react";
import founder from "../../assets/founderpic.jpeg";

import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaBriefcase,
  FaArrowRight,
  FaEnvelope,
} from "react-icons/fa";

const MeetFounder = () => {
  const whatsappLink =
    "https://wa.me/9319901092?text=Hello%20Tabish%2C%20I%20would%20like%20to%20discuss%20a%20project.";

  const skills = [
    "React.js",
    "Node.js",
    "MongoDB",
    "Express.js",
    "Tailwind CSS",
    "Next.js",
  ];

  return (
    <section className="relative overflow-hidden bg-[#22233b] py-16 md:py-24 px-5 sm:px-6 md:px-10">

      <style>{`
        .founder-card {
          position: relative;
          width: 100%;
          max-width: 370px;
          height: 440px;
          margin: auto;
          padding: 4px;
          border-radius: 30px;
          background: #EF6D58;
          box-shadow: 0 35px 65px -25px rgba(0, 0, 0, 0.55);
          transition: all 0.5s ease;
          isolation: isolate;
        }

        .founder-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 40px 75px -25px rgba(239, 109, 88, 0.25);
        }

        .founder-profile {
          position: absolute;
          inset: 4px;
          width: calc(100% - 8px);
          height: calc(100% - 8px);
          border-radius: 27px;
          overflow: hidden;
          z-index: 2;
          border: 0 solid #EF6D58;
          transition:
            width 0.5s ease,
            height 0.5s ease,
            top 0.5s ease,
            left 0.5s ease,
            border-radius 0.5s ease,
            border 0.5s ease;
        }

        .founder-profile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 25%;
          transition: transform 0.6s ease;
        }

        .founder-card:hover .founder-profile {
          width: 112px;
          height: 112px;
          top: 14px;
          left: 14px;
          border-radius: 50%;
          border: 6px solid #EF6D58;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }

        .founder-card:hover .founder-profile img {
          transform: scale(1.12);
        }

        .founder-bottom {
          position: absolute;
          z-index: 3;
          left: 4px;
          right: 4px;
          bottom: 4px;
          top: 73%;
          border-radius: 0 0 27px 27px;
          background: #EF6D58;
          overflow: hidden;
          transition:
            top 0.5s cubic-bezier(0.645, 0.045, 0.355, 1),
            border-radius 0.5s ease;
        }

        .founder-card:hover .founder-bottom {
          top: 27%;
          border-radius: 85px 27px 27px 27px;
        }

        .founder-content {
          position: absolute;
          left: 25px;
          right: 25px;
          bottom: 76px;
          opacity: 0;
          transform: translateY(15px);
          transition: all 0.4s ease 0.15s;
        }

        .founder-card:hover .founder-content {
          opacity: 1;
          transform: translateY(0);
        }

        .founder-socials {
          position: absolute;
          bottom: 17px;
          left: 24px;
          right: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .founder-social-link {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(34, 35, 59, 0.15);
          color: white;
          transition: all 0.3s ease;
        }

        .founder-social-link:hover {
          background: #22233b;
          transform: translateY(-4px);
        }

        .founder-contact {
          background: white;
          color: #EF6D58;
          padding: 10px 17px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
          transition: all 0.3s ease;
        }

        .founder-contact:hover {
          background: #22233b;
          color: white;
        }

        .founder-mail {
          position: absolute;
          top: 22px;
          right: 22px;
          z-index: 4;
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(34, 35, 59, 0.8);
          color: white;
          transition: all 0.3s ease;
        }

        .founder-mail:hover {
          background: #EF6D58;
          transform: scale(1.1);
        }

        .founder-card:hover .founder-mail {
          opacity: 0;
          pointer-events: none;
        }

        .founder-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 15px;
          border: 1px solid rgba(239, 109, 88, 0.3);
          border-radius: 30px;
          background: rgba(239, 109, 88, 0.08);
          color: #EF6D58;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .founder-skill {
          padding: 8px 13px;
          border-radius: 30px;
          background: #2d2f4b;
          border: 1px solid rgba(239, 109, 88, 0.35);
          color: #fff;
          font-size: 12px;
          transition: all 0.3s ease;
        }

        .founder-skill:hover {
          background: #EF6D58;
          border-color: #EF6D58;
          transform: translateY(-3px);
        }

        .founder-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 13px 22px;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .founder-button-primary {
          background: #EF6D58;
          color: white;
        }

        .founder-button-primary:hover {
          background: #f57e6b;
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(239, 109, 88, 0.2);
        }

        .founder-button-secondary {
          border: 1px solid rgba(239, 109, 88, 0.7);
          color: white;
        }

        .founder-button-secondary:hover {
          background: #EF6D58;
          transform: translateY(-3px);
        }

        @media (max-width: 640px) {
          .founder-card {
            max-width: 340px;
            height: 440px;
          }

          .founder-profile {
            width: 112px;
            height: 112px;
            top: 14px;
            left: 14px;
            border-radius: 50%;
            border: 6px solid #EF6D58;
          }

          .founder-bottom {
            top: 27%;
            border-radius: 85px 27px 27px 27px;
          }

          .founder-content {
            opacity: 1;
            transform: translateY(0);
          }

          .founder-mail {
            opacity: 0;
            pointer-events: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .founder-card,
          .founder-profile,
          .founder-profile img,
          .founder-bottom,
          .founder-content {
            transition: none;
          }

          .founder-card:hover {
            transform: none;
          }
        }
      `}</style>

      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#EF6D58]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#EF6D58]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Founder Card */}
          <div className="order-1 flex justify-center">

            <div className="founder-card">

              {/* Email Icon */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="founder-mail"
                aria-label="Contact on WhatsApp"
              >
                <FaEnvelope size={17} />
              </a>

              {/* Founder Image */}
              <div className="founder-profile">
                <img
                  src={founder}
                  alt="Tabish Raza - Founder of webSTWK"
                />
              </div>

              {/* Bottom Content */}
              <div className="founder-bottom">

                <div className="founder-content">

                  <p className="text-white/80 text-xs uppercase tracking-[2px] mb-2">
                    Founder & Developer
                  </p>

                  <h3 className="text-white text-2xl font-bold">
                    Tabish Raza
                  </h3>

                  <p className="text-white/85 text-sm mt-3 leading-6">
                    Building modern digital experiences with
                    creativity, technology and passion.
                  </p>

                </div>

                {/* Social Links */}
                <div className="founder-socials">

                  <div className="flex items-center gap-3">

                    <a
                      href="https://www.instagram.com/_tabish_raza/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="founder-social-link"
                      aria-label="Instagram"
                    >
                      <FaInstagram />
                    </a>

                    <a
                      href="https://www.linkedin.com/in/tabishraza586/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="founder-social-link"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedinIn />
                    </a>

                    <a
                      href="https://github.com/itabishraza"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="founder-social-link"
                      aria-label="GitHub"
                    >
                      <FaGithub />
                    </a>

                  </div>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="founder-contact"
                  >
                    Contact Me
                  </a>

                </div>

              </div>

            </div>

          </div>

          {/* Compact Founder Information */}
          <div className="order-2 text-center lg:text-left">

            <div className="founder-badge mb-5">
              <span className="w-2 h-2 rounded-full bg-[#EF6D58] animate-pulse" />
              Meet The Founder
            </div>

            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold leading-tight">
              Turning Ideas
              <br />
              Into{" "}
              <span className="text-[#EF6D58]">
                Digital Reality.
              </span>
            </h2>

            <h3 className="text-[#EF6D58] text-lg md:text-xl mt-4 font-semibold">
              Hi, I'm Tabish Raza
            </h3>

            <p className="text-gray-400 leading-7 mt-5 text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
              I'm a Full Stack Web Developer passionate about
              building modern, scalable and high-performance
              web applications. Through{" "}
              <span className="text-white font-semibold">
                webSTWK
              </span>
              , I help businesses turn their ideas into
              powerful digital experiences.
            </p>

            {/* Skills */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 mt-7">

              {skills.map((skill) => (
                <span
                  key={skill}
                  className="founder-skill"
                >
                  {skill}
                </span>
              ))}

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-8">

              <a
                href="/contact"
                className="founder-button founder-button-primary"
              >
                <FaBriefcase />
                Let's Work Together
                <FaArrowRight className="text-xs" />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="founder-button founder-button-secondary"
              >
                <FaEnvelope />
                Contact Me
              </a>

            </div>

            {/* Social Links */}
            <div className="flex justify-center lg:justify-start items-center gap-4 mt-8">

              <span className="text-gray-500 text-xs uppercase tracking-[2px]">
                Follow Me
              </span>

              <div className="h-px w-8 bg-[#EF6D58]/50" />

              <a
                href="https://www.instagram.com/_tabish_raza/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#2d2f4b] flex items-center justify-center text-white hover:bg-[#EF6D58] hover:-translate-y-1 transition-all duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.linkedin.com/in/tabishraza586/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-[#2d2f4b] flex items-center justify-center text-white hover:bg-[#EF6D58] hover:-translate-y-1 transition-all duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://github.com/itabishraza"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full bg-[#2d2f4b] flex items-center justify-center text-white hover:bg-[#EF6D58] hover:-translate-y-1 transition-all duration-300"
              >
                <FaGithub />
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default MeetFounder;