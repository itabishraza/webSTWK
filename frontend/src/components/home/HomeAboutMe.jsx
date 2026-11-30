import React from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

import {
  FaLaptopCode,
  FaReact,
  FaRocket,
  FaArrowRight,
} from "react-icons/fa";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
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

const HomeAboutMe = () => {
  const stats = [
    {
      icon: <FaLaptopCode />,
      number: 95,
      suffix: "+",
      title: "Projects & Digital Solutions",
      description:
        "Websites and applications built to solve real business challenges.",
    },
    {
      icon: <FaReact />,
      number: null,
      label: "MERN",
      title: "Full Stack Development",
      description:
        "Creating complete web applications with modern frontend and backend technologies.",
    },
    {
      icon: <FaRocket />,
      number: null,
      label: "100%",
      title: "Commitment to Quality",
      description:
        "Focused on clean code, responsive layouts and seamless user experiences.",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F3D1BF] py-20 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-16"
    >
      {/* Background Decorations */}

      <div className="absolute top-0 right-0 w-72 h-72 bg-[#EF6D58]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-300/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* About Section */}

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Image */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-[480px]">

              {/* Background Shape */}

              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 w-full h-full rounded-[30px] bg-[#EF6D58]/30" />

              {/* Main Image */}

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative overflow-hidden rounded-[30px] shadow-2xl border-4 border-white/50"
              >
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85"
                  alt="Modern web development workspace with laptop and coding setup"
                  className="w-full h-[300px] sm:h-[380px] md:h-[450px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#391400]/40 via-transparent to-transparent" />

                {/* Image Bottom Text */}

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white text-sm uppercase tracking-[3px] font-semibold">
                    Creative Developer
                  </p>

                  <h3 className="text-white text-2xl sm:text-3xl font-bold mt-2">
                    Building Digital Experiences.
                  </h3>
                </div>
              </motion.div>

              {/* Floating Badge */}

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -right-2 sm:-right-6 bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EF6D58] flex items-center justify-center text-white text-xl">
                  <FaLaptopCode />
                </div>

                <div>
                  <p className="text-[#391400] font-bold text-lg">
                    Full Stack
                  </p>

                  <p className="text-[#6B4F45] text-xs">
                    Web Developer
                  </p>
                </div>
              </motion.div>

            </div>
          </motion.div>

          {/* Content */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center lg:text-left"
          >

            <motion.p
              variants={fadeUp}
              className="uppercase tracking-[4px] text-[#EF6D58] text-sm font-bold mb-5"
            >
              About Me
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-[#391400] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            >
              Full Stack
              <br />
              Web Developer
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg sm:text-xl font-semibold text-[#391400]"
            >
              Turning Ideas Into Scalable Web Applications
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-[#6B4F45] leading-7 sm:leading-8 text-sm sm:text-base"
            >
              I'm <strong className="text-[#391400]">Tabish Raza</strong>,
              a Full Stack Developer specializing in React.js, Next.js,
              Node.js, Express.js, MongoDB, and modern web technologies.

              I build fast, scalable, and responsive web applications
              that help startups and businesses grow online.
            </motion.p>

            {/* Skills */}

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap justify-center lg:justify-start gap-2 mt-7"
            >
              {[
                "React.js",
                "Next.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "Tailwind CSS",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full bg-white/70 text-[#391400] text-xs sm:text-sm font-semibold border border-[#EF6D58]/20 hover:bg-[#EF6D58] hover:text-white transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </motion.div>

            {/* Hire Me Button */}

            <motion.div
              variants={fadeUp}
              className="flex justify-center lg:justify-start mt-9"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 bg-[#EF6D58] hover:bg-[#d85744] text-white px-7 sm:px-8 py-4 rounded-xl font-semibold shadow-lg shadow-[#EF6D58]/20 hover:-translate-y-1 transition-all duration-300"
              >
                Hire Me

                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

          </motion.div>

        </div>

        {/* Stats Section */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-24"
        >

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              className="group relative bg-white rounded-2xl p-7 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white overflow-hidden"
            >

              {/* Background Decoration */}

              <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#EF6D58]/5 rounded-full group-hover:scale-150 transition-transform duration-700" />

              <div className="relative">

                {/* Icon */}

                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#EF6D58] text-white flex items-center justify-center text-2xl mb-6 group-hover:rotate-6 group-hover:scale-105 transition-all duration-300">
                  {stat.icon}
                </div>

                {/* Number */}

                <h3 className="text-4xl sm:text-5xl font-bold text-[#391400]">
                  {stat.number !== null ? (
                    <>
                      <CountUp
                        end={stat.number}
                        duration={3}
                        enableScrollSpy
                        scrollSpyOnce
                      />
                      {stat.suffix}
                    </>
                  ) : (
                    stat.label
                  )}
                </h3>

                {/* Title */}

                <h4 className="mt-3 text-[#391400] text-lg font-bold">
                  {stat.title}
                </h4>

                {/* Description */}

                <p className="mt-2 text-[#6B4F45] text-sm leading-6">
                  {stat.description}
                </p>

                {/* Bottom Accent */}

                <div className="mt-6 h-1 w-12 rounded-full bg-[#EF6D58] group-hover:w-full transition-all duration-500" />

              </div>

            </motion.div>
          ))}

        </motion.div>

      </div>
    </section>
  );
};

export default HomeAboutMe;