import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Menu, X, Globe, ChevronDown, ArrowRight } from "lucide-react";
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
    { name: t("navbar.whoWeServe"), path: "/who-we-serve" },
    { name: t("navbar.about"), path: "/about" },
    { name: t("navbar.contact"), path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden lg:block fixed top-4 xl:top-5 left-0 right-0 z-[100] px-6 lg:px-8 xl:px-10">
        <nav className="max-w-[1240px] mx-auto flex items-center justify-between gap-4 px-4 py-2 rounded-full bg-white shadow-[0_8px_32px_rgba(18,59,93,0.1)] border border-[#F7F5F0]">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0 px-2 py-1">
            <img
              src="/harvane-logo.png"
              alt="Harvane Ltd Logo"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Nav Items */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-[12px] uppercase font-bold tracking-[0.12em] transition-all duration-300",
                  isActive(item.path)
                    ? "text-[#123B5D] bg-[#F7F5F0] border border-[#C49A55]/30 shadow-sm"
                    : "text-[#344252] hover:text-[#123B5D] hover:bg-[#F7F5F0]"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side - Language & Quote */}
          <div className="flex items-center gap-2 shrink-0">
            <DropdownMenu>
              <DropdownMenuTrigger className="group flex items-center justify-center gap-1.5 w-[100px] px-3 py-2 rounded-full bg-[#F7F5F0] border border-gray-200 text-[#344252] hover:bg-white hover:border-[#C49A55] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/40">
                <Globe size={14} className="text-[#C49A55] shrink-0" />
                <span className="text-[11px] font-bold tracking-[0.1em] whitespace-nowrap text-[#123B5D]">{currentLang}</span>
                <ChevronDown size={12} className="opacity-60 shrink-0 text-[#123B5D]" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={12}
                className="bg-white backdrop-blur-[24px] border border-gray-200 text-[#344252] rounded-xl p-2 w-[180px] z-[200] shadow-[0_20px_40px_rgba(18,59,93,0.15)] animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-200"
              >
                <DropdownMenuItem
                  onClick={() => changeLanguage("en")}
                  className={cn(
                    "group flex items-center gap-3 px-4 py-2.5 mx-1 rounded-full hover:bg-[#F7F5F0] data-[highlighted]:bg-[#F7F5F0] data-[highlighted]:text-[#123B5D] transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.12em] focus:bg-[#F7F5F0] outline-none",
                    currentLang === "EN" && "bg-[#F7F5F0] text-[#123B5D] border border-[#C49A55]/30"
                  )}
                >
                  <span className="flex-1">{t("navbar.langEnglish")}</span>
                  {currentLang === "EN" && <div className="w-2 h-2 rounded-full bg-[#C49A55] shadow-lg" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => changeLanguage("pt")}
                  className={cn(
                    "group flex items-center gap-3 px-4 py-2.5 mx-1 rounded-full hover:bg-[#F7F5F0] data-[highlighted]:bg-[#F7F5F0] data-[highlighted]:text-[#123B5D] transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.12em] focus:bg-[#F7F5F0] outline-none",
                    currentLang === "PT-EU" && "bg-[#F7F5F0] text-[#123B5D] border border-[#C49A55]/30"
                  )}
                >
                  <span className="flex-1">{t("navbar.langPortuguese")}</span>
                  {currentLang === "PT-EU" && <div className="w-2 h-2 rounded-full bg-[#C49A55] shadow-lg" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C49A55] hover:bg-[#b08744] text-white text-[11px] font-semibold tracking-wider transition-all duration-200 shadow-sm"
            >
              <span>{t("navbar.requestQuote") || "Request a Quote"}</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile Header Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-[100] px-4 py-3 bg-white/95 backdrop-blur-md border-b border-gray-100 flex items-center justify-between shadow-sm">
        <Link to="/" className="flex items-center">
          <img
            src="/harvane-logo.png"
            alt="Harvane Ltd Logo"
            className="h-8 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="px-4 py-1.5 rounded-full bg-[#C49A55] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1"
          >
            <span>Quote</span>
            <ArrowRight size={11} />
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center justify-center p-2 rounded-full bg-[#F7F5F0] border border-gray-200 text-[#123B5D] hover:bg-gray-100 transition-all outline-none">
              <div className="flex items-center gap-1 px-1">
                <Globe size={14} className="text-[#C49A55]" />
                <span className="text-[10px] font-extrabold tracking-[0.1em] text-[#123B5D] uppercase">{currentLang}</span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end"
              sideOffset={12}
              className="bg-white border border-gray-200 text-[#344252] rounded-xl p-2 w-[160px] z-[200] shadow-xl animate-in fade-in-0 zoom-in-95 duration-200"
            >
              <DropdownMenuItem 
                onClick={() => changeLanguage("en")} 
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 mx-1 rounded-full hover:bg-[#F7F5F0] transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.1em] focus:bg-[#F7F5F0] outline-none",
                  currentLang === "EN" && "bg-[#F7F5F0] text-[#123B5D] font-bold"
                )}
              >
                <span className="flex-1">{t("navbar.langEnglish")}</span>
                {currentLang === "EN" && <div className="w-1.5 h-1.5 rounded-full bg-[#C49A55]" />}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => changeLanguage("pt")} 
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 mx-1 rounded-full hover:bg-[#F7F5F0] transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.1em] focus:bg-[#F7F5F0] outline-none",
                  currentLang === "PT-EU" && "bg-[#F7F5F0] text-[#123B5D] font-bold"
                )}
              >
                <span className="flex-1">{t("navbar.langPortuguese")}</span>
                {currentLang === "PT-EU" && <div className="w-1.5 h-1.5 rounded-full bg-[#C49A55]" />}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </>
  );
};

export default Navbar;
