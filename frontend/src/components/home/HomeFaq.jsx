import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaChevronDown,
  FaArrowRight,
  FaQuestionCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";

// FAQ Data
const faqs = [
  {
    question: "What technologies do you work with?",
    answer:
      "I work with React.js, Next.js, JavaScript, TypeScript, Node.js, Express.js, MongoDB, Tailwind CSS, and other modern web technologies to build fast, scalable, and user-friendly applications.",
  },
  {
    question: "Can you build full-stack web applications?",
    answer:
      "Yes! I develop complete full-stack web applications, including responsive frontend interfaces, backend APIs, database integration, authentication, and admin dashboards using the MERN stack.",
  },
  {
    question: "Do you create portfolio and business websites?",
    answer:
      "Absolutely! I create modern, responsive, and professional websites for individuals, startups, and businesses that help establish a strong online presence.",
  },
  {
    question: "Can you deploy applications?",
    answer:
      "Yes. I can configure and deploy websites and applications using platforms like Vercel, Netlify, Render, and Cloudflare, making them accessible to users online.",
  },
  {
    question: "Do you provide website maintenance and support?",
    answer:
      "Yes. I can help with bug fixes, performance improvements, content updates, feature enhancements, and ongoing technical support to keep your website running smoothly.",
  },
  {
    question: "How can I start a project with you?",
    answer:
      "Getting started is simple! Contact me with your project idea, requirements, and goals. We can discuss the scope, timeline, and best approach to bring your idea to life.",
  },
];

export default function HomeFaq() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-[#22233b] px-5 py-20 sm:px-8 sm:py-24 lg:px-6">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#EF6D58]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#EF6D58]/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:sticky lg:top-28"
          >
            {/* Label */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#EF6D58]" />

              <p className="text-sm font-semibold uppercase tracking-[4px] text-[#EF6D58]">
                FAQ
              </p>
            </div>

            {/* Heading */}
            <h2 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[52px]">
              Frequently Asked
              <br />
              <span className="text-[#EF6D58]">Questions</span>
            </h2>

            {/* Description */}
            <p className="mb-8 max-w-md text-base leading-8 text-gray-400 sm:text-lg">
              Have questions about my services or development process?
              Find answers to some of the most common questions below.
            </p>

            {/* Contact Card */}
            <div className="max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:border-[#EF6D58]/40 hover:bg-white/[0.07] sm:p-7">

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EF6D58]/15 text-xl text-[#EF6D58]">
                <FaQuestionCircle />
              </div>

              <h3 className="mb-2 text-xl font-semibold text-white">
                Still have questions?
              </h3>

              <p className="mb-5 text-sm leading-7 text-gray-400">
                Let's discuss your project and find the right solution
                for your business.
              </p>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-lg bg-[#EF6D58] px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e85d48] hover:shadow-lg hover:shadow-[#EF6D58]/20"
              >
                Contact Me

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT FAQ ACCORDION */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    isActive
                      ? "border-[#EF6D58]/50 bg-white shadow-xl shadow-black/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  {/* Question Button */}
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isActive}
                    aria-controls={`faq-answer-${index}`}
                    className={`flex w-full items-center justify-between gap-4 p-5 text-left transition-all duration-300 sm:p-6 ${
                      isActive ? "text-[#391400]" : "text-white"
                    }`}
                  >
                    <span className="flex items-center gap-4">

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-all duration-300 ${
                          isActive
                            ? "bg-[#EF6D58] text-white"
                            : "bg-white/10 text-[#EF6D58]"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-sm font-semibold leading-6 sm:text-base">
                        {faq.question}
                      </span>

                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? "rotate-180 bg-[#EF6D58]/10 text-[#EF6D58]"
                          : "bg-white/10 text-gray-300"
                      }`}
                    >
                      <FaChevronDown className="text-sm" />
                    </span>
                  </button>

                  {/* Answer Animation */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: {
                            duration: 0.35,
                            ease: "easeInOut",
                          },
                          opacity: {
                            duration: 0.25,
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 pl-[4.5rem] sm:px-6 sm:pb-6 sm:pl-[4.75rem]">
                          <div className="mb-4 h-[1px] w-full bg-[#391400]/10" />

                          <p className="text-sm leading-7 text-[#6B4F45] sm:text-base sm:leading-8">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}