import Link from 'next/link';
import React from 'react';

const Footer = () => {
    return (
      <footer className=" mt-20 bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Brand Section */}
        <div>
          <h2 className="text-white text-xl font-bold">Mobile Market</h2>
          <p className="mt-3 text-sm">
            Your trusted online marketplace for buying and selling mobile phones and accessories.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><a href="/shop" className="hover:text-white">Shop</a></li>
            <li><a href="/about" className="hover:text-white">About Us</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold">Support</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="/faq" className="hover:text-white">FAQ</a></li>
            <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="/help" className="hover:text-white">Help Center</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold">Contact Us</h3>
          <p className="mt-3 text-sm">📍 Dhaka, Bangladesh</p>
          <p className="text-sm">📧 support@mobilemarket.com</p>
          <p className="text-sm">📞 +880 1XXXXXXXXX</p>
        </div>

      </div>

      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-sm">
          © {new Date().getFullYear()} Mobile Market. All rights reserved.
        </div>
      </div>
    </footer>
    );
};

export default Footer;