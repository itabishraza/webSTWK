import React from "react";
import { motion } from "framer-motion";

import {
  FaStar,
  FaQuoteRight,
  FaArrowRight,
} from "react-icons/fa";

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
    y: 50,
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

const testimonials = [
  {
    name: "Ayesha Khan",
    role: "Business Owner",
    location: "New Delhi, India",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85",
    review:
      "The website design was clean, modern and easy to navigate. The overall experience was smooth, and the attention given to every detail made the final result look truly professional.",
    featured: false,
  },
  {
    name: "Rahul Sharma",
    role: "Startup Founder",
    location: "Gurugram, India",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85",
    review:
      "Really impressed with the development quality. The website works smoothly across devices, the design looks professional, and the communication throughout the project was excellent.",
    featured: true,
  },
  {
    name: "Priya Verma",
    role: "Entrepreneur",
    location: "Noida, India",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=85",
    review:
      "I appreciate the creative approach and attention to detail. The website looks beautiful, feels user-friendly and presents the brand in a much more professional way.",
    featured: false,
  },
];

const HomeTestimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F3D1BF] py-20 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-16"
    >
      {/* Background Decorations */}

      <div className="absolute top-0 left-0 w-72 h-72 bg-[#EF6D58]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-300/20 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="text-[#EF6D58] uppercase tracking-[4px] text-xs sm:text-sm font-bold mb-5">
            Testimonials
          </p>

          <h2 className="text-[#391400] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            What People
            <br />
            Say <span className="text-[#EF6D58]">About Me.</span>
          </h2>

          <p className="text-[#6B4F45] max-w-xl mx-auto mt-6 text-sm sm:text-base leading-7">
            Building meaningful digital experiences and creating
            positive impressions through quality work and collaboration.
          </p>
        </motion.div>

        {/* Testimonial Cards */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch"
        >

          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              variants={cardVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              className={`group relative flex flex-col rounded-2xl sm:rounded-3xl p-7 sm:p-8 border transition-all duration-500 overflow-hidden ${
                item.featured
                  ? "bg-white border-[#EF6D58]/40 shadow-2xl shadow-[#391400]/10 lg:scale-105 lg:z-10"
                  : "bg-[#fff7f3] border-[#e8c6b2] shadow-lg hover:shadow-2xl hover:border-[#EF6D58]/40"
              }`}
            >

              {/* Decorative Quote */}

              <div className="absolute top-6 right-7 text-[#EF6D58]/10 text-6xl group-hover:text-[#EF6D58]/20 transition-colors duration-300">
                <FaQuoteRight />
              </div>

              {/* Rating */}

              <div className="flex items-center gap-1 text-[#F5A623] text-lg mb-7 relative">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Review */}

              <p className="relative text-[#6B4F45] text-sm sm:text-base leading-7 flex-grow">
                "{item.review}"
              </p>

              {/* Divider */}

              <div className="w-full h-px bg-[#e8c6b2] my-7" />

              {/* User Details */}

              <div className="flex items-center gap-4">

                <div className="relative shrink-0">

                  <img
                    src={item.image}
                    alt={`Sample profile image for ${item.name}`}
                    loading="lazy"
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#EF6D58]/30"
                  />

                  <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-500 border-2 border-white" />

                </div>

                <div className="min-w-0">

                  <h3 className="text-[#391400] font-bold text-base sm:text-lg">
                    {item.name}
                  </h3>

                  <p className="text-[#6B4F45] text-xs sm:text-sm mt-1">
                    {item.role}
                  </p>

                  <p className="text-[#9a786b] text-xs mt-1">
                    {item.location}
                  </p>

                </div>

              </div>

              {/* Bottom Accent */}

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#EF6D58] to-orange-300 group-hover:w-full transition-all duration-700" />

            </motion.div>
          ))}

        </motion.div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 sm:mt-20 text-center"
        >

          <p className="text-[#6B4F45] text-sm sm:text-base mb-6">
            Have a project in mind? Let's create something amazing together.
          </p>

          <a
            href="#contact"
            className="group inline-flex items-center gap-3 bg-[#EF6D58] hover:bg-[#d85744] text-white px-7 sm:px-8 py-4 rounded-xl font-semibold shadow-lg shadow-[#EF6D58]/20 hover:-translate-y-1 transition-all duration-300"
          >
            Let's Work Together

            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default HomeTestimonials;