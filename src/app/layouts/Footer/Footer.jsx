import React, { useRef, useState } from 'react';
import { FaFacebook, FaInstagram, FaEnvelope, FaWhatsapp, FaYoutube, FaPhone } from "react-icons/fa";
export default function Footer() {

  return (
    <footer className="text-gray-800 relative mt-10 ">

      {/* Footer Content */}
      <div className="w-full bg-gray-100 mx-auto px-6 md:px-20 py-10 flex justify-between md:grid-cols-4 gap-6"> {/* Add padding-top to make space for subscription */}
        {/* Company Info */}
        <div>
          <h3 className="text-lg font-bold flex items-center">
            <span className="mr-2 text-2xl">🛒</span> AlphaStore
          </h3>
          <p className="mt-2 text-sm w-110">
            Chúng tôi cung cấp sản phẩm chất lượng, phục vụ tận tâm, đáp ứng nhu cầu mua sắm trực tuyến của bạn.
          </p>
          <div className="flex space-x-4 mt-4 text-gray-600">
            <FaFacebook className="text-2xl cursor-pointer hover:text-blue-600" />
            <FaInstagram className="text-2xl cursor-pointer hover:text-pink-500" />
            <FaEnvelope className="text-2xl cursor-pointer hover:text-red-500" />
            <FaWhatsapp className="text-2xl cursor-pointer hover:text-green-500" />
            <FaYoutube className="text-2xl cursor-pointer hover:text-red-600" />
          </div>
        </div>

        {/* Các phần khác */}
        {/* Links Sections */}
        <div>
          <h3 className="font-bold">Company</h3>
          <ul className="mt-2 space-y-2 text-sm">
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Community</a></li>
            <li><a href="#" className="hover:underline">Services</a></li>
            <li><a href="#" className="hover:underline">Testimonials</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold">Support</h3>
          <ul className="mt-2 space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Help Center</a></li>
            <li><a href="#" className="hover:underline">Contact Us</a></li>
            <li><a href="#" className="hover:underline">Websites</a></li>
            <li><a href="#" className="hover:underline">Feedback</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold">Links</h3>
          <ul className="mt-2 space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Plans</a></li>
            <li><a href="#" className="hover:underline">Membership</a></li>
            <li><a href="#" className="hover:underline">Become a Trainer</a></li>
            <li><a href="#" className="hover:underline">Diet Plan</a></li>
          </ul>
        </div>

        {/* Contact Info */}

      </div>

      {/* Bottom Section */}
      <div className="py-4 text-center text-sm text-black">
        <p>©Copyright 2025 by Leo-UI. All rights reserved</p>
        <div className="mt-2 flex justify-center space-x-6">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Use</a>
          <a href="#" className="hover:underline">Sitemap</a>
        </div>

      </div>

      {/* Footer */}
    </footer>
  );
}