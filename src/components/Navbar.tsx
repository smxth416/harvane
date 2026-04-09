import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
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
      <div className="hidden lg:block fixed top-4 left-1/2 transform -translate-x-1/2 z-[100]">
        <nav className="bg-[#004AAD]/95 backdrop-blur-md rounded-full shadow-lg shadow-black/10 border border-[#06DB9A]/20 px-6 py-3.5 flex items-center gap-8">
          <Link to="/" className="flex items-center gap-3 mr-4">
            <div className="w-10 h-10 rounded-full bg-[#06DB9A] flex items-center justify-center">
              <svg className="w-6 h-6 text-[#004AAD]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
          </Link>
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "text-xs uppercase tracking-widest transition-all duration-200",
                isActive(item.path)
                  ? "text-[#06DB9A] font-bold border-b border-[#06DB9A] pb-0.5"
                  : "text-white/80 hover:text-[#06DB9A]"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/quote"
            className="bg-[#06DB9A] text-[#004AAD] px-5 py-2 rounded-full font-bold uppercase tracking-wider text-xs hover:opacity-80 transition-all active:scale-95"
          >
            Request Quote
          </Link>
        </nav>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed right-4 top-6 p-2 rounded-full bg-[#004AAD]/90 backdrop-blur-sm border border-[#06DB9A]/30 hover:bg-[#004AAD] transition-colors z-[100]"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
      </button>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden fixed top-20 right-4 bg-[#004AAD]/95 backdrop-blur-xl border border-[#06DB9A]/30 rounded-2xl p-2 min-w-48 z-[90]">
          <div className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive(item.path)
                    ? "bg-[#06DB9A] text-[#004AAD]"
                    : "text-white/80 hover:text-[#06DB9A] hover:bg-[#06DB9A]/10"
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="border-t border-[#06DB9A]/20 pt-2 mt-2">
              <Link
                to="/quote"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 rounded-xl text-sm font-medium bg-[#06DB9A] text-[#004AAD] hover:opacity-90 transition-all duration-200"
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
