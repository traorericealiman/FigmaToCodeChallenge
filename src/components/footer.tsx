"use client";
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Logo + description */}
        <div className="md:col-span-2">
          <div className="flex items-center space-x-2">
            <span className="text-indigo-500 font-extrabold text-2xl">S</span>
            <span className="text-xl font-semibold">Spend.In</span>
          </div>
          <p className="mt-4 text-gray-500 text-sm max-w-xs">
            Data visualization, and expense management for your business.
          </p>
        </div>

        {/* Product */}
        <div>
          <h3 className="text-gray-900 font-semibold mb-4">Product</h3>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>Digital Invoice</li>
            <li>Insights</li>
            <li>Reimbursements</li>
            <li>Virtual Assistant</li>
            <li>Artificial Intelligence</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-gray-900 font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>About Us</li>
            <li>Newsletters</li>
            <li>Our Partners</li>
            <li>Career</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-gray-900 font-semibold mb-4">Resources</h3>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>Blog</li>
            <li>Pricing</li>
            <li>FAQ</li>
            <li>Events</li>
            <li>Ebook & Guide</li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="text-gray-900 font-semibold mb-4">Follow Us</h3>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>LinkedIn</li>
            <li>Twitter</li>
            <li>Instagram</li>
            <li>Facebook</li>
            <li>YouTube</li>
          </ul>
        </div>
      </div>

      {/* Bas de page */}
      <div className="border-t border-gray-200 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          {/* Liens bas de page */}
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="#" className="hover:text-gray-900">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900">Terms & Conditions</a>
            <a href="#" className="hover:text-gray-900">Cookie Policy</a>
          </div>

          {/* Copyright */}
          <p className="text-gray-400">© Picko Lab 2022</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
