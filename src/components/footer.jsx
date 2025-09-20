import React from "react";
import { FiMail, FiPhone, FiInstagram } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">

        {/* Contact Info */}
        <div className="flex flex-col space-y-3 text-center md:text-left">
          <h3 className="text-xl font-bold">Contact Me</h3>
          <div className="flex items-center space-x-2 justify-center md:justify-start">
            <FiMail size={18} />
            <a href="mailto:iamavneesh8525@gmail.com">iamavneesh8525@gmail.com</a>

          </div>
          <div className="flex items-center space-x-2 justify-center md:justify-start">
            <FiPhone size={18} />
            <span>+91 7906255115</span>
          </div>
          <div className="flex items-center space-x-2 justify-center md:justify-start">
            <FiInstagram size={18} />
            <a
              href="https://instagram.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              @yourprofile
            </a>
          </div>
        </div>

        {/* Other footer content... */}

      </div>
    </footer>
  );
};

export default Footer;
