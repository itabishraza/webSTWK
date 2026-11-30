import React from "react";
import styled from "styled-components";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiExternalLink,
  FiClock,
} from "react-icons/fi";

const projects = [
  {
    number: "01",
    title: "ArabianMed",
    category: "Pharmaceutical & Supplements",
    description:
      "A modern pharmaceutical website showcasing premium supplements and healthcare products with a clean and professional digital experience.",
    url: "https://arabianmed.com/",
    image:
      "https://image.thum.io/get/width/1200/crop/850/noanimate/https://arabianmed.com/",
  },
  {
    number: "02",
    title: "Royal Salon & Spa",
    category: "Salon & Beauty",
    description:
      "An elegant salon and spa website designed to showcase beauty services, create a premium brand presence, and attract new customers.",
    url: "https://royalsalonspa.netlify.app/",
    image:
      "https://image.thum.io/get/width/1200/crop/850/noanimate/https://royalsalonspa.netlify.app/",
  },
  {
    number: "03",
    title: "Prerna Soul Healing",
    category: "Astrology & Spiritual Healing",
    description:
      "A calming and elegant website for spiritual healing services, designed to build trust and connect visitors with personalized guidance.",
    url: "https://prernasoulhealing.com/",
    image:
      "https://image.thum.io/get/width/1200/crop/850/noanimate/https://prernasoulhealing.com/",
  },
  {
    number: "04",
    title: "ACFI Welfare",
    category: "NGO & Social Welfare",
    description:
      "A professional NGO website focused on presenting social initiatives, organizational information, and creating awareness through a digital platform.",
    url: "https://acfi-welfare.netlify.app/",
    image:
      "https://image.thum.io/get/width/1200/crop/850/noanimate/https://acfi-welfare.netlify.app/",
  },
  {
    number: "05",
    title: "Balanced Bites",
    category: "Nutrition & Diet Planning",
    description:
      "A modern nutrition and wellness website showcasing personalized diet plans, health services, and professional nutrition guidance.",
    url: "https://balancedbitesbysapnaanaranng.com/",
    image:
      "https://image.thum.io/get/width/1200/crop/850/noanimate/https://balancedbitesbysapnaanaranng.com/",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const HomePortfolio = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#22233b] px-5 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-28"
    >
      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#EF6D58]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-20 -right-32 h-96 w-96 rounded-full bg-[#F3D1BF]/10 blur-[130px]" />

      {/* Main Container */}

      <div className="relative mx-auto max-w-7xl">

        {/* Header */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col items-center justify-between gap-7 sm:mb-16 md:flex-row md:items-end"
        >
          <div className="text-center md:text-left">

            <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#EF6D58] sm:text-sm">
              My Portfolio
            </p>

            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-[58px]">
              Latest{" "}
              <span className="bg-gradient-to-r from-[#EF6D58] to-[#F3D1BF] bg-clip-text text-transparent">
                Projects.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              A collection of websites and digital experiences
              I've designed and developed for different businesses.
            </p>

          </div>

          <Link
            to="/projects"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#EF6D58] hover:bg-[#EF6D58]"
          >
            Explore All Projects

            <FiArrowUpRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </motion.div>

        {/* Projects Grid */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >

          {projects.map((project) => (
            <motion.div
              key={project.number}
              variants={cardVariants}
              className="h-full"
            >
              <StyledProjectCard className="project-card h-full">

                <div className="card">

                  {/* Top Section */}

                  <div className="top-section">

                    {/* Decorative Shape */}

                    <div className="border-shape" />

                    {/* Card Header */}

                    <div className="card-header">

                      <div className="brand">
                        <span className="brand-dot" />
                        webSTWK
                      </div>

                      <span className="project-number">
                        PROJECT {project.number}
                      </span>

                    </div>

                    {/* Website Screenshot */}

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Preview ${project.title}`}
                      className="website-preview"
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} website preview`}
                        loading="lazy"
                      />

                      <div className="preview-overlay">
                        <span>
                          <FiExternalLink />
                        </span>
                      </div>
                    </a>

                    {/* Bottom Notch */}

                    <div className="preview-notch" />

                  </div>

                  {/* Bottom Section */}

                  <div className="bottom-section">

                    <span className="category">
                      {project.category}
                    </span>

                    <div className="title-row">

                      <h3 className="project-title">
                        {project.title}
                      </h3>

                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} website`}
                        className="project-link"
                      >
                        <FiArrowUpRight />
                      </a>

                    </div>

                    <p className="description">
                      {project.description}
                    </p>

                    {/* Divider */}

                    <div className="divider" />

                    {/* Footer */}

                    <div className="card-footer">

                      <div className="footer-info">
                        <span className="footer-label">
                          Project Type
                        </span>

                        <span className="footer-value">
                          Web Design & Development
                        </span>
                      </div>

                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="visit-button"
                      >
                        Live Website
                        <FiArrowUpRight />
                      </a>

                    </div>

                  </div>

                </div>

              </StyledProjectCard>
            </motion.div>
          ))}

          {/* Coming Soon Card */}

          <motion.div
            variants={cardVariants}
            className="h-full"
          >
            <StyledComingSoon className="coming-card h-full">

              <div className="coming-inner">

                {/* Header */}

                <div className="coming-header">

                  <div className="brand">
                    <span className="brand-dot" />
                    webSTWK
                  </div>

                  <span className="project-number">
                    PROJECT 06+
                  </span>

                </div>

                {/* Main Content */}

                <div className="coming-content">

                  <div className="coming-icon">
                    <FiClock />
                  </div>

                  <span className="coming-label">
                    Something New Is Coming
                  </span>

                  <h3>
                    Many More{" "}
                    <span>Projects.</span>
                  </h3>

                  <p>
                    We're constantly working on exciting ideas and
                    creating new digital experiences. More projects
                    will be showcased here soon.
                  </p>

                  <div className="coming-badge">
                    <span className="pulse-dot" />
                    Coming Soon
                  </div>

                </div>

                {/* Footer */}

                <div className="coming-footer">

                  <span>MORE CREATIVE WORK AHEAD</span>

                  <div className="coming-dots">
                    <i />
                    <i />
                    <i />
                  </div>

                </div>

              </div>

            </StyledComingSoon>
          </motion.div>

        </motion.div>

        {/* Bottom CTA */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-14 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#2b2c46] to-[#30314d] p-7 text-center sm:mt-20 sm:rounded-3xl sm:p-10"
        >

          <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-[#EF6D58]/10 blur-3xl" />

          <div className="relative">

            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#EF6D58]">
              Have a Project in Mind?
            </p>

            <h3 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Let's Build Something
              <span className="text-[#EF6D58]"> Amazing.</span>
            </h3>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
              I'm always excited to work on new ideas and
              create meaningful digital experiences.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#EF6D58] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#EF6D58]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#e85e49]"
            >
              Start Your Project
              <FiArrowUpRight size={20} />
            </Link>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

/* Project Card Styling */

const StyledProjectCard = styled.div`
  height: 100%;

  .card {
    position: relative;
    display: flex;
    height: 100%;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 22px;
    padding: 5px;
    background: #2d2f4b;
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.18);
    transition: all 0.4s ease;
  }

  &:hover .card {
    transform: translateY(-7px);
    border-color: rgba(239, 109, 88, 0.7);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.3);
  }

  .top-section {
    position: relative;
    height: 240px;
    flex-shrink: 0;
    overflow: hidden;
    border-radius: 17px;
    background: linear-gradient(
      135deg,
      #ef6d58,
      #d95748 60%,
      #22233b
    );
  }

  .border-shape {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 3;
    width: 145px;
    height: 38px;
    border-bottom-right-radius: 18px;
    background: #2d2f4b;
    transform: skew(-35deg) translateX(-12px);
  }

  .border-shape::after {
    content: "";
    position: absolute;
    right: -16px;
    bottom: 0;
    width: 18px;
    height: 18px;
    border-radius: 0 0 0 18px;
    box-shadow: -6px 6px 0 #2d2f4b;
  }

  .card-header {
    position: absolute;
    z-index: 5;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    height: 38px;
    align-items: center;
    justify-content: space-between;
    padding: 0 15px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 7px;
    color: white;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
  }

  .brand-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #ef6d58;
    box-shadow: 0 0 10px rgba(239, 109, 88, 0.8);
  }

  .project-number {
    color: white;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1px;
  }

  .website-preview {
    position: absolute;
    inset: 42px 12px 12px;
    overflow: hidden;
    border: 2px solid rgba(255, 255, 255, 0.35);
    border-radius: 10px;
    background: #17182b;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  }

  .website-preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform 0.7s ease;
  }

  &:hover .website-preview img {
    transform: scale(1.06);
  }

  .preview-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(34, 35, 59, 0.45);
    opacity: 0;
    transition: opacity 0.35s ease;
  }

  &:hover .preview-overlay {
    opacity: 1;
  }

  .preview-overlay span {
    display: flex;
    width: 46px;
    height: 46px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #ef6d58;
    color: white;
    font-size: 21px;
    transform: scale(0.7);
    transition: transform 0.35s ease;
  }

  &:hover .preview-overlay span {
    transform: scale(1);
  }

  .preview-notch {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 55px;
    height: 12px;
    border-top-left-radius: 12px;
    background: #2d2f4b;
  }

  .preview-notch::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: -12px;
    width: 12px;
    height: 12px;
    border-radius: 0 0 12px 0;
    box-shadow: 4px 4px 0 #2d2f4b;
  }

  .bottom-section {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 20px 19px 16px;
  }

  .category {
    color: #ef9b85;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    line-height: 1.6;
  }

  .title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 8px;
  }

  .project-title {
    color: white;
    font-size: 23px;
    font-weight: 800;
    line-height: 1.3;
    transition: color 0.3s;
  }

  &:hover .project-title {
    color: #ef6d58;
  }

  .project-link {
    display: flex;
    width: 42px;
    height: 42px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    color: white;
    font-size: 21px;
    transition: all 0.3s;
  }

  .project-link:hover {
    border-color: #ef6d58;
    background: #ef6d58;
    transform: rotate(45deg);
  }

  .description {
    flex: 1;
    margin-top: 12px;
    color: #a6a8bb;
    font-size: 13px;
    line-height: 1.8;
  }

  .divider {
    margin-top: 19px;
    border-top: 1px dashed rgba(255, 255, 255, 0.17);
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-top: 15px;
  }

  .footer-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .footer-label {
    color: #777b98;
    font-size: 9px;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .footer-value {
    color: #e4e4eb;
    font-size: 11px;
    font-weight: 600;
  }

  .visit-button {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: 9px;
    background: #ef6d58;
    padding: 10px 13px;
    color: white;
    font-size: 11px;
    font-weight: 700;
    transition: all 0.3s;
  }

  .visit-button:hover {
    transform: translateY(-2px);
    background: #d95748;
  }

  @media (max-width: 480px) {
    .top-section {
      height: 210px;
    }

    .bottom-section {
      padding: 18px 14px 14px;
    }

    .project-title {
      font-size: 20px;
    }
  }
`;

/* Coming Soon Card */

const StyledComingSoon = styled.div`
  height: 100%;
  min-height: 440px;
  padding: 5px;
  border-radius: 22px;
  background: linear-gradient(
    145deg,
    #ef6d58,
    #f3d1bf 50%,
    rgba(255, 255, 255, 0.15)
  );
  transition: all 0.4s ease;

  &:hover {
    transform: translateY(-7px);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.25);
  }

  .coming-inner {
    position: relative;
    display: flex;
    height: 100%;
    min-height: 430px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: 18px;
    background: #2d2f4b;
    padding: 25px;
    text-align: center;
  }

  .coming-inner::before,
  .coming-inner::after {
    position: absolute;
    width: 190px;
    height: 190px;
    border-radius: 50%;
    background: rgba(239, 109, 88, 0.14);
    filter: blur(60px);
    content: "";
    pointer-events: none;
  }

  .coming-inner::before {
    top: -80px;
    right: -60px;
  }

  .coming-inner::after {
    bottom: -90px;
    left: -60px;
    background: rgba(243, 209, 191, 0.1);
  }

  .coming-header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    height: 58px;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding: 0 18px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 7px;
    color: white;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
  }

  .brand-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #ef6d58;
  }

  .project-number {
    color: #9294aa;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1px;
  }

  .coming-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .coming-icon {
    display: flex;
    width: 75px;
    height: 75px;
    align-items: center;
    justify-content: center;
    margin-bottom: 22px;
    border: 1px solid rgba(239, 109, 88, 0.35);
    border-radius: 22px;
    background: rgba(239, 109, 88, 0.12);
    color: #ef6d58;
    font-size: 32px;
    transition: all 0.4s ease;
  }

  &:hover .coming-icon {
    transform: rotate(-10deg) scale(1.08);
    background: rgba(239, 109, 88, 0.2);
  }

  .coming-label {
    color: #ef6d58;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 2.5px;
    text-transform: uppercase;
  }

  h3 {
    margin-top: 12px;
    color: white;
    font-size: 27px;
    font-weight: 800;
    line-height: 1.3;
  }

  h3 span {
    color: #ef6d58;
  }

  p {
    max-width: 310px;
    margin-top: 14px;
    color: #a6a8bb;
    font-size: 13px;
    line-height: 1.8;
  }

  .coming-badge {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    margin-top: 24px;
    border: 1px solid rgba(239, 109, 88, 0.3);
    border-radius: 50px;
    background: rgba(239, 109, 88, 0.1);
    padding: 10px 17px;
    color: #f3d1bf;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .pulse-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #ef6d58;
    box-shadow: 0 0 10px rgba(239, 109, 88, 0.8);
    animation: pulse 1.5s infinite;
  }

  .coming-footer {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px dashed rgba(255, 255, 255, 0.16);
    padding: 17px 18px;
    color: #9294aa;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1.2px;
  }

  .coming-dots {
    display: flex;
    gap: 5px;
  }

  .coming-dots i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ef6d58;
  }

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
      box-shadow: 0 0 10px rgba(239, 109, 88, 0.8);
    }
    50% {
      opacity: 0.4;
      box-shadow: 0 0 2px rgba(239, 109, 88, 0.3);
    }
  }
`;

export default HomePortfolio;