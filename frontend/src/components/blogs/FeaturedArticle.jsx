import React from "react";
import { motion } from "framer-motion";
import featuredBlog from "../../assets/featuredBlog.svg";

import {
  FaCalendarAlt,
  FaClock,
  FaUser,
  FaBookOpen,
  FaRegBookmark,
} from "react-icons/fa";

const FeaturedArticle = () => {
  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12">

      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#EF6D58]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 lg:mb-16"
        >

          <div className="inline-flex items-center gap-2 bg-white/60 border border-[#EF6D58]/20 rounded-full px-4 py-2">

            <FaRegBookmark className="text-[#EF6D58] text-xs" />

            <span className="text-[#EF6D58] text-xs sm:text-sm font-bold tracking-[2px] uppercase">
              Featured Article
            </span>

          </div>

          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold text-[#391400] leading-tight">
            Editor's <span className="text-[#EF6D58]">Pick.</span>
          </h2>

          <p className="mt-4 text-[#6B4F45] text-sm sm:text-base md:text-lg leading-7 sm:leading-8">
            Handpicked insights, practical knowledge and valuable ideas
            to help you understand technology and grow your business.
          </p>

        </motion.div>

        {/* Featured Article Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 overflow-hidden rounded-[24px] sm:rounded-[30px] bg-white shadow-[0_20px_60px_rgba(57,20,0,0.12)] border border-white/70"
        >

          {/* Image Section */}
          <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[520px] overflow-hidden group">

            <img
              src={featuredBlog}
              alt="Why Every Business Needs a Modern Website"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#22233b]/75 via-transparent to-[#22233b]/10" />

            {/* Image Top Label */}
            <div className="absolute top-5 left-5 sm:top-7 sm:left-7">

              <span className="inline-flex items-center gap-2 bg-white/95 text-[#391400] px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg">

                <span className="w-2 h-2 rounded-full bg-[#EF6D58]" />

                Editor's Choice

              </span>

            </div>

            {/* Image Bottom Content */}
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8">

              <p className="text-[#F3D1BF] text-xs sm:text-sm uppercase tracking-[3px] font-semibold">
                WebSTWK Insights
              </p>

              <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-bold mt-2 max-w-md leading-tight">
                Ideas That Help Businesses Move Forward.
              </h3>

            </div>

          </div>

          {/* Article Content */}
          <div className="p-6 sm:p-9 md:p-10 lg:p-12 flex flex-col justify-center">

            {/* Category & Featured Badge */}
            <div className="flex flex-wrap items-center gap-3">

              <span className="inline-flex items-center gap-2 bg-[#EF6D58]/10 text-[#EF6D58] border border-[#EF6D58]/15 text-xs sm:text-sm px-4 py-2 rounded-full font-bold">

                <FaBookOpen />

                Web Development

              </span>

              <span className="text-[#6B4F45] text-xs sm:text-sm font-medium">
                Featured Read
              </span>

            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#391400] mt-6 leading-[1.2]">

              Why Every Business Needs a Modern Website in 2026

            </h2>

            {/* Description */}
            <p className="text-[#6B4F45] text-sm sm:text-base leading-7 sm:leading-8 mt-5">

              A modern website is more than an online presence. It's your
              digital storefront that builds trust, attracts customers,
              improves SEO and helps grow your business 24/7. Discover
              the essential features every successful business website
              should have.

            </p>

            {/* Divider */}
            <div className="w-full h-px bg-[#391400]/10 my-7" />

            {/* Article Meta */}
            <div className="flex flex-wrap gap-x-6 gap-y-4 text-[#6B4F45] text-xs sm:text-sm">

              <div className="flex items-center gap-2">
                <FaUser className="text-[#EF6D58]" />
                <span>webSTWK</span>
              </div>

              <div className="flex items-center gap-2">
                <FaCalendarAlt className="text-[#EF6D58]" />
                <span>July 2026</span>
              </div>

              <div className="flex items-center gap-2">
                <FaClock className="text-[#EF6D58]" />
                <span>8 min read</span>
              </div>

            </div>

            {/* Featured Label - No Link */}
            <div className="mt-8 flex items-center gap-3">

              <div className="w-11 h-11 shrink-0 rounded-xl bg-[#EF6D58]/10 border border-[#EF6D58]/20 flex items-center justify-center">

                <FaBookOpen className="text-[#EF6D58] text-lg" />

              </div>

              <div>

                <p className="text-[#391400] font-bold text-sm">
                  Featured Article
                </p>

                <p className="text-[#6B4F45] text-xs mt-1">
                  Handpicked by the WebSTWK team
                </p>

              </div>

            </div>

          </div>

        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mt-8 text-center"
        >

          <FaBookOpen className="text-[#EF6D58]" />

          <p className="text-[#6B4F45] text-xs sm:text-sm font-medium">
            Thoughtful reads. Practical knowledge. Better digital decisions.
          </p>

        </motion.div>

      </div>
    </section>
  );
};

export default FeaturedArticle;