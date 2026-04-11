import { Link, useLocation } from "react-router-dom";
import { Home, Package, Info, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

// WhatsApp SVG icon
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const MobileBottomNav = () => {
  const location = useLocation();
  const { t } = useTranslation();

  const leftNavItems = [
    { name: t("navbar.home"), path: "/", icon: Home },
    { name: t("navbar.collections"), path: "/collections", icon: Package },
  ];

  const rightNavItems = [
    { name: t("navbar.about"), path: "/about", icon: Info },
    { name: t("navbar.contact"), path: "/contact", icon: Mail },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 px-4 md:px-8 pb-4 md:pb-6">
      <div className="relative w-full max-w-[500px] mx-auto h-[70px] md:h-[80px]" style={{ filter: 'drop-shadow(0px 8px 16px rgba(0, 0, 0, 0.04))' }}>
        {/* SVG Background with Perfect Notch Cutout */}
        <svg 
          className="absolute top-0 left-0 w-full h-full z-[1]" 
          viewBox="0 0 360 70" 
          preserveAspectRatio="none"
        >
          <path 
            d="M 24 0 H 126 C 134 0, 140 4, 144 12 C 152 28, 164 36, 180 36 C 196 36, 208 28, 216 12 C 220 4, 226 0, 234 0 H 336 A 24 24 0 0 1 360 24 V 46 A 24 24 0 0 1 336 70 H 24 A 24 24 0 0 1 0 46 V 24 A 24 24 0 0 1 24 0 Z" 
            fill="#FFFFFF" 
          />
        </svg>

        {/* Floating Action Button (WhatsApp) */}
        <a
          href="https://wa.me/351926679237?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20as%20vossas%20solu%C3%A7%C3%B5es%20de%20t%C3%AAxteis%20para%20hotelaria."
          target="_blank"
          rel="noopener noreferrer"
          className="absolute -top-[22px] md:-top-[26px] left-1/2 -translate-x-1/2 w-[52px] h-[52px] md:w-[60px] md:h-[60px] bg-[#06DB9A] rounded-full flex items-center justify-center text-white z-[3] hover:scale-95 active:scale-90 transition-transform duration-200"
          style={{
            boxShadow: '0 4px 12px rgba(6, 219, 154, 0.3)'
          }}
        >
          <WhatsAppIcon className="w-[22px] h-[22px] md:w-[26px] md:h-[26px]" />
        </a>

        {/* Navigation Items */}
        <ul className="relative z-[2] flex justify-between items-center h-full px-4 md:px-8 m-0 list-none">
          {/* Left Navigation Items */}
          {leftNavItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    "relative flex flex-col items-center justify-center w-[60px] md:w-[70px] h-full transition-colors duration-300",
                    active ? "text-[#06DB9A]" : "text-[#B5B5B5] hover:text-gray-600"
                  )}
                >
                  <Icon 
                    className="w-5 h-5 md:w-6 md:h-6 mt-1" 
                    strokeWidth={1.8}
                  />
                  <div 
                    className={cn(
                      "w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-[#06DB9A] mt-1.5 md:mt-2 transition-opacity duration-300",
                      active ? "opacity-100" : "opacity-0"
                    )}
                  />
                </Link>
              </li>
            );
          })}

          {/* Spacer for center notch */}
          <li className="w-20 md:w-24 pointer-events-none" />

          {/* Right Navigation Items */}
          {rightNavItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    "relative flex flex-col items-center justify-center w-[60px] md:w-[70px] h-full transition-colors duration-300",
                    active ? "text-[#06DB9A]" : "text-[#B5B5B5] hover:text-gray-600"
                  )}
                >
                  <Icon 
                    className="w-5 h-5 md:w-6 md:h-6 mt-1" 
                    strokeWidth={1.8}
                  />
                  <div 
                    className={cn(
                      "w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-[#06DB9A] mt-1.5 md:mt-2 transition-opacity duration-300",
                      active ? "opacity-100" : "opacity-0"
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default MobileBottomNav;
