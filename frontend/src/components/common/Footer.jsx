import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaArrowUp,
  FaArrowRight,
} from "react-icons/fa";
import logostwk from "../../assets/logostwk.svg";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Blogs", path: "/blog" },
    { name: "Contact", path: "/#contact" },
  ];

  const serviceLinks = [
    { name: "Web Development", path: "/services/web-development" },
    { name: "Website Redesign", path: "/services/website-redesign" },
    { name: "Website Maintenance", path: "/services/website-maintenance" },
    { name: "Frontend Development", path: "/services/frontend-development" },
    { name: "Full Stack Development", path: "/services/full-stack-development" },
  ];

  const socialLinks = [
    {
      icon: <FaFacebookF />,
      link: "https://facebook.com/",
      label: "Facebook",
    },
    {
      icon: <FaTwitter />,
      link: "https://x.com/",
      label: "Twitter",
    },
    {
      icon: <FaInstagram />,
      link: "https://instagram.com/",
      label: "Instagram",
    },
  ];

  // Navigate to contact section
  const handleContact = (e) => {
    e.preventDefault();

    if (location.pathname === "/") {
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      navigate("/");

      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 300);
    }
  };

  // Back to top
  const scrollToTop = () => {
    if (location.pathname !== "/") {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#22233b] px-5 pb-8 pt-20 text-white sm:px-8 lg:px-6">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#EF6D58]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#EF6D58]/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Top CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-center justify-between gap-7 rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:flex-row sm:p-10"
        >
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#EF6D58]">
              Have a Project?
            </p>

            <h2 className="max-w-xl text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
              Let's Create Something
              <span className="text-[#EF6D58]"> Amazing Together.</span>
            </h2>
          </div>

          <a
            href="/#contact"
            onClick={handleContact}
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#EF6D58] px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e85d48] hover:shadow-xl hover:shadow-[#EF6D58]/20"
          >
            Let's Talk

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* Main Footer */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <Link to="/" onClick={scrollToTop} className="inline-block">
              <img
                src={logostwk}
                alt="WebSTWK Logo"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-8 text-gray-400">
              Building modern, responsive, and scalable digital experiences
              that help businesses grow and stand out online.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -5, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-lg text-white transition-colors duration-300 hover:bg-[#EF6D58]"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Menu */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[3px] text-[#EF6D58]">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {menuLinks.map((item, index) => (
                <li key={index}>
                  {item.path === "/#contact" ? (
                    <a
                      href="/#contact"
                      onClick={handleContact}
                      className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:text-[#EF6D58]"
                    >
                      <FaArrowRight className="text-[10px] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />

                      {item.name}
                    </a>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={item.path === "/" ? scrollToTop : undefined}
                      className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:text-[#EF6D58]"
                    >
                      <FaArrowRight className="text-[10px] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />

                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[3px] text-[#EF6D58]">
              Our Services
            </h3>

            <ul className="space-y-4">
              {serviceLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:text-[#EF6D58]"
                  >
                    <FaArrowRight className="text-[10px] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />

                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[3px] text-[#EF6D58]">
              Get In Touch
            </h3>

            <p className="mb-5 text-sm leading-7 text-gray-400">
              Have an idea? Let's discuss your next project and make it happen.
            </p>

            <a
              href="mailto:webstwk@gmail.com"
              className="break-all text-sm font-semibold text-white transition-colors duration-300 hover:text-[#EF6D58]"
            >
              webstwk@gmail.com
            </a>

            <a
              href="tel:+919319901092"
              className="mt-4 block text-sm font-semibold text-white transition-colors duration-300 hover:text-[#EF6D58]"
            >
              +91 9319901092
            </a>

            <p className="mt-4 text-sm text-gray-400">
              Gurugram, Haryana, India
            </p>
          </motion.div>

        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-white/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-white">webSTWK</span>.
            All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
            <Link
              to="/terms"
              className="transition-colors duration-300 hover:text-[#EF6D58]"
            >
              Terms of Use
            </Link>

            <Link
              to="/privacy-policy"
              className="transition-colors duration-300 hover:text-[#EF6D58]"
            >
              Privacy Policy
            </Link>
          </div>

          {/* Back To Top */}
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EF6D58] text-white shadow-lg shadow-[#EF6D58]/20 transition-colors hover:bg-[#e85d48]"
          >
            <FaArrowUp />
          </motion.button>

        </div>

      </div>
    </footer>
  );
}