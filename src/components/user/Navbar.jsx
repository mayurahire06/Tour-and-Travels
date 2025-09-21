import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMountain,
  faUserCog,
  faChevronDown,
  faBars,
  faTimes,
  faUser,
  faCog,
  faKey,
  faSignOutAlt,
} from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const dropdownRef = useRef(null);

  // Load user and update reactively when localStorage changes
  useEffect(() => {
    // Initial load from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Handler for both storage and custom event
    const handleStorageChange = () => {
      const updatedUser = localStorage.getItem("user");
      setUser(updatedUser ? JSON.parse(updatedUser) : null);
    };

    // Listen for cross-tab storage changes
    window.addEventListener("storage", handleStorageChange);
    // Listen for same-tab custom event
    window.addEventListener("localStorageUserChanged", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("localStorageUserChanged", handleStorageChange);
    };
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const NavLinks = () => (
    <>
      {isHomePage ? (
        <>
          <HashLink
            smooth
            to="/#packages"
            className="text-white hover:text-gray-300 font-bold"
          >
            Packages
          </HashLink>
          <HashLink
            smooth
            to="/#destinations"
            className="text-white hover:text-gray-300 font-bold"
          >
            Destinations
          </HashLink>
          <HashLink
            smooth
            to="/#testimonials"
            className="text-white hover:text-gray-300 font-bold"
          >
            Testimonials
          </HashLink>
        </>
      ) : (
        <Link to="/" className="text-white hover:text-gray-300 font-bold">
          Home
        </Link>
      )}
      <Link
        to="/my-tours"
        className="text-white hover:text-gray-300 font-bold"
      >
        My Tours
      </Link>
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#212529] z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center text-white text-xl font-bold hover:text-gray-300"
          >
            <FontAwesomeIcon icon={faMountain} className="mr-2" />
            ExploreEase: India
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLinks />

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center text-white hover:text-gray-300 focus:outline-none"
              >
                <FontAwesomeIcon icon={faUserCog} className="mr-2" />
                {user?.firstName || "Guest"}
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`ml-2 text-sm transition-transform duration-200 ${
                    isProfileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 transition-all duration-200 ease-in-out ${
                  isProfileOpen
                    ? "block opacity-100 translate-y-0"
                    : "hidden opacity-0 -translate-y-2"
                }`}
              >
                {user ? (
                  <>
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      <FontAwesomeIcon icon={faUser} className="mr-2 w-4" />{" "}
                      Profile
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      <FontAwesomeIcon icon={faCog} className="mr-2 w-4" />{" "}
                      Settings
                    </Link>
                    <Link
                      to="/reset-password"
                      className="flex items-center px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      <FontAwesomeIcon icon={faKey} className="mr-2 w-4" />{" "}
                      Reset Password
                    </Link>
                    <div className="border-t my-2"></div>
                    <Link
                      to="/logout"
                      className="flex items-center px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      <FontAwesomeIcon
                        icon={faSignOutAlt}
                        className="mr-2 w-4"
                      />{" "}
                      Logout
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/auth"
                    className="flex items-center px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    <FontAwesomeIcon icon={faUser} className="mr-2 w-4" /> Login
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <FontAwesomeIcon
              icon={isMobileMenuOpen ? faTimes : faBars}
              className="h-6 w-6"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-[#212529] transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-start space-y-4 p-4">
          <NavLinks />
          <div className="border-t border-gray-700 w-full pt-4">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center text-white hover:text-gray-300 font-bold"
                >
                  <FontAwesomeIcon icon={faUser} className="mr-2 w-4" /> Profile
                </Link>
                <Link
                  to="/logout"
                  className="flex items-center text-white hover:text-gray-300 font-bold mt-4"
                >
                  <FontAwesomeIcon
                    icon={faSignOutAlt}
                    className="mr-2 w-4"
                  />{" "}
                  Logout
                </Link>
              </>
            ) : (
              <Link
                to="/auth"
                className="flex items-center text-white hover:text-gray-300 font-bold"
              >
                <FontAwesomeIcon icon={faUser} className="mr-2 w-4" /> Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;