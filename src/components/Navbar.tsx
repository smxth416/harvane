import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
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
  const [lang, setLang] = useState("EN");
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Collections", path: "/collections" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden lg:block fixed top-6 left-0 right-0 z-[100] px-10">
        <nav className="max-w-[1100px] mx-auto flex items-center justify-between gap-4 px-2.5 py-2 rounded-full bg-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-gray-100">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0 px-3 py-1.5 rounded-full bg-gradient-to-br from-blue-900 to-gray-700">
            <img
              src="/logo.png"
              alt="Hotel Center Logo"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* Nav Items */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "px-4 py-2 rounded-full text-[11px] uppercase font-extrabold tracking-[0.15em] transition-all duration-300",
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
              <DropdownMenuTrigger className="group flex items-center justify-center gap-1.5 w-[105px] px-3 py-2 rounded-full bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-gray-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#06DB9A]/40">
                <Globe size={12} className="text-[#06DB9A] shrink-0" />
                <span className="text-[10px] font-extrabold tracking-[0.12em] whitespace-nowrap">{lang}</span>
                <ChevronDown size={10} className="opacity-60 shrink-0" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={12}
                className="bg-white backdrop-blur-[24px] border border-gray-200 text-gray-900 rounded-[18px] p-2 w-[180px] z-[200] shadow-[0_20px_40px_rgba(0,0,0,0.15)] animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-200"
              >
                <DropdownMenuItem
                  onClick={() => setLang("EN")}
                  className={cn(
                    "group flex items-center gap-3 px-4 py-3 mx-1 rounded-[14px] hover:bg-gray-100 transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.12em] focus:bg-gray-100 outline-none",
                    lang === "EN" && "bg-gray-50 text-[#004AAD] border border-gray-200"
                  )}
                >
                  <span className="flex-1">ENGLISH</span>
                  {lang === "EN" && <div className="w-2 h-2 rounded-full bg-[#06DB9A] shadow-lg" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setLang("PT-EU")}
                  className={cn(
                    "group flex items-center gap-3 px-4 py-3 mx-1 rounded-[14px] hover:bg-gray-100 transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.12em] focus:bg-gray-100 outline-none",
                    lang === "PT-EU" && "bg-gray-50 text-[#004AAD] border border-gray-200"
                  )}
                >
                  <span className="flex-1">PORTUGUÊS (EU)</span>
                  {lang === "PT-EU" && <div className="w-2 h-2 rounded-full bg-[#06DB9A] shadow-lg" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/quote" className="quote-btn quote-btn-sm group">
              <p className="quote-text text-white">Quote</p>
              <span className="quote-icon-container">
                <svg viewBox="0 0 384 512" className="quote-icon">
                  <path d="M0 64C0 28.7 28.7 0 64 0H224V128c0 17.7 14.3 32 32 32H384V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V64zm384 64H256V0L384 128z" />
                </svg>
              </span>
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed right-4 top-6 p-2.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all z-[100] shadow-xl"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
      </button>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-2xl z-[90] flex items-center justify-center p-6">
          <div className="w-full max-w-sm bg-[#004AAD]/40 border border-white/10 rounded-[2.5rem] p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center">
              <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
              <DropdownMenu>
                <DropdownMenuTrigger className="group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-black/50 border border-white/25 text-white hover:bg-black/70 hover:border-white/35 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#06DB9A]/30 shadow-lg">
                  <span className="text-[10px] font-extrabold tracking-[0.12em]">{lang}</span>
                  <ChevronDown size={10} className="opacity-60 group-hover:opacity-80 transition-opacity duration-200" />
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  align="end"
                  sideOffset={8}
                  className="bg-black/95 backdrop-blur-[24px] border border-white/20 text-white rounded-[16px] p-2 w-[160px] z-[200] shadow-[0_16px_32px_rgba(0,0,0,0.6)]"
                >
                  <DropdownMenuItem 
                    onClick={() => setLang("EN")} 
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 mx-1 rounded-[12px] hover:bg-white/15 transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.1em] focus:bg-white/15 outline-none",
                      lang === "EN" && "bg-white/10 text-white border border-white/20"
                    )}
                  >
                    <span className="flex-1">ENGLISH</span>
                    {lang === "EN" && <div className="w-1.5 h-1.5 rounded-full bg-[#06DB9A]" />}
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setLang("PT-EU")} 
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 mx-1 rounded-[12px] hover:bg-white/15 transition-all duration-200 cursor-pointer text-[10px] font-bold tracking-[0.1em] focus:bg-white/15 outline-none",
                      lang === "PT-EU" && "bg-white/10 text-white border border-white/20"
                    )}
                  >
                    <span className="flex-1">PORTUGUÊS (EU)</span>
                    {lang === "PT-EU" && <div className="w-1.5 h-1.5 rounded-full bg-[#06DB9A]" />}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="w-full h-px bg-white/10" />

            <div className="space-y-4 text-center">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block py-2 text-sm uppercase tracking-[0.25em] transition-all duration-300 font-bold",
                    isActive(item.path)
                      ? "text-[#06DB9A] font-extrabold"
                      : "text-white/60 hover:text-white"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
              <Link
                to="/quote"
                onClick={() => setIsOpen(false)}
                className="block text-center py-4 rounded-full bg-[#06DB9A] text-[#004AAD] text-xs font-bold uppercase tracking-widest"
              >
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
