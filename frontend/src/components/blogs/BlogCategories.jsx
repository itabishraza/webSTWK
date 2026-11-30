import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaLaptopCode,
  FaReact,
  FaNodeJs,
  FaSearch,
  FaPaintBrush,
  FaBriefcase,
  FaArrowRight,
} from "react-icons/fa";

const categories = [
  {
    icon: <FaLaptopCode />,
    title: "Web Development",
    posts: "18 Articles",
    code: "WEB-001",
    description: "Explore modern websites, development tools and techniques.",
    color: "#EF6D58",
  },
  {
    icon: <FaReact />,
    title: "React.js",
    posts: "12 Articles",
    code: "RCT-002",
    description: "Learn React concepts, hooks, components and best practices.",
    color: "#38BDF8",
  },
  {
    icon: <FaNodeJs />,
    title: "Node.js",
    posts: "10 Articles",
    code: "NOD-003",
    description: "Discover backend development, APIs and server-side tools.",
    color: "#65A30D",
  },
  {
    icon: <FaSearch />,
    title: "SEO",
    posts: "8 Articles",
    code: "SEO-004",
    description: "Improve search rankings and grow your online visibility.",
    color: "#F59E0B",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX",
    posts: "9 Articles",
    code: "UIX-005",
    description: "Explore creative interfaces and user-friendly experiences.",
    color: "#EC4899",
  },
  {
    icon: <FaBriefcase />,
    title: "Business",
    posts: "14 Articles",
    code: "BUS-006",
    description: "Ideas and insights to grow your digital business.",
    color: "#A78BFA",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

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

const BlogCategories = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#22233b] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#EF6D58]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#F3D1BF]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14 lg:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/30 bg-[#EF6D58]/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#EF6D58] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#EF6D58]" />
            Explore Topics
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            Browse By{" "}
            <span className="text-[#EF6D58]">Topic</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl px-2 text-sm leading-7 text-gray-400 sm:text-base">
            Explore articles covering modern web development, programming,
            SEO, UI/UX, business growth and the latest technologies.
          </p>
        </motion.div>

        {/* Category Ticket Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
        >
          {categories.map((item, index) => (
            <motion.div
              key={item.code}
              variants={shouldReduceMotion ? {} : cardVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -8,
                      transition: { duration: 0.25 },
                    }
              }
              className="group relative min-w-0"
            >
              <div className="relative flex min-h-[220px] overflow-hidden rounded-2xl border border-[#e8e8e8] bg-white shadow-lg transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(0,0,0,0.25)] sm:min-h-[235px]">

                {/* Left Ticket Section */}
                <div
                  className="relative flex w-[92px] shrink-0 flex-col items-center justify-center sm:w-[105px]"
                  style={{ backgroundColor: item.color }}
                >
                  {/* Category Icon */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-2xl text-white shadow-inner transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16 sm:text-3xl">
                    {item.icon}
                  </div>

                  <span className="mt-4 text-[9px] font-bold tracking-[1.5px] text-white/90 sm:text-[10px]">
                    TOPIC {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Decorative Barcode */}
                  <div className="mt-5 flex h-6 items-end gap-[3px] opacity-70">
                    {[12, 20, 15, 23, 10, 19, 13, 22, 16].map(
                      (height, i) => (
                        <span
                          key={i}
                          className="w-[2px] rounded-full bg-white"
                          style={{ height: `${height}px` }}
                        />
                      )
                    )}
                  </div>

                  {/* Ticket Notches */}
                  <span className="absolute -right-[11px] -top-[11px] h-[22px] w-[22px] rounded-full bg-[#22233b]" />
                  <span className="absolute -right-[11px] -bottom-[11px] h-[22px] w-[22px] rounded-full bg-[#22233b]" />
                </div>

                {/* Dotted Separator */}
                <div className="relative flex w-5 shrink-0 items-center justify-center">
                  <div className="h-[75%] border-l-2 border-dashed border-gray-300" />
                </div>

                {/* Right Content Section */}
                <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">

                  {/* Top Label */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-gray-400 sm:text-[10px]">
                      WEBSTWK INSIGHTS
                    </span>

                    <span className="rounded-md bg-gray-100 px-2 py-1 text-[9px] font-bold text-gray-500 sm:text-[10px]">
                      {item.code}
                    </span>
                  </div>

                  {/* Category Details */}
                  <div className="my-4">
                    <h3 className="text-lg font-bold leading-snug text-[#22233b] transition-colors duration-300 group-hover:text-[#EF6D58] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-gray-500 sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Details */}
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-gray-500">
                        {item.posts}
                      </span>

                      <FaArrowRight className="text-sm text-[#EF6D58] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>

                    {/* Progress Line */}
                    <div className="h-[3px] overflow-hidden rounded-full bg-gray-200">
                      <div
                        className="h-full w-0 rounded-full transition-all duration-500 group-hover:w-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* Bottom Ticket Shadow */}
              <div className="absolute -bottom-1 left-4 right-4 -z-10 h-4 rounded-b-2xl bg-black/20 blur-sm transition-all duration-300 group-hover:bottom-[-7px]" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center sm:mt-16"
        >
          <p className="text-sm font-medium tracking-wide text-gray-400 sm:text-base">
            Learn Something New.{" "}
            <span className="text-[#EF6D58]">
              Build Something Better.
            </span>
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default BlogCategories;