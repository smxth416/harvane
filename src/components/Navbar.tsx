import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const currentLang = i18n.language?.startsWith("pt") ? "PT-EU" : "EN";

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  // Update the HTML lang attribute for SEO whenever language changes
  useEffect(() => {
    document.documentElement.lang = i18n.language === "pt" ? "pt-PT" : "en";
  }, [i18n.language]);

  const navItems = [
    { name: t("navbar.home"), path: "/" },
    { name: t("navbar.collections"), path: "/collections" },
    { name: t("navbar.whoWeServe"), path: "/#quem-servimos" },
    { name: t("navbar.about"), path: "/about" },
    { name: t("navbar.contact"), path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden lg:block fixed top-6 left-0 right-0 z-[100] px-10">
        <nav className="max-w-[1200px] mx-auto flex items-center justify-between gap-4 px-2 py-1.5 rounded-full bg-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-gray-100">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0 px-8 py-2.5 rounded-full bg-[#004AAD]">
            <img
              src="/logo.png"
              alt="Hotel Center Logo"
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Nav Items */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-5 py-2.5 rounded-full text-[12px] uppercase font-extrabold tracking-[0.15em] transition-all duration-300",
                  isActive(item.path)
                    ? "text-[#004AAD] bg-gray-100"
                    : "text-gray-700 hover:text-[#004AAD] hover:bg-gray-50"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side - Language & Quote */}
          <div className="flex items-center gap-2 shrink-0">
            <DropdownMenu>
              <DropdownMenuTrigger className="group flex items-center justify-center gap-1.5 w-[110px] px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-gray-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#06DB9A]/40">
                <Globe size={14} className="text-[#06DB9A] shrink-0" />
                <span className="text-[11px] font-extrabold tracking-[0.12em] whitespace-nowrap">{currentLang}</span>
                <ChevronDown size={12} className="opacity-60 shrink-0" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={12}
                className="bg-white backdrop-blur-[24px] border border-gray-200 text-gray-900 rounded-[18px] p-2 w-[180px] z-[200] shadow-[0_20px_40px_rgba(0,0,0,0.15)] animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-200"
              >
                <DropdownMenuItem
                  onClick={() => changeLanguage("en")}
                  className={cn(
                    "group flex items-center gap-3 px-4 py-3 mx-1 rounded-[14px] hover:bg-gray-100 data-[highlighted]:bg-gray-100 data-[highlighted]:text-[#004AAD] transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.12em] focus:bg-gray-100 outline-none",
                    currentLang === "EN" && "bg-gray-50 text-[#004AAD] border border-gray-200"
                  )}
                >
                  <span className="flex-1">{t("navbar.langEnglish")}</span>
                  {currentLang === "EN" && <div className="w-2 h-2 rounded-full bg-[#06DB9A] shadow-lg" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => changeLanguage("pt")}
                  className={cn(
                    "group flex items-center gap-3 px-4 py-3 mx-1 rounded-[14px] hover:bg-gray-100 data-[highlighted]:bg-gray-100 data-[highlighted]:text-[#004AAD] transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.12em] focus:bg-gray-100 outline-none",
                    currentLang === "PT-EU" && "bg-gray-50 text-[#004AAD] border border-gray-200"
                  )}
                >
                  <span className="flex-1">{t("navbar.langPortuguese")}</span>
                  {currentLang === "PT-EU" && <div className="w-2 h-2 rounded-full bg-[#06DB9A] shadow-lg" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/contact" className="quote-btn quote-btn-sm group">
              <p className="quote-text text-white">{t("navbar.quote")}</p>
              <span className="quote-icon-container">
                <svg viewBox="0 0 384 512" className="quote-icon">
                  <path d="M0 64C0 28.7 28.7 0 64 0H224V128c0 17.7 14.3 32 32 32H384V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V64zm384 64H256V0L384 128z" />
                </svg>
              </span>
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile/Tablet Language Selector Only (No Menu Icon) */}
      <div className="lg:hidden fixed right-4 top-6 z-[100]">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center justify-center p-2.5 rounded-full bg-black/25 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all shadow-xl outline-none focus:ring-2 focus:ring-[#06DB9A]/40">
            <div className="flex items-center gap-1.5 px-1">
              <Globe size={18} className="text-[#06DB9A]" />
              <span className="text-[10px] font-extrabold tracking-[0.1em] text-white uppercase">{currentLang}</span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent 
            align="end"
            sideOffset={12}
            className="bg-[#004AAD]/95 backdrop-blur-[24px] border border-white/20 text-white rounded-[18px] p-2 w-[160px] z-[200] shadow-[0_20px_40px_rgba(0,0,0,0.4)] animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-200"
          >
            <DropdownMenuItem 
              onClick={() => changeLanguage("en")} 
              className={cn(
                "flex items-center gap-3 px-4 py-3 mx-1 rounded-[14px] hover:bg-white/10 transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.12em] focus:bg-white/10 outline-none",
                currentLang === "EN" && "bg-white/5 text-[#06DB9A] border border-white/10"
              )}
            >
              <span className="flex-1">{t("navbar.langEnglish")}</span>
              {currentLang === "EN" && <div className="w-1.5 h-1.5 rounded-full bg-[#06DB9A]" />}
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => changeLanguage("pt")} 
              className={cn(
                "flex items-center gap-3 px-4 py-3 mx-1 rounded-[14px] hover:bg-white/10 transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.12em] focus:bg-white/10 outline-none",
                currentLang === "PT-EU" && "bg-white/5 text-[#06DB9A] border border-white/10"
              )}
            >
              <span className="flex-1">{t("navbar.langPortuguese")}</span>
              {currentLang === "PT-EU" && <div className="w-1.5 h-1.5 rounded-full bg-[#06DB9A]" />}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
};

export default Navbar;
