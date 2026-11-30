import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  X,
  ChevronDown,
  ArrowUpRight,
  Code2,
  RefreshCw,
  Wrench,
  Home,
  UserRound,
  BriefcaseBusiness,
  BookOpen,
  Sparkles,
} from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";

export default function MobileMenu({ isOpen, onClose }) {
  const [servicesOpen, setServicesOpen] = useState(false);

  const navigation = [
    { name: "Home", path: "/", icon: Home },
    { name: "About", path: "/about", icon: UserRound },
    { name: "Projects", path: "/projects", icon: BriefcaseBusiness },
    { name: "Blog", path: "/blog", icon: BookOpen },
  ];

  const services = [
    {
      name: "Web Development",
      path: "/services/web-development",
      icon: Code2,
    },
    {
      name: "Website Redesign",
      path: "/services/website-redesign",
      icon: RefreshCw,
    },
    {
      name: "Website Maintenance",
      path: "/services/website-maintenance",
      icon: Wrench,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] lg:hidden"
          />

          {/* MOBILE MENU */}

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 30,
            }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#22233b] text-white z-[100] lg:hidden overflow-y-auto shadow-2xl"
          >
            {/* HEADER */}

            <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">
              <div>
                <p className="text-xl font-bold tracking-wide">
                  Web<span className="text-orange-400">STWK</span>
                </p>

                <p className="text-[10px] tracking-[3px] text-white/40 uppercase mt-1">
                  Digital Experiences
                </p>
              </div>

              <button
                onClick={onClose}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 flex items-center justify-center transition-all duration-300"
                aria-label="Close menu"
              >
                <X size={23} />
              </button>
            </div>

            {/* MENU CONTENT */}

            <div className="px-6 py-8">
              <p className="text-xs uppercase tracking-[3px] text-orange-400 font-semibold mb-6">
                Navigation
              </p>

              {/* NAVIGATION LINKS */}

              <div className="flex flex-col gap-2">
                {navigation.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.07 }}
                    >
                      <NavLink
                        to={item.path}
                        end={item.path === "/"}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-4 py-4 rounded-xl transition-all duration-300 ${
                            isActive
                              ? "bg-orange-500/10 text-orange-400"
                              : "text-white/75 hover:bg-white/5 hover:text-white"
                          }`
                        }
                      >
                        <div className="flex items-center gap-4">
                          <Icon size={20} />

                          <span className="text-base font-medium">
                            {item.name}
                          </span>
                        </div>

                        <ArrowUpRight size={17} className="opacity-50" />
                      </NavLink>
                    </motion.div>
                  );
                })}
              </div>

              {/* SERVICES */}

              <div className="mt-3">
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-4 rounded-xl text-white/75 hover:bg-white/5 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <Sparkles size={20} />

                    <span className="text-base font-medium">Services</span>
                  </div>

                  <ChevronDown
                    size={19}
                    className={`transition-transform duration-300 ${
                      servicesOpen ? "rotate-180 text-orange-400" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-6 mt-3 pl-4 border-l border-orange-400/30 flex flex-col gap-2">
                        {services.map((service, index) => {
                          const Icon = service.icon;

                          return (
                            <motion.div
                              key={service.name}
                              initial={{ opacity: 0, x: 15 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.08 }}
                            >
                              <Link
                                to={service.path}
                                onClick={onClose}
                                className="group flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-orange-500/10 hover:border-orange-400/30 transition-all duration-300"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                                    <Icon size={19} />
                                  </div>

                                  <span className="text-sm font-medium text-white/75 group-hover:text-white transition-colors">
                                    {service.name}
                                  </span>
                                </div>

                                <ArrowUpRight
                                  size={16}
                                  className="text-white/30 group-hover:text-orange-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                                />
                              </Link>
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* CONTACT CTA */}

              <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-[#343653] to-[#292a43] border border-white/10">
                <p className="text-orange-400 text-xs font-semibold uppercase tracking-[2px]">
                  Let's Work Together
                </p>

                <h3 className="text-2xl font-semibold mt-3 leading-snug">
                  Have a project in mind?
                </h3>

                <p className="text-white/50 text-sm mt-2 leading-relaxed">
                  Let's build something meaningful and impactful together.
                </p>

                {/* WHATSAPP CONTACT BUTTON */}

                <a
                  href="https://wa.me/919319901092?text=Hello%20WebSTWK%2C%20I%20am%20interested%20in%20your%20services.%20Can%20we%20discuss%20my%20project%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 py-4 rounded-xl font-semibold transition-all duration-300"
                >
                  Let's Talk
                  <ArrowUpRight size={19} />
                </a>
              </div>

              {/* FOOTER */}

              <div className="mt-10 text-center border-t border-white/10 pt-6">
                <p className="text-white/30 text-xs tracking-wide">
                  © {new Date().getFullYear()} WebSTWK. All rights reserved.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}