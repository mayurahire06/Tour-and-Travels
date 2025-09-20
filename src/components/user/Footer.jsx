import React from 'react';
// To use icons, you would first install a library like react-icons:
// npm install react-icons
// Then import them like this:
// import { FaFacebookF, FaTwitter, FaGoogle, FaInstagram, FaLinkedin, FaGithub, FaGem, FaHome, FaEnvelope, FaPhone, FaPrint } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white text-center lg:text-left">
      {/* Social media section */}
      <div className="flex justify-center lg:justify-between p-4 border-b border-gray-600">
        <div className="mr-12 hidden lg:block">
          <span>Get connected with us on social networks:</span>
        </div>
        <div className="flex justify-center">
          <a href="#!" className="mr-6 text-white hover:text-gray-400">
            {/* <FaFacebookF /> */} F
          </a>
          <a href="#!" className="mr-6 text-white hover:text-gray-400">
            {/* <FaTwitter /> */} T
          </a>
          <a href="#!" className="mr-6 text-white hover:text-gray-400">
            {/* <FaGoogle /> */} G
          </a>
          <a href="#!" className="mr-6 text-white hover:text-gray-400">
            {/* <FaInstagram /> */} I
          </a>
          <a href="#!" className="mr-6 text-white hover:text-gray-400">
            {/* <FaLinkedin /> */} L
          </a>
          <a href="#!" className="text-white hover:text-gray-400">
            {/* <FaGithub /> */} G
          </a>
        </div>
      </div>

      {/* Main links section */}
      <div className="container mx-auto text-center md:text-left mt-5 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info Column */}
          <div className="mb-4">
            <h6 className="text-uppercase font-bold mb-4 flex items-center justify-center md:justify-start">
              {/* <FaGem className="mr-3" /> */}
              <span className="w-4 h-4 mr-3">💎</span>
              ExploreEase
            </h6>
            <p>
              Discover the wonders of the world with personalized journeys tailored to your dreams. From adventure to relaxation, every destination tells your unique story.
            </p>
          </div>

          {/* Empty column from original code - can be removed or used */}
          <div className="mb-4">
             {/* This column was mostly empty in the original HTML. You can add content here if needed. */}
          </div>

          {/* Useful Links Column */}
          <div className="mb-4">
            <h6 className="text-uppercase font-bold mb-4">Useful links</h6>
            <p><a href="#packages" className="text-white hover:text-gray-400">Packages</a></p>
            <p><a href="#destinations" className="text-white hover:text-gray-400">Destinations</a></p>
            <p><a href="/MyToursServlet" className="text-white hover:text-gray-400">My Tours</a></p>
            <p><a href="#!" className="text-white hover:text-gray-400">Help</a></p>
          </div>

          {/* Contact Column */}
          <div className="mb-4">
            <h6 className="text-uppercase font-bold mb-4">Contact</h6>
            <p className="flex items-center justify-center md:justify-start mb-2">
              {/* <FaHome className="mr-3" /> */}
              <span className="w-4 h-4 mr-3">🏠</span>
              Fergusson College
            </p>
            <p className="flex items-center justify-center md:justify-start mb-2">
              {/* <FaEnvelope className="mr-3" /> */}
              <span className="w-4 h-4 mr-3">✉️</span>
              mayurahire863@gmail.com
            </p>
            <p className="flex items-center justify-center md:justify-start mb-2">
              {/* <FaPhone className="mr-3" /> */}
              <span className="w-4 h-4 mr-3">📞</span>
              +91 76668 59152
            </p>
            <p className="flex items-center justify-center md:justify-start">
              {/* <FaPrint className="mr-3" /> */}
              <span className="w-4 h-4 mr-3">📠</span>
              +91 70571 52963
            </p>
          </div>
        </div>
      </div>

      {/* Copyright section */}
      <div className="text-center p-4 bg-gray-900">
        © 2025 Copyright:
        <a className="text-white font-bold ml-2 hover:text-gray-400" href="https://example.com/">
          ExploreEase.com
        </a>
      </div>
    </footer>
  );
};

export default Footer;
