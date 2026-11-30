import React from "react";
import styled from "styled-components";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiExternalLink, FiClock } from "react-icons/fi";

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
    accent: "#EF6D58",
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
    accent: "#F3D1BF",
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
    accent: "#EF6D58",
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
    accent: "#F3D1BF",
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
    accent: "#EF6D58",
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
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

const ProjectsGrid = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#22233b] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#EF6D58]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#F3D1BF]/10 blur-[130px]" />

      {/* Main Container */}
      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-16"
        >
          <span className="inline-block rounded-full border border-[#EF6D58]/30 bg-[#EF6D58]/10 px-5 py-2 text-xs font-bold uppercase tracking-[3px] text-[#EF6D58]">
            Our Creative Work
          </span>

          <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Projects We've{" "}
            <span className="text-[#EF6D58]">
              Built.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Explore our collection of websites and digital experiences.
            Every project represents creativity, clean development, and
            a commitment to quality.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.div
              key={project.number}
              variants={cardVariants}
              className="h-full"
            >
              <StyledCard
                $accent={project.accent}
                className="project-card h-full"
              >
                <div className="card">

                  {/* Top Section */}
                  <div className="top-section">

                    {/* Decorative Notch */}
                    <div className="border-shape" />

                    {/* Header */}
                    <div className="card-header">

                      <div className="brand">
                        <span className="brand-dot" />
                        <span>webSTWK</span>
                      </div>

                      <span className="project-number">
                        PROJECT {project.number}
                      </span>

                    </div>

                    {/* Website Preview */}
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="website-preview"
                      aria-label={`Preview ${project.title}`}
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

                    {/* Category */}
                    <span className="category">
                      {project.category}
                    </span>

                    {/* Project Title */}
                    <h3 className="project-title">
                      {project.title}
                    </h3>

                    {/* Description */}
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
                          Web Development
                        </span>
                      </div>

                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="visit-button"
                        aria-label={`Visit ${project.title} website`}
                      >
                        <span>Visit Project</span>
                        <FiArrowUpRight />
                      </a>

                    </div>

                  </div>

                </div>
              </StyledCard>
            </motion.div>
          ))}

          {/* Coming Soon Card */}
          <motion.div
            variants={cardVariants}
            className="h-full"
          >
            <StyledComingSoon className="coming-card h-full">

              <div className="coming-inner">

                {/* Top Branding */}
                <div className="coming-header">
                  <span className="brand">
                    <span className="brand-dot" />
                    webSTWK
                  </span>

                  <span className="coming-number">
                    PROJECT 06+
                  </span>
                </div>

                {/* Icon */}
                <div className="coming-icon">
                  <FiClock />
                </div>

                {/* Content */}
                <span className="coming-label">
                  Stay Tuned
                </span>

                <h3>
                  Many More{" "}
                  <span>Projects.</span>
                </h3>

                <p>
                  We're constantly creating new digital experiences.
                  More exciting projects are on their way.
                </p>

                {/* Bottom */}
                <div className="coming-footer">
                  <span>NEW PROJECTS</span>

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

      </div>
    </section>
  );
};

const StyledCard = styled.div`
  height: 100%;

  .card {
    position: relative;
    height: 100%;
    overflow: hidden;
    border-radius: 22px;
    padding: 5px;
    background: #2d2f4b;
    border: 1px solid rgba(255, 255, 255, 0.09);
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.18);
    transition:
      transform 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275),
      border-color 0.4s,
      box-shadow 0.4s;
    display: flex;
    flex-direction: column;
  }

  &:hover .card {
    transform: translateY(-7px);
    border-color: ${(props) => props.$accent};
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.3);
  }

  .top-section {
    position: relative;
    height: 230px;
    flex-shrink: 0;
    border-radius: 17px;
    overflow: hidden;
    background: linear-gradient(
      135deg,
      ${(props) => props.$accent},
      #d95748 65%,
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
    background: #2d2f4b;
    border-bottom-right-radius: 18px;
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
    height: 38px;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    color: white;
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
    opacity: 0.9;
  }

  .website-preview {
    position: absolute;
    inset: 42px 12px 12px;
    overflow: hidden;
    border-radius: 10px;
    background: #17182b;
    border: 2px solid rgba(255, 255, 255, 0.35);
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
    background: rgba(34, 35, 59, 0.4);
    opacity: 0;
    transition: opacity 0.35s;
  }

  &:hover .preview-overlay {
    opacity: 1;
  }

  .preview-overlay span {
    display: flex;
    width: 45px;
    height: 45px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #ef6d58;
    color: white;
    font-size: 20px;
    transform: scale(0.7);
    transition: transform 0.35s;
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
    background: #2d2f4b;
    border-top-left-radius: 12px;
  }

  .preview-notch::before {
    content: "";
    position: absolute;
    left: -12px;
    bottom: 0;
    width: 12px;
    height: 12px;
    border-radius: 0 0 12px 0;
    box-shadow: 4px 4px 0 #2d2f4b;
  }

  .bottom-section {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 20px 17px 16px;
  }

  .category {
    display: inline-block;
    width: fit-content;
    color: ${(props) => props.$accent};
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    line-height: 1.6;
  }

  .project-title {
    margin-top: 8px;
    color: white;
    font-size: 23px;
    font-weight: 800;
    line-height: 1.25;
    transition: color 0.3s;
  }

  &:hover .project-title {
    color: ${(props) => props.$accent};
  }

  .description {
    margin-top: 12px;
    color: #a6a8bb;
    font-size: 13px;
    line-height: 1.8;
    flex: 1;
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
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .footer-value {
    color: #e4e4eb;
    font-size: 11px;
    font-weight: 600;
  }

  .visit-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 10px 12px;
    border-radius: 9px;
    background: #ef6d58;
    color: white;
    font-size: 11px;
    font-weight: 700;
    transition: all 0.3s;
  }

  .visit-button:hover {
    background: #d95748;
    transform: translateY(-2px);
  }

  @media (max-width: 480px) {
    .top-section {
      height: 210px;
    }

    .project-title {
      font-size: 21px;
    }

    .bottom-section {
      padding: 18px 14px 14px;
    }
  }
`;

const StyledComingSoon = styled.div`
  height: 100%;
  min-height: 450px;
  padding: 5px;
  border-radius: 22px;
  background: linear-gradient(
    145deg,
    rgba(239, 109, 88, 0.8),
    rgba(243, 209, 191, 0.45),
    rgba(255, 255, 255, 0.1)
  );
  transition: transform 0.4s ease, box-shadow 0.4s ease;

  &:hover {
    transform: translateY(-7px);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.25);
  }

  .coming-inner {
    position: relative;
    height: 100%;
    min-height: 440px;
    padding: 20px;
    overflow: hidden;
    border-radius: 18px;
    background: #2d2f4b;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  .coming-inner::before,
  .coming-inner::after {
    content: "";
    position: absolute;
    width: 180px;
    height: 180px;
    border-radius: 50%;
    background: rgba(239, 109, 88, 0.12);
    filter: blur(55px);
    pointer-events: none;
  }

  .coming-inner::before {
    top: -70px;
    right: -60px;
  }

  .coming-inner::after {
    bottom: -80px;
    left: -60px;
    background: rgba(243, 209, 191, 0.1);
  }

  .coming-header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 58px;
    padding: 0 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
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

  .coming-number {
    color: #9294aa;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1px;
  }

  .coming-icon {
    position: relative;
    z-index: 1;
    display: flex;
    width: 75px;
    height: 75px;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(239, 109, 88, 0.35);
    border-radius: 22px;
    background: rgba(239, 109, 88, 0.12);
    color: #ef6d58;
    font-size: 32px;
    margin-bottom: 24px;
    transition: transform 0.4s, background 0.4s;
  }

  &:hover .coming-icon {
    transform: rotate(-10deg) scale(1.08);
    background: rgba(239, 109, 88, 0.2);
  }

  .coming-label {
    position: relative;
    z-index: 1;
    color: #ef6d58;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 3px;
    text-transform: uppercase;
  }

  h3 {
    position: relative;
    z-index: 1;
    margin-top: 13px;
    color: white;
    font-size: 27px;
    font-weight: 800;
    line-height: 1.3;
  }

  h3 span {
    color: #ef6d58;
  }

  p {
    position: relative;
    z-index: 1;
    max-width: 290px;
    margin-top: 14px;
    color: #a6a8bb;
    font-size: 13px;
    line-height: 1.8;
  }

  .coming-footer {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px;
    border-top: 1px dashed rgba(255, 255, 255, 0.16);
    color: #a6a8bb;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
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
`;

export default ProjectsGrid;