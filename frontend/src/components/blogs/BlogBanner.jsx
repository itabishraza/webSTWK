import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaPenNib,
  FaCode,
  FaSearch,
  FaLaptopCode,
  FaBookOpen,
  FaRegLightbulb,
} from "react-icons/fa";

const features = [
  {
    icon: <FaCode />,
    title: "Development Guides",
  },
  {
    icon: <FaSearch />,
    title: "SEO Insights",
  },
  {
    icon: <FaLaptopCode />,
    title: "Latest Technology",
  },
  {
    icon: <FaPenNib />,
    title: "Expert Articles",
  },
];

const BlogBanner = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#22233b] text-white">

      {/* Background Decorations */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-[#EF6D58]/15 blur-[100px]" />

      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#F3D1BF]/10 blur-[100px]" />

      <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-20">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-sm text-gray-400 mb-10"
        >
          <Link
            to="/"
            className="hover:text-[#EF6D58] transition-colors"
          >
            Home
          </Link>

          <span className="text-gray-600">/</span>

          <span className="text-[#EF6D58] font-medium">
            Blog
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            {/* Label */}
            <div className="inline-flex items-center gap-2 border border-[#EF6D58]/30 bg-[#EF6D58]/10 rounded-full px-4 py-2 mb-6">

              <span className="w-2 h-2 rounded-full bg-[#EF6D58] animate-pulse" />

              <span className="text-[#EF6D58] text-xs sm:text-sm font-semibold tracking-[2px] uppercase">
                WebSTWK Insights
              </span>

            </div>

            {/* Heading */}
            <h1 className="text-[34px] sm:text-5xl lg:text-[58px] xl:text-[64px] font-bold leading-[1.15] tracking-tight">

              Learn.
              <span className="text-[#EF6D58]"> Build.</span>

              <br />

              Grow With

              <br />

              Modern
              <span className="text-[#F3D1BF]"> Technology.</span>

            </h1>

            {/* Description */}
            <p className="mt-6 text-gray-300 text-sm sm:text-base lg:text-lg leading-7 sm:leading-8 max-w-xl">

              Explore practical tutorials, development tips and industry
              insights covering React.js, Node.js, SEO, modern web
              technologies and digital growth.

            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 mt-8">

              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  className="flex items-center gap-3 group"
                >

                  <div className="w-9 h-9 shrink-0 rounded-lg bg-[#EF6D58]/10 border border-[#EF6D58]/20 flex items-center justify-center text-[#EF6D58] group-hover:bg-[#EF6D58] group-hover:text-white transition-all duration-300">

                    {feature.icon}

                  </div>

                  <span className="text-sm sm:text-base text-gray-200 group-hover:text-[#F3D1BF] transition-colors">
                    {feature.title}
                  </span>

                </motion.div>
              ))}

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-9">

              <Link
                to="/blog"
                className="inline-flex items-center justify-center gap-3 bg-[#EF6D58] text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-lg shadow-[#EF6D58]/20 hover:bg-[#e85d48] hover:-translate-y-1 transition-all duration-300"
              >
                Read Latest Blogs

                <FaArrowRight className="text-sm" />

              </Link>

              <Link
                to="/blog"
                className="inline-flex items-center justify-center gap-3 border border-white/20 text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base hover:bg-white hover:text-[#22233b] transition-all duration-300"
              >
                Browse Categories

                <FaBookOpen />

              </Link>

            </div>

          </motion.div>

          {/* RIGHT FEATURE CARD */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >

            {/* Glow */}
            <div className="absolute inset-5 bg-[#EF6D58]/15 blur-[70px] rounded-full" />

            <div className="relative w-full max-w-[430px]">

              {/* Main Card */}
              <div className="relative overflow-hidden rounded-[28px] bg-[#2B2D49] border border-white/10 shadow-2xl">

                {/* Card Header */}
                <div className="relative overflow-hidden bg-gradient-to-br from-[#EF6D58] to-[#F3D1BF] p-6 sm:p-8">

                  <div className="absolute -top-16 -right-12 w-48 h-48 rounded-full border-[25px] border-white/10" />

                  <div className="absolute -bottom-20 -left-12 w-48 h-48 rounded-full bg-white/10 blur-2xl" />

                  <div className="relative flex items-center justify-between">

                    <div className="flex items-center gap-2">

                      <span className="w-2.5 h-2.5 rounded-full bg-white/90" />

                      <span className="w-2.5 h-2.5 rounded-full bg-white/60" />

                      <span className="w-2.5 h-2.5 rounded-full bg-white/40" />

                    </div>

                    <span className="text-xs font-semibold tracking-[2px] text-[#391400]/70 uppercase">
                      WebSTWK Blog
                    </span>

                  </div>

                  {/* Icon */}
                  <div className="relative mt-10 flex justify-center">

                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[28px] bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-xl">

                      <FaPenNib className="text-5xl sm:text-6xl text-white" />

                    </div>

                  </div>

                  <div className="relative mt-6 text-center">

                    <p className="text-[#391400]/70 text-xs font-bold tracking-[3px] uppercase">
                      Knowledge Hub
                    </p>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[#391400] mt-2">
                      Ideas Into Insights.
                    </h3>

                  </div>

                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8">

                  <div className="flex items-center justify-between gap-3 mb-6">

                    <div>
                      <p className="text-gray-400 text-xs uppercase tracking-[2px] font-semibold">
                        Explore & Learn
                      </p>

                      <h3 className="text-xl sm:text-2xl font-bold mt-2">
                        Weekly Tech Insights
                      </h3>
                    </div>

                    <div className="w-11 h-11 shrink-0 rounded-xl bg-[#EF6D58]/10 flex items-center justify-center text-[#EF6D58] text-xl">
                      <FaRegLightbulb />
                    </div>

                  </div>

                  <p className="text-gray-400 text-sm leading-7">
                    Stay ahead with practical knowledge, useful resources
                    and fresh perspectives from the world of technology.
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mt-7">

                    <div className="rounded-2xl bg-[#22233b] border border-white/5 p-4">

                      <h4 className="text-2xl sm:text-3xl font-bold text-[#EF6D58]">
                        50+
                      </h4>

                      <p className="text-gray-400 text-xs sm:text-sm mt-1">
                        Articles
                      </p>

                    </div>

                    <div className="rounded-2xl bg-[#22233b] border border-white/5 p-4">

                      <h4 className="text-2xl sm:text-3xl font-bold text-[#EF6D58]">
                        10+
                      </h4>

                      <p className="text-gray-400 text-xs sm:text-sm mt-1">
                        Tech Topics
                      </p>

                    </div>

                  </div>

                  {/* Bottom Tag */}
                  <div className="mt-5 rounded-xl bg-[#EF6D58]/10 border border-[#EF6D58]/20 px-4 py-4 flex items-center justify-center gap-2">

                    <FaCode className="text-[#EF6D58]" />

                    <span className="text-[#F3D1BF] text-sm font-semibold tracking-wide">
                      Learn • Build • Grow
                    </span>

                  </div>

                </div>

              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-5 -right-2 sm:-right-5 bg-white text-[#22233b] rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
              >

                <div className="w-9 h-9 rounded-lg bg-[#EF6D58]/10 flex items-center justify-center text-[#EF6D58]">
                  <FaLaptopCode />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Stay Updated
                  </p>

                  <p className="text-sm font-bold">
                    Tech & Innovation
                  </p>
                </div>

              </motion.div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default BlogBanner;