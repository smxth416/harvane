import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();

  // Footer link data ported from original
  const navigationLinks = [
    { label: t("footer.hotelsResorts"), href: "/" },
    { label: t("footer.collections"), href: "/collections" },
    { label: t("footer.aboutUs"), href: "/about" },
    { label: t("footer.contact"), href: "/contact" },
  ];

  const legalLinks = [
    { label: t("footer.privacyPolicy"), href: "/privacy-policy" },
    { label: t("footer.termsOfService"), href: "/terms-of-service" },
    { label: t("footer.sitemap"), href: "/" },


  ];

  // Contact info
  const contactInfo = [
    {
      icon: <Mail size={18} className="text-[#06DB9A]" />,
      text: "vendas@hotelcenter.pt",
      href: "mailto:vendas@hotelcenter.pt",
    },
    {
      icon: <Phone size={18} className="text-[#06DB9A]" />,
      text: "+351 926 679 237",
      href: "tel:+351926679237",
    },
    {
      icon: <MapPin size={18} className="text-[#06DB9A]" />,
      text: "Escritório: Av. Almirante Reis Nº136A, 1150-023 Lisboa",
      label: t("footer.office"),
    },
    {
      icon: <MapPin size={18} className="text-[#06DB9A]" />,
      text: "Armazém: Quinta da Mata, Bloco 1, Armazém I, Zona B, 2670-350 Sete Casas, Loures",
      label: t("footer.warehouse"),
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
    <footer className="bg-[#F5F5F5] relative h-fit rounded-[40px] overflow-hidden mx-4 mb-4 mt-20 border border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto p-14 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-16 pb-12">
          {/* Brand section */}
          <div className="flex flex-col space-y-6">
            <div className="inline-flex items-center px-6 py-2 rounded-full bg-[#004AAD] mb-2">
              <img
                src="/logo.png"
                alt="Hotel Center Logo"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-gray-600 text-sm leading-relaxed max-w-xs font-light">
              {t("footer.brandDescription")}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-[#004AAD] text-lg font-serif-display font-semibold mb-6">
              {t("footer.navigation")}
            </h4>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-600 hover:text-[#004AAD] transition-colors text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-[#004AAD] text-lg font-serif-display font-semibold mb-6">
              {t("footer.legal")}
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href + link.label}>
                  {link.href.startsWith('/') ? (
                    <Link
                      to={link.href}
                      className="text-gray-600 hover:text-[#004AAD] transition-colors text-sm font-medium"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-gray-600 hover:text-[#004AAD] transition-colors text-sm font-medium"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact section */}
          <div>
            <h4 className="text-[#004AAD] text-lg font-serif-display font-semibold mb-6">
              {t("footer.connect")}
            </h4>
            <ul className="space-y-4">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-start space-x-3 text-sm">
                  <span className="mt-0.5">{item.icon}</span>
                  <div className="flex flex-col">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-gray-600 hover:text-[#004AAD] transition-colors"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <>
                        {item.label && (
                          <span className="text-[#004AAD] font-semibold text-xs mb-0.5">
                            {item.label}
                          </span>
                        )}
                        <span className="text-gray-600 leading-relaxed">
                          {item.text}
                        </span>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-gray-400 space-y-4 md:space-y-0 relative z-20">
          {/* Social icons */}
          <div className="flex space-x-6">
            {socialLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-gray-400 hover:text-[#004AAD] transition-colors"
                id={`social-${label.toLowerCase()}`}
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p>
            {t("footer.copyright", { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>

      {/* Text hover effect - Displaying brand name */}
      <div className="lg:flex hidden h-[10rem] relative z-10 overflow-hidden opacity-30">
        <TextHoverEffect text="HOTEL CENTER" className="z-10" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-gray-200/20 to-transparent pointer-events-none" />
    </footer>
  );
};

export default Footer;
