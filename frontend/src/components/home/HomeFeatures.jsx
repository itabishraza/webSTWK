import React from "react";
import { motion } from "framer-motion";
import FeaturePic from "../../assets/FeaturePic.svg";

import {
  FaCheck,
  FaArrowRight,
  FaCode,
  FaLaptopCode,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const HomeFeatures = () => {
  const features = [
    {
      icon: <FaLaptopCode />,
      title: "Responsive & Modern UI Design",
      description:
        "Clean, attractive and mobile-friendly interfaces that deliver a smooth experience on every device.",
    },
    {
      icon: <FaServer />,
      title: "Scalable Backend Development",
      description:
        "Reliable backend systems designed to handle business requirements and future growth.",
    },
    {
      icon: <FaShieldAlt />,
      title: "REST APIs & Authentication",
      description:
        "Secure API integrations, user authentication and role-based access control.",
    },
    {
      icon: <FaCode />,
      title: "Clean Code & Best Practices",
      description:
        "Maintainable, reusable and well-structured code for long-term performance.",
    },
  ];

  return (
    <>
      {/* Features Section */}

      <section className="relative overflow-hidden bg-[#22233b] py-20 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-16">

        {/* Background Decorations */}

        <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/10 rounded-full blur-[110px] pointer-events-none" />

        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Left Side */}

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center lg:text-left"
            >

              <motion.p
                variants={fadeUp}
                className="text-[#EF6D58] uppercase tracking-[4px] text-sm font-bold mb-5"
              >
                Features
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              >
                Why Work
                <br className="hidden sm:block" />
                With <span className="text-[#EF6D58]">Me?</span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-gray-400 mt-6 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 max-w-lg mx-auto lg:mx-0"
              >
                I create scalable, responsive and user-friendly web
                applications that help businesses grow online. My focus
                is on combining modern design with powerful functionality.
              </motion.p>

              {/* Features List */}

              <motion.div
                variants={containerVariants}
                className="mt-10 space-y-4 sm:space-y-5"
              >

                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    variants={fadeUp}
                    whileHover={{
                      x: 8,
                      transition: { duration: 0.3 },
                    }}
                    className="group flex items-start gap-4 text-left p-4 rounded-2xl border border-white/5 hover:border-[#EF6D58]/30 hover:bg-white/5 transition-all duration-300"
                  >

                    {/* Icon */}

                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#EF6D58] flex items-center justify-center text-white shrink-0 text-lg group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 shadow-lg shadow-orange-500/20">
                      {feature.icon}
                    </div>

                    {/* Content */}

                    <div>
                      <h3 className="text-white text-base sm:text-lg font-semibold group-hover:text-[#EF6D58] transition-colors duration-300">
                        {feature.title}
                      </h3>

                      <p className="text-gray-400 text-xs sm:text-sm leading-6 mt-1">
                        {feature.description}
                      </p>
                    </div>

                    {/* Check Icon */}

                    <div className="hidden sm:flex ml-auto w-7 h-7 rounded-full border border-white/10 items-center justify-center text-[#EF6D58] shrink-0">
                      <FaCheck size={11} />
                    </div>

                  </motion.div>
                ))}

              </motion.div>

            </motion.div>

            {/* Right Side Image */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center items-center"
            >

              <div className="relative w-full max-w-[480px]">

                {/* Background Circle */}

                <div className="absolute w-[75%] aspect-square rounded-full bg-[#EF6D58]/10 blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

                {/* Decorative Circle */}

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-[5%] border border-dashed border-[#EF6D58]/30 rounded-full"
                />

                {/* Main Image */}

                <motion.img
                  src={FeaturePic}
                  alt="Web developer creating modern digital solutions"
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 w-[260px] sm:w-[320px] md:w-[400px] lg:w-[480px] max-w-full drop-shadow-2xl"
                />

                {/* Floating Badge 1 */}

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-[12%] -left-1 sm:left-0 z-20 bg-[#30314d] border border-white/10 shadow-xl rounded-xl px-4 py-3 flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#EF6D58] text-white flex items-center justify-center">
                    <FaCode />
                  </div>

                  <div>
                    <p className="text-white text-xs font-bold">
                      Clean Code
                    </p>
                    <p className="text-gray-400 text-[10px]">
                      Best Practices
                    </p>
                  </div>
                </motion.div>

                {/* Floating Badge 2 */}

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-[12%] -right-1 sm:right-0 z-20 bg-[#30314d] border border-white/10 shadow-xl rounded-xl px-4 py-3 flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-green-500 text-white flex items-center justify-center">
                    <FaCheck />
                  </div>

                  <div>
                    <p className="text-white text-xs font-bold">
                      Fully Responsive
                    </p>
                    <p className="text-gray-400 text-[10px]">
                      All Devices
                    </p>
                  </div>
                </motion.div>

              </div>

            </motion.div>

          </div>

        </div>
      </section>

      {/* CTA Section */}

      <section className="relative overflow-hidden bg-[#dca389] py-16 sm:py-20 px-5 sm:px-8 lg:px-16">

        {/* Background Decorations */}

        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#EF6D58]/20 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-6xl mx-auto"
        >

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 text-center lg:text-left">

            {/* CTA Content */}

            <div className="max-w-xl">

              <p className="text-[#EF6D58] uppercase tracking-[4px] text-xs sm:text-sm font-bold">
                Get Started
              </p>

              <h3 className="text-[#391400] text-3xl sm:text-4xl md:text-5xl font-bold mt-4 leading-tight">
                Let's Build Your
                <br />
                Next <span className="text-[#EF6D58]">Project.</span>
              </h3>

              <p className="text-[#6B4F45] mt-5 text-sm sm:text-base leading-7 max-w-md mx-auto lg:mx-0">
                Have an idea? Let's turn it into a powerful digital
                experience with modern design and reliable development.
              </p>

              {/* Contact Button */}

              <a
                href="#contact"
                className="group inline-flex items-center gap-3 mt-8 bg-[#EF6D58] text-white px-7 sm:px-8 py-4 rounded-xl font-semibold hover:bg-[#d85744] hover:-translate-y-1 shadow-lg shadow-[#EF6D58]/20 transition-all duration-300"
              >
                Contact Me

                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>

            </div>

            {/* CTA Right Content */}

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative max-w-md w-full bg-white/30 backdrop-blur-sm border border-white/30 rounded-3xl p-7 sm:p-9 text-left"
            >

              <div className="w-14 h-14 rounded-2xl bg-[#EF6D58] text-white flex items-center justify-center text-2xl mb-6">
                <FaLaptopCode />
              </div>

              <h4 className="text-[#391400] text-xl sm:text-2xl font-bold">
                Have a Project Idea?
              </h4>

              <p className="text-[#6B4F45] text-sm sm:text-base leading-7 mt-3">
                Whether you need a portfolio website, business website,
                backend API or a complete full stack application,
                let's make it happen.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <span className="w-8 h-8 rounded-full bg-[#EF6D58] border-2 border-[#e8b49b]" />
                  <span className="w-8 h-8 rounded-full bg-[#391400] border-2 border-[#e8b49b]" />
                  <span className="w-8 h-8 rounded-full bg-white border-2 border-[#e8b49b]" />
                </div>

                <p className="text-[#391400] text-xs sm:text-sm font-semibold">
                  Let's create something great.
                </p>
              </div>

            </motion.div>

          </div>

        </motion.div>

      </section>
    </>
  );
};

export default HomeFeatures;