import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logostwk from "../../assets/logostwk.svg";
import MobileMenu from "../common/MobileMenu";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Active link styling
  const navLinkClass = (path) =>
    `transition duration-300 ${
      location.pathname === path
        ? "text-orange-500"
        : "hover:text-orange-500"
    }`;

  // Services active state
  const isServicesActive = location.pathname.startsWith("/services");

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#22233b] text-white px-6 md:px-10">
        <div className="max-w-7xl mx-auto">

          {/* Navbar */}
          <div className="flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logostwk}
                alt="STWK Logo"
                className="h-14 md:h-16 object-contain"
              />

              <p className="text-xl font-bold tracking-wide">
                Web<span className="text-orange-400">STWK</span>
              </p>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-16 text-lg font-inter">

              {/* Home */}
              <li>
                <Link to="/" className={navLinkClass("/")}>
                  Home
                </Link>
              </li>

              {/* About */}
              <li>
                <Link to="/about" className={navLinkClass("/about")}>
                  About
                </Link>
              </li>

              {/* Services Dropdown */}
              <li className="relative group">
                <Link
                  to="/services"
                  className={`flex items-center gap-1 transition duration-300 ${
                    isServicesActive
                      ? "text-orange-500"
                      : "hover:text-orange-500"
                  }`}
                >
                  Services
                  <span className="text-xs">▾</span>
                </Link>

                <div
                  className="absolute left-0 top-full mt-2 w-72
                  bg-[#36375e] rounded-lg shadow-xl
                  opacity-0 invisible translate-y-2
                  group-hover:opacity-100
                  group-hover:visible
                  group-hover:translate-y-0
                  transition-all duration-300
                  z-50"
                >
                  <Link
                    to="/services/web-development"
                    className={`block px-5 py-3 hover:bg-orange-500 rounded-t-lg transition ${
                      location.pathname === "/services/web-development"
                        ? "bg-orange-500"
                        : ""
                    }`}
                  >
                    🌐 Web Development
                  </Link>

                  <Link
                    to="/services/website-redesign"
                    className={`block px-5 py-3 hover:bg-orange-500 transition ${
                      location.pathname === "/services/website-redesign"
                        ? "bg-orange-500"
                        : ""
                    }`}
                  >
                    🎨 Website Redesign
                  </Link>

                  <Link
                    to="/services/website-maintenance"
                    className={`block px-5 py-3 hover:bg-orange-500 rounded-b-lg transition ${
                      location.pathname === "/services/website-maintenance"
                        ? "bg-orange-500"
                        : ""
                    }`}
                  >
                    🛠 Website Maintenance
                  </Link>
                </div>
              </li>

              {/* Projects */}
              <li>
                <Link to="/projects" className={navLinkClass("/projects")}>
                  Projects
                </Link>
              </li>

              {/* Blog */}
              <li>
                <Link to="/blog" className={navLinkClass("/blog")}>
                  Blog
                </Link>
              </li>
            </ul>

            {/* Desktop Contact Button */}
            <a
              href="/contact"
              className="hidden md:block border border-gray-500 px-8 py-3 rounded-md hover:bg-orange-500 hover:border-orange-500 transition duration-300"
            >
              CONTACT
            </a>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-3xl"
              onClick={() => setMenuOpen(true)}
              aria-label="Open mobile menu"
            >
              ☰
            </button>

          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}