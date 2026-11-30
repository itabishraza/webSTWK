import React from "react";
import { motion } from "framer-motion";

import {
  FaCalendarAlt,
  FaClock,
  FaArrowRight,
  FaBookOpen,
  FaRegBookmark,
} from "react-icons/fa";

import blog1 from "../../assets/blog1.svg";
import blog2 from "../../assets/blog2.svg";
import blog3 from "../../assets/blog3.svg";
import blog4 from "../../assets/blog4.svg";
import blog5 from "../../assets/blog5.svg";
import blog6 from "../../assets/blog6.svg";

const blogs = [
  {
    image: blog1,
    category: "Web Development",
    title: "10 Features Every Business Website Should Have",
    description:
      "Discover the essential features that make a modern business website fast, secure and customer-friendly.",
    date: "July 2026",
    read: "6 min read",
    number: "01",
  },
  {
    image: blog2,
    category: "React.js",
    title: "Why React is the Best Choice for Modern Websites",
    description:
      "Learn why React.js is trusted by startups and enterprises for building scalable web applications.",
    date: "July 2026",
    read: "8 min read",
    number: "02",
  },
  {
    image: blog3,
    category: "SEO",
    title: "SEO Tips to Rank Your Website Higher",
    description:
      "Simple SEO strategies that help improve search rankings and attract more visitors.",
    date: "July 2026",
    read: "7 min read",
    number: "03",
  },
  {
    image: blog4,
    category: "Performance",
    title: "Speed Up Your Website in 5 Easy Steps",
    description:
      "Improve loading speed, Core Web Vitals and user experience using modern optimization techniques.",
    date: "July 2026",
    read: "5 min read",
    number: "04",
  },
  {
    image: blog5,
    category: "Node.js",
    title: "Building Secure APIs with Node.js & Express",
    description:
      "Best practices for authentication, security and scalable backend development.",
    date: "July 2026",
    read: "9 min read",
    number: "05",
  },
  {
    image: blog6,
    category: "Business",
    title: "How a Website Helps Grow Your Business",
    description:
      "Understand how a professional website increases trust, leads and long-term business growth.",
    date: "July 2026",
    read: "6 min read",
    number: "06",
  },
];

const BlogGrid = () => {
  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12">

      {/* Background Decorations */}
      <div className="absolute top-20 -left-32 w-72 h-72 bg-white/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-[#EF6D58]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 lg:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white/60 border border-[#EF6D58]/20 rounded-full px-4 py-2">

            <FaBookOpen className="text-[#EF6D58] text-xs" />

            <span className="text-[#EF6D58] text-xs sm:text-sm font-bold tracking-[2px] uppercase">
              Latest Articles
            </span>

          </div>

          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold text-[#391400] leading-tight">

            Explore Our

            <span className="text-[#EF6D58]"> Latest Blogs.</span>

          </h2>

          <p className="mt-5 text-sm sm:text-base md:text-lg text-[#6B4F45] leading-7 sm:leading-8">

            Stay updated with practical guides, tutorials, development
            tips and digital marketing insights from WebSTWK.

          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

          {blogs.map((blog, index) => (

            <motion.article
              key={blog.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.1,
              }}
              className="group flex flex-col bg-white rounded-[24px] overflow-hidden border border-white/70 shadow-[0_10px_35px_rgba(57,20,0,0.07)] hover:shadow-[0_20px_45px_rgba(57,20,0,0.14)] hover:-translate-y-2 transition-all duration-500"
            >

              {/* Image Section */}
              <div className="relative h-56 sm:h-52 lg:h-60 overflow-hidden bg-[#F8E8DF]">

                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#22233b]/50 via-transparent to-transparent" />

                {/* Category */}
                <div className="absolute top-4 left-4">

                  <span className="inline-flex items-center bg-white/95 backdrop-blur-sm text-[#EF6D58] px-4 py-2 rounded-full text-xs font-bold shadow-md">

                    {blog.category}

                  </span>

                </div>

                {/* Article Number */}
                <div className="absolute bottom-4 right-4">

                  <span className="text-white/90 text-sm font-bold tracking-widest">
                    {blog.number} / 06
                  </span>

                </div>

              </div>

              {/* Card Content */}
              <div className="flex flex-col flex-1 p-5 sm:p-6 lg:p-7">

                {/* Category Label */}
                <div className="flex items-center gap-2">

                  <span className="w-7 h-[2px] bg-[#EF6D58]" />

                  <span className="text-[#EF6D58] uppercase tracking-[2px] text-[11px] sm:text-xs font-bold">
                    {blog.category}
                  </span>

                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-[21px] font-bold text-[#391400] mt-4 leading-snug group-hover:text-[#EF6D58] transition-colors duration-300">

                  {blog.title}

                </h3>

                {/* Description */}
                <p className="text-[#6B4F45] text-sm leading-7 mt-3 flex-1">

                  {blog.description}

                </p>

                {/* Divider */}
                <div className="h-px bg-[#391400]/10 mt-6 mb-5" />

                {/* Meta Information */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#6B4F45]">

                  <div className="flex items-center gap-2">

                    <FaCalendarAlt className="text-[#EF6D58]" />

                    <span>{blog.date}</span>

                  </div>

                  <div className="flex items-center gap-2">

                    <FaClock className="text-[#EF6D58]" />

                    <span>{blog.read}</span>

                  </div>

                </div>

                {/* Bottom Label */}
                <div className="mt-6 flex items-center justify-between">

                  <div className="flex items-center gap-2">

                    <div className="w-8 h-8 rounded-full bg-[#EF6D58]/10 flex items-center justify-center">

                      <FaRegBookmark className="text-[#EF6D58] text-xs" />

                    </div>

                    <span className="text-[#391400] text-xs font-bold">
                      WebSTWK Insights
                    </span>

                  </div>

                  <div className="w-9 h-9 rounded-full bg-[#EF6D58]/10 flex items-center justify-center text-[#EF6D58] group-hover:bg-[#EF6D58] group-hover:text-white transition-all duration-300">

                    <FaArrowRight className="-rotate-45 text-sm" />

                  </div>

                </div>

              </div>

            </motion.article>

          ))}

        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 sm:mt-16 text-center"
        >

          <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-white/60 border border-white/80 rounded-full px-5 py-3">

            <FaBookOpen className="text-[#EF6D58]" />

            <p className="text-[#6B4F45] text-xs sm:text-sm font-semibold">
              Learn Something New. Build Something Better.
            </p>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default BlogGrid;