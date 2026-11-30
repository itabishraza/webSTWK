import React, { useState } from "react";
import {
  FaPlus,
  FaMinus,
  FaQuestionCircle,
} from "react-icons/fa";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer:
      "The timeline depends on the project. A simple business website usually takes 1–2 weeks, while larger web applications may require 4–8 weeks or more.",
  },
  {
    question: "Do you build responsive websites?",
    answer:
      "Yes. Every website is fully responsive and optimized for desktops, tablets, and mobile devices.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely! I can modernize your current website with a fresh UI/UX, improved performance, and better SEO.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes. I offer ongoing maintenance, security updates, bug fixes, backups, and content updates after launch.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "I primarily work with React.js, Next.js, Node.js, Express.js, MongoDB, Tailwind CSS, JavaScript, and modern web technologies.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Pricing depends on your project requirements, features, and timeline. Contact me for a free consultation and custom quote.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-[#F3D1BF] py-16 sm:py-20 md:py-24 px-5 sm:px-6 md:px-10">

      {/* Background Decoration */}
      <div className="absolute top-0 left-[-100px] w-72 h-72 bg-white/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-[-100px] w-80 h-80 bg-[#EF6D58]/10 blur-[110px] rounded-full pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >

          <div className="inline-flex items-center gap-2 bg-white/60 border border-white/70 rounded-full px-4 py-2 mb-5">
            <FaQuestionCircle className="text-[#EF6D58] text-sm" />

            <span className="uppercase tracking-[3px] text-[#EF6D58] text-xs font-semibold">
              FAQ
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#391400] leading-tight">
            Frequently Asked
            <br className="hidden sm:block" />
            <span className="text-[#EF6D58]">Questions</span>
          </h2>

          <p className="text-[#6B4F45] mt-5 max-w-2xl mx-auto leading-7 sm:leading-8 text-sm sm:text-base">
            Here are answers to some of the most common questions clients ask
            before starting a project.
          </p>

        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4 sm:space-y-5">

          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className={`faq-card group relative rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? "bg-white shadow-xl border-[#EF6D58]/50"
                    : "bg-white/90 shadow-md border-transparent hover:border-[#EF6D58]/40 hover:shadow-xl"
                } border`}
              >

                {/* Question Button */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full flex items-center justify-between gap-4 text-left p-5 sm:p-6 md:p-7"
                >

                  <div className="flex items-center gap-4 min-w-0">

                    {/* Number */}
                    <span
                      className={`hidden sm:flex flex-shrink-0 w-10 h-10 rounded-xl items-center justify-center text-sm font-bold transition-all duration-300 ${
                        isOpen
                          ? "bg-[#EF6D58] text-white"
                          : "bg-[#F3D1BF]/60 text-[#EF6D58] group-hover:bg-[#EF6D58] group-hover:text-white"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Question */}
                    <h3
                      className={`text-base sm:text-lg md:text-xl font-semibold leading-7 transition-colors duration-300 ${
                        isOpen ? "text-[#EF6D58]" : "text-[#391400]"
                      }`}
                    >
                      {faq.question}
                    </h3>

                  </div>

                  {/* Toggle Icon */}
                  <span
                    className={`flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-[#EF6D58] text-white rotate-180"
                        : "bg-[#EF6D58]/10 text-[#EF6D58] group-hover:bg-[#EF6D58] group-hover:text-white"
                    }`}
                  >
                    {isOpen ? <FaMinus size={14} /> : <FaPlus size={14} />}
                  </span>

                </button>

                {/* Animated Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.01 : 0.35,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden"
                    >

                      <div className="px-5 sm:px-6 md:px-7 pb-6">

                        <div className="border-t border-[#F3D1BF] pt-5 sm:ml-14">

                          <p className="text-[#6B4F45] text-sm sm:text-base leading-7 sm:leading-8">
                            {faq.answer}
                          </p>

                        </div>

                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Active Bottom Accent */}
                <div
                  className={`absolute bottom-0 left-7 h-[3px] rounded-full bg-[#EF6D58] transition-all duration-500 ${
                    isOpen ? "w-16" : "w-0"
                  }`}
                />

              </motion.div>
            );
          })}

        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-10 sm:mt-12"
        >
          <p className="text-[#6B4F45] text-sm sm:text-base">
            Still have questions?{" "}
            <a
              href="/contact"
              className="font-bold text-[#EF6D58] hover:text-[#391400] transition-colors duration-300"
            >
              Let's talk about your project.
            </a>
          </p>
        </motion.div>

      </div>

    </section>
  );
};

export default FAQ;