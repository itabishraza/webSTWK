import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaPaperPlane,
  FaEnvelopeOpenText,
  FaCheckCircle,
  FaRegEnvelope,
  FaArrowRight,
  FaBolt,
} from "react-icons/fa";

const Newsletter = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your newsletter API or backend here.
    console.log("Newsletter Subscription:", formData);
  };

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion
      ? false
      : { opacity: 0, y: 35 },
    whileInView: shouldReduceMotion
      ? {}
      : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#EF6D58]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-white/50 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Main Newsletter Card */}
        <motion.div
          {...reveal()}
          className="relative overflow-hidden rounded-[28px] bg-[#22233b] shadow-[0_25px_70px_rgba(34,35,59,0.2)] sm:rounded-[36px]"
        >

          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#EF6D58]/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#F3D1BF]/10 blur-[100px]" />

          {/* Decorative Circles */}
          <div className="pointer-events-none absolute right-10 top-10 hidden h-40 w-40 rounded-full border border-white/10 lg:block" />
          <div className="pointer-events-none absolute right-20 top-20 hidden h-20 w-20 rounded-full border border-[#EF6D58]/30 lg:block" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 px-5 py-10 sm:px-8 sm:py-12 md:px-12 md:py-14 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-16">

            {/* LEFT CONTENT */}
            <motion.div {...reveal(0.1)} className="text-center lg:text-left">

              {/* Icon */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [0, -8, 0] }
                }
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-[#EF6D58]/20 text-3xl text-[#EF6D58] shadow-lg sm:h-20 sm:w-20 sm:text-4xl lg:mx-0"
              >
                <FaEnvelopeOpenText />
              </motion.div>

              {/* Label */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/30 bg-[#EF6D58]/10 px-4 py-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#EF6D58]" />
                <span className="text-xs font-bold uppercase tracking-[2px] text-[#EF6D58]">
                  Stay Connected
                </span>
              </div>

              {/* Heading */}
              <h2 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                Get The Latest
                <br />
                <span className="text-[#EF6D58]">
                  Tech Insights
                </span>
                <br />
                In Your Inbox.
              </h2>

              {/* Description */}
              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8 lg:mx-0">
                Get practical tutorials, React tips, Node.js guides,
                SEO strategies, web development trends, and business
                insights delivered directly to your inbox.
              </p>

              {/* Benefits */}
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">

                {[
                  "Latest Tech Updates",
                  "Practical Tutorials",
                  "No Spam",
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                    whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.12 }}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-200 sm:text-sm"
                  >
                    <FaCheckCircle className="text-[#EF6D58]" />
                    {item}
                  </motion.div>
                ))}

              </div>

              {/* Bottom Branding */}
              <div className="mt-10 hidden items-center gap-3 lg:flex">
                <div className="h-[1px] w-12 bg-[#EF6D58]" />
                <span className="text-xs font-bold tracking-[3px] text-gray-400">
                  WEBSTWK INSIGHTS
                </span>
              </div>

            </motion.div>

            {/* RIGHT FORM */}
            <motion.div
              {...reveal(0.2)}
              className="relative"
            >

              {/* Floating Badge */}
              <div className="absolute -right-2 -top-4 z-20 hidden items-center gap-2 rounded-full border border-white/20 bg-[#EF6D58] px-4 py-2 text-xs font-bold text-white shadow-lg sm:flex">
                <FaBolt />
                Join Our Community
              </div>

              {/* Form Card */}
              <div className="rounded-3xl border border-white/60 bg-white p-5 shadow-2xl sm:p-7 md:p-8">

                {/* Form Header */}
                <div className="mb-7">

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EF6D58]/10 text-xl text-[#EF6D58]">
                    <FaRegEnvelope />
                  </div>

                  <h3 className="text-2xl font-bold text-[#22233b] sm:text-3xl">
                    Subscribe Now
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#6B4F45] sm:text-base">
                    Join developers and business owners receiving
                    valuable digital insights every week.
                  </p>

                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="newsletter-name"
                      className="mb-2 block text-sm font-semibold text-[#391400]"
                    >
                      Your Name
                    </label>

                    <input
                      id="newsletter-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      autoComplete="name"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-[#22233b] outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#EF6D58] focus:bg-white focus:ring-4 focus:ring-[#EF6D58]/10"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="newsletter-email"
                      className="mb-2 block text-sm font-semibold text-[#391400]"
                    >
                      Email Address
                    </label>

                    <input
                      id="newsletter-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      autoComplete="email"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-[#22233b] outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#EF6D58] focus:bg-white focus:ring-4 focus:ring-[#EF6D58]/10"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#EF6D58] px-5 py-4 font-bold text-white shadow-lg shadow-[#EF6D58]/20 transition-all duration-300 hover:bg-[#e65c47] hover:shadow-xl"
                  >
                    Subscribe Now

                    <FaPaperPlane className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </motion.button>

                </form>

                {/* Footer Note */}
                <div className="mt-6 flex items-center justify-center gap-2 border-t border-gray-100 pt-5">
                  <FaCheckCircle className="text-xs text-[#EF6D58]" />
                  <p className="text-center text-xs text-gray-500 sm:text-sm">
                    No spam. Unsubscribe anytime.
                  </p>
                </div>

              </div>

              {/* Bottom Text */}
              <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-white/60">
                <span>Powered by</span>
                <span className="font-bold text-[#EF6D58]">
                  WebSTWK
                </span>
                <FaArrowRight className="text-[#EF6D58]" />
              </div>

            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Newsletter;