import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Mail,
  MapPin,
  Linkedin,
  Globe,
  ArrowRight,
  ShieldCheck,
  Package,
} from "lucide-react";
import { TextHoverEffect } from "@/components/ui/hover-footer";

const Footer = () => {
  const { t } = useTranslation();

  const navigationLinks = [
    { label: t("navbar.home") || "Home", href: "/" },
    { label: t("navbar.collections") || "Products", href: "/collections" },
    { label: t("navbar.whoWeServe") || "Who We Serve", href: "/who-we-serve" },
    { label: t("navbar.about") || "About Us", href: "/about" },
    { label: t("navbar.contact") || "Contact", href: "/contact" },
  ];

  const productLinks = [
    { label: "Bed Linen", href: "/collections" },
    { label: "Towels & Bath Textiles", href: "/collections" },
    { label: "Duvets & Pillows", href: "/collections" },
    { label: "Mattress Protectors", href: "/collections" },
    { label: "Curtains", href: "/collections" },
    { label: "Additional Textiles", href: "/collections" },
  ];

  const legalLinks = [
    { label: t("footer.privacyPolicy") || "Privacy Policy", href: "/privacy-policy" },
    { label: t("footer.termsOfService") || "Terms of Service", href: "/terms-of-service" },
  ];

  return (
    <footer className="bg-[#123B5D] text-white relative w-full mt-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-16 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand section */}
          <div className="flex flex-col space-y-5">
            <Link to="/" className="w-fit flex items-center bg-white px-3.5 py-2 rounded-lg transition-opacity hover:opacity-95 shadow-sm">
              <img
                src="/harvane-logo.png"
                alt="Harvane Ltd Logo"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-white/80 text-sm leading-relaxed max-w-xs font-light">
              Wholesale home and hospitality textiles for businesses across the UK.
            </p>
            <p className="text-[#C49A55] text-xs font-semibold tracking-wider uppercase">
              Quality in every thread.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#C49A55] hover:bg-[#d8b374] text-[#123B5D] px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
              >
                Contact Harvane <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-[#C49A55] text-sm uppercase tracking-widest font-bold mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    to={link.href}
                    className="text-white/75 hover:text-white hover:translate-x-1 inline-block transition-all text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Ranges */}
          <div>
            <h4 className="text-[#C49A55] text-sm uppercase tracking-widest font-bold mb-5">
              Our Products
            </h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/75 hover:text-white hover:translate-x-1 inline-block transition-all text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Wholesale Enquiries */}
          <div>
            <h4 className="text-[#C49A55] text-sm uppercase tracking-widest font-bold mb-5">
              Wholesale Enquiries
            </h4>
            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#C49A55] shrink-0 mt-0.5" />
                <span>Wholesale supply to businesses across the United Kingdom</span>
              </li>
              <li className="flex items-start space-x-3">
                <Package size={18} className="text-[#C49A55] shrink-0 mt-0.5" />
                <span>Bulk purchasing & regular replenishment orders</span>
              </li>
              <li className="flex items-start space-x-3">
                <ShieldCheck size={18} className="text-[#C49A55] shrink-0 mt-0.5" />
                <span>Practical, quality textiles built for commercial durability</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] text-white/60 space-y-4 md:space-y-0 relative z-20">
          <p>
            © {new Date().getFullYear()} Harvane Ltd. All rights reserved.
          </p>

          <div className="flex items-center space-x-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-white/60 hover:text-[#C49A55] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Text hover effect - Displaying Harvane Ltd brand name */}
      <div className="lg:flex hidden h-[9rem] relative z-10 overflow-hidden opacity-20 pointer-events-none">
        <TextHoverEffect text="HARVANE LTD" className="z-10" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
    </footer>
  );
};

export default Footer;
