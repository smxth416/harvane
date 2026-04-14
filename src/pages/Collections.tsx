import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import { ArrowRight, ChevronRight, Bookmark, Sparkles } from "lucide-react";

const Collections = () => {
  const { t } = useTranslation();

  const products = [
    { tagKey: "Signature", titleKey: "heritageCottonSuite", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuzwAx0clT8UiLYJEzEQZOq5ERyonPSTP2Xm-0Ws7mW2XhPBsP_tKarF7A5fHReVeXf5FmBpJMlNRiKAn1neGYD20EwiS1O61aS4dFIfmA5rqjVJiY8ieO5nScXonfcC94ehMuWFd9S6Ofk_0Ek1eLo6XiyPd9DKaR3iPm-fFnh7JeaCkkTwd8Rf8qGaYDw2MPapor6zkBSjqs2h6Rl49DlO5OthE4UOSddWM99t6Nr-VubEgjF8FBeC1_aW2If_oePoNVvqbC4Uv1", range: "Signature" },
    { tagKey: "Premium", titleKey: "velvetTexturePlaid", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5zRhajUoAyfquJKwSeo4WmUOfmVnDC2gXxofrSbGa4pkAs2PTu1juD2KwXBDgCYoqeq5E3UmI7Bimz5Xf6kZrHwQJ00c-_VgofjERnWskawymhKPDfrPNbB5NdiZYnLMzGFBE8H4lpaLuVzqU5AhMWW7bC5Sa7h_4D6Y8-GXQCKcorunR_yvt7bODgJqLOmIvDYjrquhqzd6TUtUAQUXjE6n56XVZF0K8_X02hMOhr31bCnGsnbrZv7gdpPDxE8nxb-S1C841s50v", range: "Premium" },
    { tagKey: "Essential", titleKey: "classicBistroLinen", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS-Gl_jYi3WClkveHD4Ga_eVw5igmjXavTWBU5IexKU0Sy_n8ed-Ixf1ZskD98EBRp2f3FhEdO10nXmU86yIq_v4WO8bSyfYX9yRKIFRhHooAnvvgBVXOjClm1dQu_zoxVZPt_dZIZbShpINEFNzqpGd7IsWa1kQOBL0TUw4u0qfpiACv9zxE8MPZljMWzCcdZPtA_6m4mbYAEtKzvr3q9K15DMxCMsS9moj8NVKM777gb7_XCdwbcONuPywUOJl-sNrPH9IzTTEMx", range: "Essential" },
    { tagKey: "Signature", titleKey: "modalSilkBathrobe", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkrrqje73ao6XzOUS13usdNpYt3hBEh6qriyshHXmqtkke2PZwhGZ3YDJJDACnOcBPCPJV-nubP2xiWp1Ioh0ptnupFFErWxNVjNm94bMpt37HV7uLBaNVCXPjetJp_sBnLtiRH3lKCxwO73o7fqS_eqyDw5N6s9SPztzAVqiO7qXKDPE9AnNlTXK_adJUlLb0Fhx8r9_0agFORzCAgLinH9H3WQbzmaESBw2F6R0cgJqN1L9YyoF7NOqKlGdYYHNKt-BPzb5x1kf2", range: "Signature" },
    { tagKey: "Premium", titleKey: "artisanNapkinSet", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp-IM1rTzPRhLmvTVLJUGi-bffu6w-I0eQPQyPPM6sRHXM4QNR_JJvCdRKac7RA-jbN4b9rtJAupjy63b4VdDgT1V6hOUyljDdGYbyCQksSKf-njPJrB_vcYJSYFor-SPg-7bHky-cy1Xeh6mEIaeJS0nvZJvsRoFBSo1XdeFrwquEI4o2_W2OtpIC23NOYI00urX1pXUfHZnBEqznCXGMI-l4XajNZk3hXVRE8LdjrybM6T2G-wWwmGJkb0hfuDQRYbOQ_ime6JHA", range: "Premium" },
    { tagKey: "Signature", titleKey: "etherealSheerDrapery", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCj8yGzYOaJ7JoNOUPrgsII7IaHVyQjiS2fbu2LWPWKk81CNP8Y3EgJejYHB7AvE1hql7K466JBCB7pnE7dB6CnktGmt4Rjzxa0bM20-Ic9DOeq07E0VmsvnPE8cFAKmQrI5sxleRDPBLw84dkuDGowcm18cNlNUugR0r2B4LjJQ2xLvtGpgddA8IFxmYSdpOI-IDensUEr7myBp1YQz5kaBL0nk6EmbgUrHtLwEvGormPIO_Z54oCMLJNcWc-Ef-QTZI3-bXJghtS0", range: "Signature" },
  ];

  const filterKeys = [
    { key: "allCollections", range: "All" },
    { key: "essentialRange", range: "Essential" },
    { key: "premiumHeritage", range: "Premium" },
    { key: "signatureSeries", range: "Signature" },
  ];

  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProducts = activeFilter === "All"
    ? products
    : products.filter((p) => p.range === activeFilter);

  return (
    <div className="bg-[#004AAD] text-white">

      <main>
        {/* Custom Dashboard Hero - 100vh with Spacing */}
        <section className="h-screen w-full flex items-center justify-center bg-[#004AAD] relative overflow-hidden p-10 md:p-16 lg:p-20">
          {/* Subtle background texture/glow */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#06DB9A]/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 w-full flex items-center justify-center px-4">
            {/* The Dashboard Mockup - ADJUST PIXELS HERE (W / H) */}
            <div
              className="w-full lg:w-[980px] lg:h-[500px] bg-white rounded-[25px] overflow-hidden shadow-2xl flex flex-col pt-5 px-6 md:px-10 pb-8"
            >
              <div className="flex flex-col space-y-4 w-full mx-auto h-full">
                {/* Header */}
                <h2 className="text-[#1A1A1A] text-[22px] font-semibold flex items-center gap-2">
                  {t('collections.dashboard.greeting')}
                </h2>

                {/* Top Row Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Most Sourced */}
                  <div className="bg-[#F9FAFB] rounded-[18px] p-4 border border-[#F2F4F7]">
                    <h3 className="text-[#667085] text-[11px] font-medium tracking-tight uppercase mb-3">{t('collections.dashboard.sourcedCategories')}</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 bg-white p-1.5 rounded-lg border border-[#F2F4F7]">
                        <span className="text-[13px]">🛏️</span>
                        <span className="text-[#344054] text-[10px] font-medium">{t('collections.dashboard.stats.bedLinen')}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white p-1.5 rounded-lg border border-[#F2F4F7]">
                        <span className="text-[13px]">🧖</span>
                        <span className="text-[#344054] text-[10px] font-medium">{t('collections.dashboard.stats.towels')}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white p-1.5 rounded-lg border border-[#F2F4F7]">
                        <span className="text-[13px]">👘</span>
                        <span className="text-[#344054] text-[10px] font-medium">{t('collections.dashboard.stats.bathRobes')}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white p-1.5 rounded-lg border border-[#F2F4F7]">
                        <span className="text-[13px]">🧴</span>
                        <span className="text-[#344054] text-[10px] font-medium">{t('collections.dashboard.stats.toiletryKits')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Trending Product */}
                  <div className="bg-[#F9FAFB] rounded-[18px] p-4 border border-[#F2F4F7] flex flex-col">
                    <h3 className="text-[#667085] text-[11px] font-medium tracking-tight uppercase mb-3">{t('collections.dashboard.trendingProduct')}</h3>
                    <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-[#F2F4F7] flex-1">
                      <div className="w-9 h-9 bg-[#F2F4F7] rounded-lg flex items-center justify-center text-lg">🛏️</div>
                      <div>
                        <p className="text-[#344054] text-[12px] font-bold">{t('collections.dashboard.stats.ecoLinenSet')}</p>
                        <p className="text-[#667085] text-[10px]">{t('collections.dashboard.stats.highlyRequested')}</p>
                      </div>
                    </div>
                  </div>

                  {/* Average Lead Time */}
                  <div className="bg-[#F9FAFB] rounded-[18px] p-4 border border-[#F2F4F7] flex flex-col justify-between">
                    <h3 className="text-[#667085] text-[11px] font-medium tracking-tight uppercase mb-3">{t('collections.dashboard.avgLeadTime')}</h3>
                    <div className="flex flex-col mt-auto pb-1">
                      <p className="text-[#1A1A1A] text-[24px] font-bold leading-none">{t('collections.dashboard.leadTimeValue')}</p>
                      <p className="text-[#667085] text-[10px] mt-1.5">{t('collections.dashboard.leadTimeDesc')}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Section: Chart and Volume */}
                <div className="bg-[#F9FAFB] rounded-[20px] p-5 border border-[#F2F4F7] relative flex-[1.5] flex flex-col w-full overflow-hidden">
                  <h3 className="text-[#1A1A1A] text-[15px] font-semibold mb-4">
                    {t('collections.dashboard.volumeTitle')}
                  </h3>

                  <div className="flex-1 flex flex-col lg:flex-row items-center justify-between gap-10 w-full relative">

                    {/* Full Donut Geometry - Clipped to Half */}
                    <div className="relative w-full max-w-[360px] aspect-[2/1] overflow-hidden flex items-start justify-center">
                      <svg
                        viewBox="0 0 2253 2253"
                        className="w-full h-auto transform translate-y-2"
                        style={{ filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.05))' }}
                      >
                        <defs>
                          <linearGradient id="gradient-yellow" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FEC84B" />
                            <stop offset="100%" stopColor="#FDB022" />
                          </linearGradient>
                          <linearGradient id="gradient-pink" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#EE46BC" />
                            <stop offset="100%" stopColor="#F43F5E" />
                          </linearGradient>
                          <linearGradient id="gradient-purple" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#9E77ED" />
                            <stop offset="100%" stopColor="#7F56D9" />
                          </linearGradient>
                        </defs>

                        {/* Top Right */}
                        <path d="M1996.79,750.734c-153.978,-330.174 -485.322,-541.243 -849.664,-541.243l-0,468.704c182.171,0 347.843,105.535 424.832,270.622l424.832,-198.083Z" fill="url(#gradient-yellow)" />

                        {/* Large Left */}
                        <path d="M1147.12,209.491c-517.767,0 -937.5,419.733 -937.5,937.5c-0,428.307 290.275,802.155 705.228,908.271l116.136,-454.135c-207.477,-53.058 -352.614,-239.982 -352.614,-454.136c-0,-258.883 209.866,-468.75 468.75,-468.75l-0,-468.75Z" fill="url(#gradient-pink)" />

                        {/* Bottom Right */}
                        <path d="M904.478,2052.55c500.125,134.008 1014.19,-162.788 1148.2,-662.913c64.353,-240.168 30.664,-496.064 -93.656,-711.393l-405.95,234.375c62.16,107.665 79.005,235.613 46.829,355.697c-67.004,250.062 -324.037,398.46 -574.099,331.456l-121.322,452.778Z" fill="url(#gradient-purple)" />
                      </svg>

                      {/* Tooltip Label */}
                      <div className="absolute top-[20%] left-[8%] bg-white px-3 py-1.5 rounded-lg shadow-md border border-[#F2F4F7] flex items-center gap-2 z-10 transition-transform hover:scale-105 cursor-default">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#EE46BC]" />
                        <span className="text-[#344054] text-[11px] font-bold">{t('collections.dashboard.categories.hotels')}</span>
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="w-full lg:w-44 flex flex-col justify-center space-y-4 shrink-0">
                      {[
                        { key: 'hospitals', color: '#FEC84B' },
                        { key: 'hotels', color: '#EE46BC' },
                        { key: 'gyms', color: '#9E77ED' }
                      ].map((item) => (
                        <div key={item.key} className="flex items-center gap-3 pb-2.5 border-b border-[#F2F4F7] last:border-0 hover:translate-x-1 transition-transform cursor-default group">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className="text-[#667085] text-[13px] font-semibold">{t(`collections.dashboard.categories.${item.key}`)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Brand Blue Shadow Fade (Bottom overlay) */}
          <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#004AAD] to-transparent z-10 pointer-events-none" />

          {/* Enhanced Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
            <div className="w-[1px] h-10 bg-white/10 relative overflow-hidden rounded-full">
              <div 
                className="absolute top-0 left-0 w-full h-[40%] bg-gradient-to-b from-transparent via-white/80 to-transparent"
                style={{
                  animation: 'scroll-travel 2s infinite ease-in-out'
                }}
              />
            </div>
          </div>

          <style>{`
            @keyframes scroll-travel {
              0% { top: -40%; }
              100% { top: 100%; }
            }
          `}</style>
        </section>

        {/* Product Grid */}
        <section className="min-h-screen py-16 bg-white flex flex-col justify-center">
          <div className="site-container">
            <div className="mb-10 text-center md:text-left">
              <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-gray-500 mb-3 block">{t("collections.catalogLabel")}</span>
              <h2 className="text-[28px] md:text-[36px] text-[#004AAD] font-headline mb-3">{t("collections.catalogHeading")}</h2>
              <p className="text-[15px] text-gray-600 max-w-2xl font-light">{t("collections.catalogDesc")}</p>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-10 border-b border-gray-100 pb-6">
              {filterKeys.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.range)}
                  className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all ${activeFilter === f.range
                    ? "bg-[#06DB9A] text-[#004AAD]"
                    : "bg-[#004AAD]/5 text-[#004AAD] hover:bg-[#004AAD]/10"
                    }`}
                >
                  {t(`collections.${f.key}`)}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.titleKey} className="group bg-[#F5F5F5] border border-gray-100 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:bg-white">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      alt={t(`collections.products.${product.titleKey}.title`)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={product.img}
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#06DB9A]/90 backdrop-blur px-3 py-1 rounded-full text-[0.6rem] font-bold uppercase tracking-widest text-[#004AAD]">
                        {t(`collections.tags.${product.tagKey}`)}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-headline text-2xl text-[#004AAD] mb-1">{t(`collections.products.${product.titleKey}.title`)}</h3>
                    <p className="text-gray-600 text-sm mb-5 leading-relaxed">{t(`collections.products.${product.titleKey}.desc`)}</p>
                    <div className="flex justify-between items-center">
                      <button className="text-[#004AAD] font-bold text-sm tracking-wide flex items-center gap-2 group/btn hover:opacity-80 transition-all">
                        {t("collections.viewDetails")}
                        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                      <Bookmark className="w-4 h-4 text-[#004AAD]/20" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="min-h-[85vh] flex items-center bg-[#F5F5F5] py-20 relative overflow-hidden">
          <div className="absolute top-20 right-20 w-64 h-64 bg-[#06DB9A]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#004AAD]/5 rounded-full blur-3xl" />

          <div className="site-container relative z-10">
            <div className="text-center max-w-3xl mx-auto bg-white backdrop-blur-sm border border-gray-100 rounded-3xl p-12 md:p-16 shadow-xl">
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-5xl mb-6 text-[#004AAD]">
                {t("collections.ctaHeading")}
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="text-gray-600 text-base md:text-lg mb-10 leading-relaxed">
                {t("collections.ctaDesc")}
              </ScrollTextEffect>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#06DB9A] text-[#004AAD] font-bold text-sm uppercase tracking-wider hover:bg-[#05c589] transition-all duration-300 hover:scale-105 shadow-md">
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  {t("collections.requestProposal")}
                </Link>
                <Link to="/contact" className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#004AAD] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#004AAD]/90 transition-all duration-300 hover:scale-105 shadow-md">
                  {t("collections.contactTeam")}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Collections;
