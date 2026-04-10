import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Globe,
} from "lucide-react";
import { FooterBackgroundGradient, TextHoverEffect } from "@/components/ui/hover-footer";

const Footer = () => {
  // Footer link data ported from original
  const navigationLinks = [
    { label: "Hotels & Resorts", href: "/" },
    { label: "Collections", href: "/collections" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Wholesale Policy", href: "#" },
    { label: "Global Logistics", href: "#" },
  ];

  // Contact info
  const contactInfo = [
    {
      icon: <Mail size={18} className="text-[#06DB9A]" />,
      text: "hello@hotelcenter.pt",
      href: "mailto:hello@hotelcenter.pt",
    },
    {
      icon: <Phone size={18} className="text-[#06DB9A]" />,
      text: "+351 210 000 000",
      href: "tel:+351210000000",
    },
    {
      icon: <MapPin size={18} className="text-[#06DB9A]" />,
      text: "Lisbon, Portugal",
    },
  ];

  // Social media icons
  const socialLinks = [
    { icon: <Facebook size={20} />, label: "Facebook", href: "#" },
    { icon: <Instagram size={20} />, label: "Instagram", href: "#" },
    { icon: <Twitter size={20} />, label: "Twitter", href: "#" },
    { icon: <Linkedin size={20} />, label: "LinkedIn", href: "#" },
    { icon: <Globe size={20} />, label: "Website", href: "#" },
  ];

  return (
    <footer className="bg-[#004AAD]/20 relative h-fit rounded-[40px] overflow-hidden mx-4 mb-4 mt-20 border border-white/10">
      <div className="max-w-7xl mx-auto p-14 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-16 pb-12">
          {/* Brand section */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center space-x-2">
              <img
                src="/logo.png"
                alt="Hotel Center Logo"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs font-light">
              The world's most trusted source for ultra-premium hospitality textiles. Since 1984, we have defined the luxury guest experience.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-white text-lg font-serif-display font-semibold mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-[#06DB9A] transition-colors text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white text-lg font-serif-display font-semibold mb-6">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#06DB9A] transition-colors text-sm font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact section */}
          <div>
            <h4 className="text-white text-lg font-serif-display font-semibold mb-6">
              Connect
            </h4>
            <ul className="space-y-4">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-sm">
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-white/60 hover:text-[#06DB9A] transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-white/60">
                      {item.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/40 space-y-4 md:space-y-0 relative z-20">
          {/* Social icons */}
          <div className="flex space-x-6">
            {socialLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="hover:text-[#06DB9A] transition-colors"
                id={`social-${label.toLowerCase()}`}
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p>
            &copy; {new Date().getFullYear()} HOTEL CENTER. All rights reserved.
          </p>
        </div>
      </div>

      {/* Text hover effect - Displaying brand name */}
      <div className="lg:flex hidden h-[10rem] mt-4 mb-8 relative z-10 overflow-hidden">
        <TextHoverEffect text="HOTEL CENTER" className="z-10" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
};

export default Footer;
