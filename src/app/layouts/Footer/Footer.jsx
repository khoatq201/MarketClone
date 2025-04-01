import React, { useRef, useState } from 'react';
import { FaFacebook, FaInstagram, FaEnvelope, FaWhatsapp, FaYoutube, FaPhone } from "react-icons/fa";
export default function Footer() {

  return (
    <footer className="text-gray-800 relative mt-48">
      {/* Subscription Section */}
      <div className="bg-slate-500 text-white max-w-5xl mx-auto py-10 px-6 md:px-20 rounded-3xl absolute top-[-140px] left-0 right-0 z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Left - Image */}
          <div className="mb-6 md:mb-0">
            <img src="https://salt.tikicdn.com/cache/w500/ts/upload/c0/8b/46/c3f0dc850dd93bfa7af7ada0cbd75dc0.png" alt="Store Logo" className="w-36" />
          </div>

          {/* Right - Subscription */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold">
              Đăng ký nhận bản tin và nhận ưu đãi độc quyền từ cửa hàng!
            </h2>
            <p className="mt-2 text-sm">
              Nhận ngay 20% giảm giá cho lần mua hàng đầu tiên chỉ với một lần đăng ký!
            </p>

            <p className="mt-2 text-xs">
              Bạn có thể hủy đăng ký bất cứ lúc nào. Đọc chính sách bảo mật & quyền riêng tư{" "}
              <a href="#" className="underline">
                tại đây
              </a>.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="w-full bg-gray-100 mx-auto px-6 md:px-20 py-10 grid grid-cols-1 md:grid-cols-4 gap-6 pt-32"> {/* Add padding-top to make space for subscription */}
        {/* Company Info */}
        <div>
          <h3 className="text-lg font-bold flex items-center">
            <span className="mr-2 text-2xl">🛒</span> AlphaStore
          </h3>
          <p className="mt-2 text-sm">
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
      <div className="border-t py-4 text-center text-sm text-gray-500">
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