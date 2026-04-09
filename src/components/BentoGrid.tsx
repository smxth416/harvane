import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";

const BentoGrid = () => {
  return (
    <section className="h-screen flex items-center justify-center bg-[#004AAD] py-20">
      <div className="site-container h-full flex items-center justify-center">
        <div className="bento-grid-container">
          {/* Premium Linens & Bedding - 2x2 Large */}
          <div className="bento-card bento-linens group">
            <div className="bento-visual">
              <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet" fill="none" className="w-full h-full">
                <path className="sparkle" d="M220 80 L225 100 L245 105 L225 110 L220 130 L215 110 L195 105 L215 100 Z" fill="#06DB9A"/>
                <path className="sparkle-delay" d="M70 120 L73 135 L88 138 L73 141 L70 156 L67 141 L52 138 L67 135 Z" fill="#004AAD"/>
                <g transform="translate(75, 120)">
                  <rect className="towel-base" x="0" y="60" width="150" height="25" rx="8" fill="rgba(0, 74, 173, 0.1)"/>
                  <rect className="towel-mid" x="15" y="30" width="120" height="30" rx="8" fill="#004AAD"/>
                  <rect className="towel-top" x="30" y="0" width="90" height="30" rx="8" fill="#06DB9A"/>
                </g>
              </svg>
            </div>
            <div className="bento-content">
              <ScrollTextEffect per="char" preset="fade" as="h2" className="bento-title">
                Premium Linens & Bedding
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="bento-subtitle">
                Elevate guest comfort with our 800-thread count Egyptian cotton sheets, luxurious duvets, and hypoallergenic pillows designed for perfect sleep.
              </ScrollTextEffect>
            </div>
          </div>

          {/* Spa & Toiletries - 2x1 Horizontal */}
          <div className="bento-card bento-spa group">
            <div className="bento-content">
              <ScrollTextEffect per="char" preset="fade" as="h2" className="bento-title">
                Spa & Toiletries
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="bento-subtitle">
                Curated botanical shampoos, artisanal soaps, and plush bathrobes for the ultimate relaxation.
              </ScrollTextEffect>
            </div>
            <div className="bento-visual">
              <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" fill="none" className="w-full h-full">
                <circle className="bubble" cx="100" cy="140" r="8" fill="#06DB9A"/>
                <circle className="bubble bubble-delay-1" cx="130" cy="120" r="14" fill="#004AAD" opacity="0.6"/>
                <circle className="bubble bubble-delay-2" cx="70" cy="150" r="6" fill="#06DB9A"/>
                <rect x="75" y="70" width="50" height="80" rx="16" fill="#FFFFFF" opacity="0.9"/>
                <rect x="75" y="70" width="50" height="30" rx="8" fill="#004AAD"/>
                <path d="M95 70 L95 50 L105 50 L105 55 L100 55 L100 70 Z" fill="#0F172A"/>
                <circle cx="100" cy="115" r="12" fill="#06DB9A"/>
              </svg>
            </div>
          </div>

          {/* Smart Access - 1x1 Square */}
          <div className="bento-card bento-tech group">
            <div className="bento-visual">
              <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" fill="none" className="w-full h-full">
                <circle className="radar-ring" cx="100" cy="100" r="60" stroke="#004AAD" fill="none"/>
                <circle className="radar-ring radar-delay-1" cx="100" cy="100" r="60" stroke="#06DB9A" fill="none"/>
                <circle className="radar-ring radar-delay-2" cx="100" cy="100" r="60" stroke="#004AAD" fill="none"/>
                <rect x="75" y="65" width="50" height="70" rx="8" fill="#FFFFFF" stroke="#004AAD" strokeWidth="4"/>
                <circle cx="100" cy="100" r="12" fill="#06DB9A"/>
              </svg>
            </div>
            <div className="bento-content">
              <ScrollTextEffect per="char" preset="fade" as="h2" className="bento-title">
                Smart Access
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="bento-subtitle">
                Contactless RFID cards & mobile keys.
              </ScrollTextEffect>
            </div>
          </div>

          {/* Eco-Friendly - 1x1 Square */}
          <div className="bento-card bento-eco group">
            <div className="bento-visual">
              <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" fill="none" className="w-full h-full">
                <circle className="glow-circle" cx="100" cy="100" r="30" fill="#06DB9A" opacity="0.3"/>
                <path className="leaf" d="M100 130 C 65 130 50 80 100 50 C 150 80 135 130 100 130 Z" fill="#004AAD"/>
                <path className="leaf" d="M100 130 L100 65" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="bento-content">
              <ScrollTextEffect per="char" preset="fade" as="h2" className="bento-title">
                Eco-Friendly
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="bento-subtitle">
                Sustainable, biodegradable amenities.
              </ScrollTextEffect>
            </div>
          </div>

          {/* Housekeeping Carts - 4x1 Bottom Bar */}
          <div className="bento-card bento-carts group">
            <div className="bento-content">
              <ScrollTextEffect per="char" preset="fade" as="h2" className="bento-title">
                Housekeeping Carts
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="bento-subtitle">
                Silent-glide, heavy-duty utility carts engineered for seamless back-of-house operations.
              </ScrollTextEffect>
            </div>
            <div className="bento-visual">
              <svg viewBox="0 0 500 260" preserveAspectRatio="xMidYMid meet" fill="none" className="w-full h-full">
                <line x1="30" y1="200" x2="400" y2="200" stroke="rgba(0, 74, 173, 0.1)" strokeWidth="4" strokeLinecap="round"/>
                <g className="cart-assembly" transform="translate(50, 60)">
                  <rect x="20" y="120" width="100" height="12" rx="4" fill="#004AAD"/>
                  <rect x="30" y="40" width="6" height="80" rx="3" fill="#06DB9A"/>
                  <rect x="104" y="40" width="6" height="80" rx="3" fill="#06DB9A"/>
                  <path d="M30 45 Q 70 10 110 45" stroke="#06DB9A" strokeWidth="6" strokeLinecap="round" fill="none"/>
                  <rect x="45" y="80" width="50" height="40" rx="4" fill="rgba(0, 74, 173, 0.1)"/>
                  <rect x="55" y="55" width="30" height="25" rx="4" fill="#004AAD"/>
                  <g transform="translate(35, 136)">
                    <circle className="cart-wheel" cx="0" cy="0" r="10" fill="#0F172A"/>
                    <circle cx="0" cy="0" r="3" fill="#FFFFFF"/>
                  </g>
                  <g transform="translate(105, 136)">
                    <circle className="cart-wheel" cx="0" cy="0" r="10" fill="#0F172A"/>
                    <circle cx="0" cy="0" r="3" fill="#FFFFFF"/>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
