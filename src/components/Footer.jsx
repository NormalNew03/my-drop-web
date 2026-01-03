import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white text-lg font-bold mb-4">
            About Global Travels
          </h3>
          <p className="text-sm leading-relaxed">
            We are a dedicated consultancy agency providing world-class travel
            and visa assistance services. Our mission is to simplify your
            journey and connect you with opportunities worldwide.
          </p>
        </div>
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
          <ul className="text-sm space-y-2">
            <li>
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                FAQ
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
          <p className="text-sm">123 Travel Plaza, Bole Road</p>
          <p className="text-sm">Addis Ababa, Ethiopia</p>
          <p className="text-sm mt-2">Phone: +251 911 000 000</p>
          <p className="text-sm">Email: info@globaltravels.com</p>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Canada Embassy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
