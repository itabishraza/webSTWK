import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const WHATSAPP_NUMBER = "919319901092";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello WebSTWK!

I would like to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}

Project Details:
${formData.message}
    `;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
    setSubmitted(true);
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Email Us",
      value: "webstwk@gmail.com",
      link: "mailto:webstwk@gmail.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 93199 01092",
      link: "tel:+919319901092",
    },
    {
      icon: MapPin,
      title: "Our Location",
      value: "Gurugram, Haryana, India",
      link: null,
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Monday – Saturday",
      link: null,
    },
  ];

  const inputClasses =
    "w-full rounded-xl border border-white/10 bg-[#30314b] px-4 py-3.5 text-white placeholder:text-gray-400 outline-none transition-all duration-300 focus:border-[#EF6D58] focus:ring-2 focus:ring-[#EF6D58]/10";

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#f8f9fc]">

        {/* HERO SECTION */}
        <section className="relative bg-[#22233b] px-6 pb-20 pt-28 text-white md:px-10 md:pb-28 md:pt-32">

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#EF6D58]/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EF6D58]/30 bg-[#EF6D58]/10 px-4 py-2 text-sm font-medium text-[#EF6D58]">
                <MessageCircle size={16} />
                Let's Talk About Your Project
              </span>

              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Let's Build Something
                <span className="block text-[#EF6D58]">
                  Great Together.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
                Have an idea, a project, or a business that needs a digital
                presence? Let's connect and turn your vision into reality.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#EF6D58] px-6 py-3.5 font-semibold text-white transition hover:bg-[#e85b45]"
                >
                  Get In Touch
                  <ArrowRight size={18} />
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:border-[#EF6D58] hover:text-[#EF6D58]"
                >
                  WhatsApp Us
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="px-6 py-16 md:px-10 md:py-24">

          <div className="mx-auto max-w-7xl">

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">

              {/* LEFT CONTACT DETAILS */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-2"
              >
                <span className="text-sm font-bold uppercase tracking-widest text-[#EF6D58]">
                  Contact Information
                </span>

                <h2 className="mt-4 text-3xl font-bold leading-tight text-[#22233b] md:text-4xl">
                  We'd Love To Hear From You.
                </h2>

                <p className="mt-5 leading-8 text-gray-600">
                  Whether you need a new website, a redesign, or ongoing
                  technical support, we're here to help you.
                </p>

                <div className="mt-10 space-y-7">

                  {contactDetails.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div key={index} className="flex items-start gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#22233b] text-[#EF6D58]">
                          <Icon size={21} />
                        </div>

                        <div>
                          <h3 className="font-semibold text-[#22233b]">
                            {item.title}
                          </h3>

                          {item.link ? (
                            <a
                              href={item.link}
                              className="mt-1 inline-block text-gray-600 transition hover:text-[#EF6D58]"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="mt-1 text-gray-600">
                              {item.value}
                            </p>
                          )}
                        </div>

                      </div>
                    );
                  })}

                </div>

                {/* WHATSAPP CARD */}
                <div className="mt-12 rounded-2xl bg-[#22233b] p-6 text-white">

                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EF6D58]/15 text-[#EF6D58]">
                      <MessageCircle size={22} />
                    </div>

                    <h3 className="text-lg font-semibold">
                      Prefer WhatsApp?
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-gray-300">
                    Send us a message directly. We'll be happy to discuss
                    your requirements.
                  </p>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-[#EF6D58] transition hover:gap-3"
                  >
                    Chat With Us
                    <ArrowUpRight size={18} />
                  </a>

                </div>
              </motion.div>

              {/* RIGHT CONTACT FORM */}
              <motion.div
                id="contact-form"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-3"
              >
                <div className="rounded-3xl border border-white/10 bg-[#22233b] p-6 shadow-2xl shadow-[#22233b]/15 md:p-10">

                  <div className="mb-8">
                    <span className="text-sm font-bold uppercase tracking-widest text-[#EF6D58]">
                      Send An Inquiry
                    </span>

                    <h2 className="mt-3 text-3xl font-bold text-white">
                      Tell Us About Your Project
                    </h2>

                    <p className="mt-3 leading-7 text-gray-400">
                      Fill out the form below and we'll connect with you
                      shortly.
                    </p>
                  </div>

                  {submitted && (
                    <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-400/20 bg-green-400/10 p-4 text-green-300">
                      <CheckCircle2 size={20} />
                      <p className="text-sm">
                        Your inquiry is ready in WhatsApp.
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">

                    {/* NAME AND EMAIL */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-200">
                          Your Name *
                        </label>

                        <input
                          type="text"
                          name="name"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className={inputClasses}
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-200">
                          Email Address *
                        </label>

                        <input
                          type="email"
                          name="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className={inputClasses}
                        />
                      </div>

                    </div>

                    {/* PHONE AND SERVICE */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-200">
                          Phone Number *
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className={inputClasses}
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-200">
                          Select Service *
                        </label>

                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className={`${inputClasses} appearance-none`}
                        >
                          <option value="" disabled>
                            Choose a service
                          </option>
                          <option value="Web Development">
                            Web Development
                          </option>
                          <option value="Website Redesign">
                            Website Redesign
                          </option>
                          <option value="Website Maintenance">
                            Website Maintenance
                          </option>
                          <option value="Custom Web Application">
                            Custom Web Application
                          </option>
                          <option value="Other">
                            Other
                          </option>
                        </select>
                      </div>

                    </div>

                    {/* MESSAGE */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-200">
                        Project Details *
                      </label>

                      <textarea
                        name="message"
                        rows="5"
                        placeholder="Tell us a little about your project..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className={`${inputClasses} resize-none`}
                      />
                    </div>

                    {/* SUBMIT */}
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#EF6D58] px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e85b45] hover:shadow-lg hover:shadow-[#EF6D58]/20"
                    >
                      Send Inquiry
                      <Send
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>

                    <p className="text-center text-xs text-gray-400">
                      Your information will be used only to respond to your
                      inquiry.
                    </p>

                  </form>

                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="px-6 pb-16 md:px-10 md:pb-24">

          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#22233b] px-6 py-14 text-center text-white md:px-16">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#EF6D58]/10 blur-3xl" />

            <div className="relative">
              <h2 className="text-3xl font-bold md:text-4xl">
                Have a Project in Mind?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-300">
                Let's work together to create something meaningful for your
                business.
              </p>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#EF6D58] px-7 py-4 font-semibold text-white transition hover:bg-[#e85b45]"
              >
                Start a Conversation
                <ArrowUpRight size={19} />
              </a>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
};

export default Contact;