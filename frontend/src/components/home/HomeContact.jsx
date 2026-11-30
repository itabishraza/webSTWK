import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";

const WHATSAPP_NUMBER = "919319901092";

export default function HomeContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    const whatsappMessage = `
Hello WebSTWK! 👋

I would like to discuss a new project with you.

━━━━━━━━━━━━━━━━━━
📋 PROJECT INQUIRY
━━━━━━━━━━━━━━━━━━

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📱 Phone: ${formData.phone || "Not provided"}

💻 Service Required: ${formData.service || "Not specified"}

📝 Project Details:
${formData.message}

━━━━━━━━━━━━━━━━━━

Looking forward to hearing from you!

Thank you.
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "Gurugram, Haryana, India",
      href: null,
    },
    {
      icon: <FaPhoneAlt />,
      title: "Phone Number",
      value: "+91 9319901092",
      href: "tel:+919319901092",
    },
    {
      icon: <FaEnvelope />,
      title: "Email Address",
      value: "webstwk@gmail.com",
      href: "mailto:webstwk@gmail.com",
    },
  ];

  const inputStyle =
    "w-full rounded-xl border border-[#E8C6B2] bg-[#FFFAF7] px-4 py-4 text-[#391400] placeholder:text-[#9A8177] outline-none transition-all duration-300 focus:border-[#EF6D58] focus:bg-white focus:ring-4 focus:ring-[#EF6D58]/10";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F3D1BF] px-5 py-20 sm:px-8 sm:py-24 lg:px-6"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-white/40 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#EF6D58]/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-[#EF6D58]" />

            <span className="text-sm font-bold uppercase tracking-[4px] text-[#EF6D58]">
              Get In Touch
            </span>

            <span className="h-[2px] w-10 bg-[#EF6D58]" />
          </div>

          <h2 className="text-4xl font-bold text-[#391400] sm:text-5xl lg:text-6xl">
            Let's Build Something
            <span className="block text-[#EF6D58]">
              Amazing Together.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#6B4F45] sm:text-base">
            Have an idea or a project in mind? Tell me about it.
            Let's turn your vision into a beautiful digital experience.
          </p>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-5 lg:gap-10">

          {/* LEFT: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl bg-[#22233b] p-7 text-white sm:p-9 lg:col-span-2"
          >
            {/* Decorative Circle */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />

            <div className="relative z-10">

              <span className="inline-block rounded-full bg-[#EF6D58]/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#EF6D58]">
                Contact Information
              </span>

              <h3 className="mt-7 text-3xl font-bold leading-tight sm:text-4xl">
                Let's Talk About
                <span className="text-[#EF6D58]"> Your Project.</span>
              </h3>

              <p className="mt-5 text-sm leading-8 text-gray-400 sm:text-base">
                Whether you need a business website, portfolio,
                web application, or a custom digital solution,
                I'm here to help bring your ideas to life.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-7">

                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 }}
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EF6D58] text-lg text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-[#EF6D58]/20">
                      {item.icon}
                    </div>

                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-400">
                        {item.title}
                      </p>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-all text-sm font-semibold text-white transition-colors hover:text-[#EF6D58] sm:text-base"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-white sm:text-base">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}

              </div>

              {/* Social Links */}
              <div className="mt-11 border-t border-white/10 pt-7">

                <p className="mb-5 text-sm font-semibold text-gray-300">
                  Connect With Me
                </p>

                <div className="flex gap-3">

                  

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#25D366] hover:text-white"
                  >
                    <FaWhatsapp />
                  </a>

                </div>
              </div>

              {/* Bottom Message */}
              <div className="mt-9 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4">
                <FaCheckCircle className="shrink-0 text-[#EF6D58]" />

                <p className="text-xs leading-6 text-gray-300">
                  Available for freelance projects and exciting collaborations.
                </p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-[#E8C6B2] bg-white p-6 shadow-xl shadow-[#391400]/5 sm:p-9 lg:col-span-3"
          >

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-[#391400] sm:text-3xl">
                Send Me a Message
              </h3>

              <p className="mt-2 text-sm leading-7 text-[#6B4F45]">
                Fill in the details below and I'll get back to you soon.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name & Email */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#391400]">
                    Your Name <span className="text-[#EF6D58]">*</span>
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#391400]">
                    Email Address <span className="text-[#EF6D58]">*</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    className={inputStyle}
                  />
                </div>

              </div>

              {/* Phone & Service */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#391400]">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    autoComplete="tel"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#391400]">
                    Service Required
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select a service</option>
                    <option value="Website Development">
                      Website Development
                    </option>
                    <option value="Frontend Development">
                      Frontend Development
                    </option>
                    <option value="Full Stack Development">
                      Full Stack Development
                    </option>
                    <option value="E-commerce Website">
                      E-commerce Website
                    </option>
                    <option value="Portfolio Website">
                      Portfolio Website
                    </option>
                    <option value="Website Redesign">
                      Website Redesign
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

             

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#391400]">
                  Project Details <span className="text-[#EF6D58]">*</span>
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell me about your project, requirements, ideas and goals..."
                  required
                  className={`${inputStyle} resize-none`}
                />
              </div>

              {/* Error Message */}
              {error && (
                <p className="text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#EF6D58] px-7 py-4 font-bold text-white shadow-lg shadow-[#EF6D58]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E05A45] hover:shadow-xl hover:shadow-[#EF6D58]/30 sm:w-auto"
              >
                <FaWhatsapp className="text-lg" />

                Send Message on WhatsApp

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <p className="flex items-center gap-2 text-xs leading-6 text-[#8A7065]">
                <FaPaperPlane className="shrink-0 text-[#EF6D58]" />
                Your details will open directly in WhatsApp.
              </p>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}