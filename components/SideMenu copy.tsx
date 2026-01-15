import React from "react";
import Logo from "./Logo";
import {
  X,
  Home,
  ShoppingBag,
  Tag,
  Flame,
  Info,
  HelpCircle,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import Link from "next/link";

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose }) => {
  const menuItems = [
    { label: "Home", icon: <Home size={20} />, href: "/" },
    { label: "Shop", icon: <ShoppingBag size={20} />, href: "/shop" },
    { label: "Categories", icon: <Tag size={20} />, href: "/categories" },
    { label: "Hot Deals", icon: <Flame size={20} />, href: "/hot-deals" },
    { label: "About Us", icon: <Info size={20} />, href: "/about" },
    { label: "Contact", icon: <Mail size={20} />, href: "/contact" },
    { label: "FAQ", icon: <HelpCircle size={20} />, href: "/faq" },
  ];

  const contactInfo = [
    { icon: <Phone size={18} />, text: "+1 (234) 567-8900" },
    { icon: <Mail size={18} />, text: "support@shopcart.com" },
    { icon: <MapPin size={18} />, text: "123 Street, City, Country" },
  ];

  const socialLinks = [
    { icon: <Facebook size={20} />, href: "https://facebook.com" },
    { icon: <Instagram size={20} />, href: "https://instagram.com" },
    { icon: <Twitter size={20} />, href: "https://twitter.com" },
  ];

  // Handle close when clicking on overlay
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={handleOverlayClick}
      >
        {/* Black overlay with blur effect */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

        {/* Side Menu Container */}
        <div
          className={`absolute inset-y-0 left-0 w-full max-w-sm bg-gradient-to-b from-gray-900 to-black shadow-2xl transform transition-all duration-500 ease-out ${
            isOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"
          }`}
        >
          {/* Decorative top border */}
          <div className="h-1 bg-gradient-to-r from-shop_light_green via-emerald-500 to-cyan-500" />

          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="p-6 border-b border-gray-800">
              <div className="flex items-center justify-between">
                <Logo className="text-white text-2xl" />
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-gray-800 transition-colors duration-200 group"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors duration-200" />
                </button>
              </div>

              {/* Welcome message */}
              <div className="mt-4">
                <p className="text-gray-400 text-sm">Welcome back!</p>
                <p className="text-white font-medium">Start shopping now</p>
              </div>
            </div>

            {/* Menu Items */}
            <nav className="flex-1 overflow-y-auto py-6">
              <div className="px-6">
                <h3 className="text-gray-400 text-xs uppercase tracking-wider font-semibold mb-4 px-4">
                  Menu
                </h3>
                <ul className="space-y-2">
                  {menuItems.map((item, index) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-gray-800/50 hover:border-l-4 hover:border-shop_light_green transition-all duration-200 group"
                        onClick={onClose}
                      >
                        <span className="text-gray-400 group-hover:text-shop_light_green transition-colors duration-200">
                          {item.icon}
                        </span>
                        <span className="text-gray-300 group-hover:text-white font-medium">
                          {item.label}
                        </span>
                        {item.label === "Hot Deals" && (
                          <span className="ml-auto px-2 py-1 text-xs bg-red-500/20 text-red-300 rounded-full">
                            🔥 Hot
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Divider */}
              <div className="px-6 my-8">
                <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
              </div>

              {/* Contact Info */}
              <div className="px-6">
                <h3 className="text-gray-400 text-xs uppercase tracking-wider font-semibold mb-4 px-4">
                  Contact Us
                </h3>
                <div className="space-y-3 px-4">
                  {contactInfo.map((item) => (
                    <div
                      key={item.text}
                      className="flex items-center gap-3 text-gray-400 hover:text-gray-300 transition-colors duration-200"
                    >
                      {item.icon}
                      <span className="text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </nav>

            {/* Footer */}
            <div className="p-6 border-t border-gray-800 bg-black/50">
              {/* Social Links */}
              <div className="flex justify-center gap-4 mb-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-gray-800 hover:bg-shop_light_green/20 hover:text-shop_light_green transition-all duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>

              {/* Copyright */}
              <div className="text-center">
                <p className="text-gray-500 text-sm">
                  © {new Date().getFullYear()} ShopCart
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  All rights reserved
                </p>
              </div>

              {/* Close button for mobile */}
              <button
                onClick={onClose}
                className="w-full mt-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white font-medium rounded-xl transition-all duration-200 active:scale-95"
              >
                Close Menu
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Prevent body scroll when menu is open */}
      {isOpen && (
        <style jsx global>{`
          body {
            overflow: hidden;
          }
        `}</style>
      )}
    </>
  );
};

export default SideMenu;
