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
                <path className="sparkle" d="M220 80 L225 100 L245 105 L225 110 L220 130 L215 110 L195 105 L215 100 Z" fill="#06DB9A" />
                <path className="sparkle-delay" d="M70 120 L73 135 L88 138 L73 141 L70 156 L67 141 L52 138 L67 135 Z" fill="#004AAD" />
                <g transform="translate(75, 120)">
                  <rect className="towel-base" x="0" y="60" width="150" height="25" rx="8" fill="rgba(0, 74, 173, 0.1)" />
                  <rect className="towel-mid" x="15" y="30" width="120" height="30" rx="8" fill="#004AAD" />
                  <rect className="towel-top" x="30" y="0" width="90" height="30" rx="8" fill="#06DB9A" />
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
                <circle className="bubble" cx="100" cy="140" r="8" fill="#06DB9A" />
                <circle className="bubble bubble-delay-1" cx="130" cy="120" r="14" fill="#004AAD" opacity="0.6" />
                <circle className="bubble bubble-delay-2" cx="70" cy="150" r="6" fill="#06DB9A" />
                <rect x="75" y="70" width="50" height="80" rx="16" fill="#FFFFFF" opacity="0.9" />
                <rect x="75" y="70" width="50" height="30" rx="8" fill="#004AAD" />
                <path d="M95 70 L95 50 L105 50 L105 55 L100 55 L100 70 Z" fill="#0F172A" />
                <circle cx="100" cy="115" r="12" fill="#06DB9A" />
              </svg>
            </div>
          </div>

          {/* Smart Access - 1x1 Square */}
          <div className="bento-card bento-tech group">
            <div className="bento-visual">
              <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" fill="none" className="w-full h-full">
                <circle className="radar-ring" cx="100" cy="100" r="60" stroke="#004AAD" fill="none" />
                <circle className="radar-ring radar-delay-1" cx="100" cy="100" r="60" stroke="#06DB9A" fill="none" />
                <circle className="radar-ring radar-delay-2" cx="100" cy="100" r="60" stroke="#004AAD" fill="none" />
                <rect x="75" y="65" width="50" height="70" rx="8" fill="#FFFFFF" stroke="#004AAD" strokeWidth="4" />
                <circle cx="100" cy="100" r="12" fill="#06DB9A" />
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
                <circle className="glow-circle" cx="100" cy="100" r="30" fill="#06DB9A" opacity="0.3" />
                <path className="leaf" d="M100 130 C 65 130 50 80 100 50 C 150 80 135 130 100 130 Z" fill="#004AAD" />
                <path className="leaf" d="M100 130 L100 65" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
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

          {/* Hospitals & Clinics - 4x1 Bottom Bar (UPGRADED) */}
          <div className="bento-card bento-healthcare group">
            <div className="bento-content relative z-10 pointer-events-none">
              <ScrollTextEffect per="char" preset="fade" as="h2" className="bento-title">
                Hospitals & Clinics
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="bento-subtitle">
                Durable, easy-care textiles for healthcare units. Rigorously compliant with clinical hygiene standards.
              </ScrollTextEffect>
            </div>

            <div className="bento-visual absolute inset-0 w-full h-full">
              <svg viewBox="0 0 500 240" preserveAspectRatio="xMidYMid meet" fill="none" className="w-full h-full">
                <defs>
                  {/* Internal CSS for X-Ray Scanner & Floating elements */}
                  <style>
                    {`
                      @keyframes scan-sweep {
                        0% { transform: translateX(-80px); }
                        50% { transform: translateX(580px); }
                        100% { transform: translateX(-80px); }
                      }
                      @keyframes float-icon {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-6px); }
                      }
                      .scanner-layer { animation: scan-sweep 10s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
                      .float-1 { animation: float-icon 4s ease-in-out infinite; }
                      .float-2 { animation: float-icon 4s ease-in-out infinite 0.5s; }
                      .float-3 { animation: float-icon 4s ease-in-out infinite 1s; }
                      .float-4 { animation: float-icon 4s ease-in-out infinite 1.5s; }
                    `}
                  </style>

                  {/* Soft Background Grid */}
                  <pattern id="clinical-grid-new" width="30" height="30" patternUnits="userSpaceOnUse">
                    <circle cx="15" cy="15" r="1" fill="#004AAD" opacity="0.15" />
                  </pattern>

                  {/* Sci-Fi Glow Filter */}
                  <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Gradients for Sweep Transition */}
                  <linearGradient id="grad-proc" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="98%" stopColor="white" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                  <linearGradient id="grad-base" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="2%" stopColor="white" />
                  </linearGradient>

                  {/* Mask for Processed Layer (Left of Beam) */}
                  <mask id="m-proc">
                    <rect className="beam" x="-500" y="0" width="500" height="240" fill="url(#grad-proc)" />
                  </mask>
                  <mask id="m-base">
                    <rect className="beam" x="0" y="0" width="500" height="240" fill="url(#grad-base)" />
                  </mask>

                  <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06DB9A" stopOpacity="0" />
                    <stop offset="50%" stopColor="#06DB9A" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#06DB9A" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Background Grid */}
                <rect width="100%" height="100%" fill="url(#clinical-grid-new)" />

                {/* Pill Shape Container (Base) */}

                {/* Pill Shape Container (Processed) */}

                {/* =======================================================
                    LAYER 1: STANDARD STATE (Subdued Clinical Blue)
                    ======================================================= */}
                <g className="base-layer" stroke="#004AAD" strokeWidth="1.5" mask="url(#base-mask)">
                  {/* Icon 1: EKG Monitor */}
                  <g transform="translate(60, 90)">
                    <g className="float-1">
                      <rect x="0" y="0" width="60" height="40" rx="6" fill="#004AAD" opacity="0.05" />
                      <polyline points="0,20 15,20 25,5 35,35 45,20 60,20" opacity="0.3" />
                    </g>
                  </g>

                  {/* Icon 2: Lab/Hygiene Flask */}
                  <g transform="translate(170, 85)">
                    <g className="float-2">
                      <path d="M20,0 L30,0 L30,15 L50,50 L0,50 L20,15 Z" fill="#004AAD" opacity="0.05" />
                    </g>
                  </g>

                  {/* Icon 3: Medical Textiles Stack */}
                  <g transform="translate(280, 95)">
                    <g className="float-3">
                      <rect x="0" y="30" width="80" height="12" rx="4" fill="#004AAD" opacity="0.1" />
                      <rect x="5" y="15" width="70" height="12" rx="4" fill="#004AAD" opacity="0.15" />
                      <rect x="10" y="0" width="60" height="12" rx="4" fill="#06DB9A" opacity="0.6" />
                    </g>
                  </g>

                  {/* Icon 4: Hygiene Shield */}
                  <g transform="translate(410, 85)">
                    <g className="float-4">
                      <path d="M0,5 L25,-5 L50,5 L50,25 C50,45 38,60 25,70 C12,60 0,45 0,25 Z" fill="#004AAD" opacity="0.05" />
                    </g>
                  </g>
                </g>

                {/* =======================================================
                    LAYER 2: X-RAY STATE (Revealed only by the scanner)
                    ======================================================= */}
                <g mask="url(#processed-mask)">
                  {/* Neon processed state */}
                  <rect width="100%" height="100%" fill="rgba(6, 219, 154, 0.03)" />

                  {/* Pill Shape Container (X-Ray State) */}
                  <rect x="30" y="55" width="440" height="110" rx="55" fill="#06DB9A" opacity="0.05" stroke="#06DB9A" strokeWidth="1" strokeOpacity="0.2" filter="url(#neon-glow)" />

                  <g stroke="#004AAD" strokeWidth="2">
                    {/* X-Ray Icon 1: EKG Monitor */}
                    <g transform="translate(60, 90)">
                      <g className="float-1">
                        <rect x="0" y="0" width="60" height="40" rx="6" fill="#06DB9A" fillOpacity="0.05" strokeWidth="1" />
                        <polyline points="0,20 15,20 25,5 35,35 45,20 60,20" strokeWidth="2" />
                        <text x="5" y="35" fill="#004AAD" fontSize="7" fontFamily="monospace" stroke="none">SYS_OK</text>
                      </g>
                    </g>

                    {/* X-Ray Icon 2: Lab/Hygiene Flask */}
                    <g transform="translate(170, 85)">
                      <g className="float-2">
                        <path d="M20,0 L30,0 L30,15 L50,50 L0,50 L20,15 Z" fill="#06DB9A" fillOpacity="0.1" />
                        <circle cx="25" cy="40" r="3" fill="#06DB9A" stroke="none" />
                        <circle cx="35" cy="30" r="1.5" fill="#06DB9A" stroke="none" />
                      </g>
                    </g>

                    {/* X-Ray Icon 3: Medical Textiles Stack */}
                    <g transform="translate(280, 95)">
                      <g className="float-3">
                        <rect x="0" y="30" width="80" height="12" rx="4" fill="#06DB9A" fillOpacity="0.1" strokeWidth="1.5" />
                        <rect x="5" y="15" width="70" height="12" rx="4" fill="#06DB9A" fillOpacity="0.2" strokeWidth="1.5" />
                        <rect x="10" y="0" width="60" height="12" rx="4" fill="#06DB9A" fillOpacity="0.4" strokeWidth="1.5" />
                        <path d="M15,5 L65,5 M10,20 L70,20 M5,35 L75,35" strokeWidth="0.5" opacity="0.5" strokeDasharray="2 1" />
                      </g>
                    </g>

                    {/* X-Ray Icon 4: Hygiene Shield */}
                    <g transform="translate(410, 85)">
                      <g className="float-4">
                        <path d="M0,5 L25,-5 L50,5 L50,25 C50,45 38,60 25,70 C12,60 0,45 0,25 Z" fill="#06DB9A" fillOpacity="0.05" />
                        <path d="M15,30 L22,37 L35,20" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                    </g>
                  </g>
                </g>

                {/* =======================================================
                    LAYER 3: THE SCANNER HUD (Sweeps across the card)
                    ======================================================= */}
                <g className="scanner-layer">
                  {/* Central Glow Beam */}
                  <rect x="-40" y="0" width="80" height="240" fill="url(#beam-gradient)" />

                  {/* Intense Center Line */}
                  <line x1="0" y1="0" x2="0" y2="240" stroke="#06DB9A" strokeWidth="2" filter="url(#neon-glow)" />
                  <line x1="0" y1="0" x2="0" y2="240" stroke="#FFFFFF" strokeWidth="1" opacity="0.8" />

                  {/* Sci-Fi HUD Trackers attached to the beam */}
                  <path d="M -10,15 L 0,15 L 0,25 M 10,15 L 0,15" stroke="#06DB9A" strokeWidth="1" opacity="0.8" />
                  <path d="M -10,225 L 0,225 L 0,215 M 10,225 L 0,225" stroke="#06DB9A" strokeWidth="1" opacity="0.8" />

                  {/* HUD Text trailing the line */}
                  <text x="8" y="22" fill="#06DB9A" fontSize="9" fontFamily="monospace" letterSpacing="1" filter="url(#neon-glow)">
                    ANALYZING_
                  </text>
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
