import { useTranslation } from "react-i18next";

const BentoGrid = () => {
  const { t } = useTranslation();

  return (
    <section className="min-h-screen lg:h-screen w-full flex items-center justify-center bg-[#F5F5F5] overflow-hidden py-20 lg:py-0">
      <div className="site-container flex items-center justify-center px-5 md:px-8 lg:px-10">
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
              <h2 className="bento-title">
                {t("bento.linensTitle")}
              </h2>
              <p className="bento-subtitle">
                {t("bento.linensDesc")}
              </p>
            </div>
          </div>

          {/* Spa & Toiletries - 2x1 Horizontal */}
          <div className="bento-card bento-spa group">
            <div className="bento-content">
              <h2 className="bento-title">
                {t("bento.spaTitle")}
              </h2>
              <p className="bento-subtitle">
                {t("bento.spaDesc")}
              </p>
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
              <h2 className="bento-title">
                {t("bento.smartAccessTitle")}
              </h2>
              <p className="bento-subtitle">
                {t("bento.smartAccessDesc")}
              </p>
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
              <h2 className="bento-title">
                {t("bento.ecoTitle")}
              </h2>
              <p className="bento-subtitle">
                {t("bento.ecoDesc")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
