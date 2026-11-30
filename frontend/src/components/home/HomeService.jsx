import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaLaptopCode,
  FaPalette,
  FaServer,
} from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: <FaLaptopCode />,
    number: "01",
    title: "Web Development",
    description:
      "I create modern, fast, and fully responsive websites tailored to your business needs. From professional business websites to dynamic web applications, I build digital experiences that engage visitors and help your business grow.",
    link: "/services/web-development",
    featured: false,
  },
  {
    icon: <FaPalette />,
    number: "02",
    title: "Website Redesign",
    description:
      "Give your existing website a fresh and modern look. I redesign outdated websites with clean layouts, improved user experience, responsive designs, and modern functionality to make your online presence stand out.",
    link: "/services/website-redesign",
    featured: true,
  },
  {
    icon: <FaServer />,
    number: "03",
    title: "Website Maintenance",
    description:
      "Keep your website secure, updated, and running smoothly. I provide regular maintenance, bug fixes, performance improvements, content updates, and technical support to ensure your website stays reliable.",
    link: "/services/website-maintenance",
    featured: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const HomeService = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F3D1BF] py-16 sm:py-20 md:py-28 px-4 sm:px-8 lg:px-16"
    >
      {/* Background Decorations */}

      <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#EF6D58]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-white/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-14 md:mb-20"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "1px" }}
            whileInView={{ opacity: 1, letterSpacing: "4px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[#EF6D58] uppercase text-xs sm:text-sm font-bold mb-5"
          >
            Services
          </motion.p>

          <h2 className="text-[#391400] text-3xl sm:text-4xl md:text-5xl lg:text-[58px] font-bold leading-[1.15] tracking-tight">
            How I Can Help
            <br className="hidden sm:block" />

            <span className="relative inline-block mt-1">
              Your Business

              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                  delay: 0.4,
                }}
                className="absolute -bottom-2 left-0 h-1 bg-[#EF6D58] rounded-full"
              />
            </span>
          </h2>

          <p className="text-[#6B4F45] max-w-xl mx-auto mt-7 text-sm sm:text-base leading-7">
            From creative designs to powerful development, I provide
            digital solutions that help your business grow.
          </p>
        </motion.div>

        {/* Service Cards */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.number}
              variants={cardVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              whileTap={{ scale: 0.98 }}
              className={`group relative overflow-hidden rounded-[24px] sm:rounded-2xl border p-6 sm:p-8 flex flex-col min-h-[350px] sm:min-h-[390px] transition-all duration-500 ${
                service.featured
                  ? "bg-white border-white shadow-xl shadow-[#391400]/10"
                  : "bg-[#F8DFD1] border-[#e8bda8] hover:bg-white hover:shadow-xl"
              }`}
            >
              {/* Background Decoration */}

              <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#EF6D58]/[0.07] group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

              <div className="absolute -bottom-16 -left-16 w-36 h-36 rounded-full bg-[#EF6D58]/[0.05] group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

              {/* Top Row */}

              <div className="relative flex items-center justify-between mb-8">
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] rounded-[20px] bg-[#EF6D58] text-white text-2xl sm:text-3xl flex items-center justify-center shadow-lg shadow-[#EF6D58]/25"
                >
                  {service.icon}
                </motion.div>

                <span className="text-4xl sm:text-5xl font-bold text-[#391400]/10">
                  {service.number}
                </span>
              </div>

              {/* Content */}

              <div className="relative flex-grow">
                <h3 className="text-[21px] sm:text-2xl font-bold text-[#391400] mb-3 group-hover:text-[#EF6D58] transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-[#6B4F45] text-[14px] sm:text-base leading-[1.8]">
                  {service.description}
                </p>
              </div>

              {/* Learn More Link */}

              <div className="relative mt-7 pt-5 border-t border-[#391400]/10">
                <Link
                  to={service.link}
                  className="flex items-center justify-between w-full text-[#391400] font-semibold text-sm sm:text-base"
                >
                  <span className="flex items-center gap-3 group-hover:text-[#EF6D58] transition-colors">
                    <span className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center group-hover:bg-[#EF6D58] group-hover:text-white transition-all duration-300">
                      <ArrowUpRight size={19} />
                    </span>

                    Learn More
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-[#EF6D58] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                  />
                </Link>
              </div>

              {/* Bottom Accent */}

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#EF6D58] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center mt-12 sm:mt-14"
        >
          <p className="text-[#6B4F45] text-sm sm:text-base">
            Have a project in mind?{" "}
            <a
              href="#contact"
              className="inline-flex items-center gap-1 text-[#EF6D58] font-bold hover:gap-2 transition-all duration-300"
            >
              Let's work together
              <ArrowUpRight size={17} />
            </a>
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default HomeService;