import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Footer from "@/components/Footer";
import BentoGrid from "@/components/BentoGrid";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import { useAnimate } from "framer-motion";
import { useEffect } from "react";
import {
  Hotel,
  Sparkles,
  Building2,
  Home,
  ShieldCheck,
  Leaf,
  Package,
  MapPin,
  Truck,
  Layers,
  Tag,
  CreditCard,
  ArrowRight,
  UserRound,
  Dumbbell,
  Droplets,
  Stethoscope,
  BedDouble,
  KeyRound,
} from "lucide-react";

// Proper WhatsApp SVG icon
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const FancyBrandButton = ({ children }: { children: React.ReactNode }) => (
  <button className="fancy-brand-btn">
    <div className="dots_border" />
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="sparkle">
      <path className="path" strokeLinejoin="round" strokeLinecap="round" stroke="currentColor" fill="currentColor" d="M14.187 8.096L15 5.25L15.813 8.096C16.0231 8.83114 16.4171 9.50062 16.9577 10.0413C17.4984 10.5819 18.1679 10.9759 18.903 11.186L21.75 12L18.904 12.813C18.1689 13.0231 17.4994 13.4171 16.9587 13.9577C16.4181 14.4984 16.0241 15.1679 15.814 15.903L15 18.75L14.187 15.904C13.9769 15.1689 13.5829 14.4994 13.0423 13.9587C12.5016 13.4181 11.8321 13.0241 11.097 12.814L8.25 12L11.096 11.187C11.8311 10.9769 12.5006 10.5829 13.0413 10.0423C13.5819 9.50162 13.9759 8.83214 14.186 8.097L14.187 8.096Z" />
      <path className="path" strokeLinejoin="round" strokeLinecap="round" stroke="currentColor" fill="currentColor" d="M6 14.25L5.741 15.285C5.59267 15.8785 5.28579 16.4206 4.85319 16.8532C4.42059 17.2858 3.87853 17.5927 3.285 17.741L2.25 18L3.285 18.259C3.87853 18.4073 4.42059 18.7142 4.85319 19.1468C5.28579 19.5794 5.59267 20.1215 5.741 20.715L6 21.75L6.259 20.715C6.40725 20.1216 6.71398 19.5796 7.14639 19.147C7.5788 18.7144 8.12065 18.4075 8.714 18.259L9.75 18L8.714 17.741C8.12065 17.5925 7.5788 17.2856 7.14639 16.853C6.71398 16.4204 6.40725 15.8784 6.259 15.285L6 14.25Z" />
      <path className="path" strokeLinejoin="round" strokeLinecap="round" stroke="currentColor" fill="currentColor" d="M6.5 4L6.303 4.5915C6.24777 4.75718 6.15472 4.90774 6.03123 5.03123C5.90774 5.15472 5.75718 5.24777 5.5915 5.303L5 5.5L5.5915 5.697C5.75718 5.75223 5.90774 5.84528 6.03123 5.96877C6.15472 6.09226 6.24777 6.24282 6.303 6.4085L6.5 7L6.697 6.4085C6.75223 6.24282 6.84528 6.09226 6.96877 5.96877C7.09226 5.84528 7.24282 5.75223 7.4085 5.697L8 5.5L7.4085 5.303C7.24282 5.24777 7.09226 5.15472 6.96877 5.03123C6.84528 4.90774 6.75223 4.75718 6.697 4.5915L6.5 4Z" />
    </svg>
    <span className="text_button">{children}</span>
  </button>
);

const ExploreButton = () => {
  const { t } = useTranslation();
  return (
    <Link to="/collections" className="explore-btn group">
      <span className="explore-icon-container">
        <svg viewBox="0 0 24 24" className="explore-icon compass-animated">
          <defs>
            <linearGradient id="needleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="50%" stopColor="#FF4D00" />
              <stop offset="50%" stopColor="#0084FF" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="0.5" className="opacity-20" />
          <path d="M12 3L14.5 12L12 21L9.5 12L12 3Z" className="compass-needle" />
          <circle cx="12" cy="12" r="1.5" fill="white" stroke="#004AAD" strokeWidth="0.5" />
        </svg>
      </span>
      <p className="explore-text">{t("hero.explore")}</p>
    </Link>
  );
};

const ContactButton = () => {
  const { t } = useTranslation();
  return (
    <Link
      to="/contact"
      className="flex items-center gap-1 pl-4 pr-0.5 py-0.5 rounded-full bg-white text-[#004AAD] text-[13px] font-bold uppercase tracking-[0.2em] hover:bg-white/90 transition-colors duration-200"
    >
      {t("hero.contact")}
      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#004AAD] shrink-0">
        <UserRound size={20} strokeWidth={1.8} className="text-white" />
      </span>
    </Link>
  );
};

const Index = () => {
  const [scope, animate] = useAnimate();
  const { t } = useTranslation();

  useEffect(() => {
    animate(
      [
        // Phase 1: Priority Shipping (1) - All become visible
        ["#badge-1", { opacity: 1 }, { duration: 0.1 }],
        ["#badge-2", { opacity: 1 }, { duration: 0.1 }],
        ["#badge-3", { opacity: 1 }, { duration: 0.1 }],
        ["#badge-4", { opacity: 1 }, { duration: 0.1 }],
        ["#badge-1", { opacity: 1 }, { duration: 1.5 }], // Hold phase

        // Release to baseline
        ["#badge-1", { opacity: 0.3 }, { duration: 0.1 }],
        ["#badge-2", { opacity: 0.3 }, { duration: 0.1 }],
        ["#badge-3", { opacity: 0.3 }, { duration: 0.1 }],
        ["#badge-4", { opacity: 0.7 }, { duration: 0.1 }],

        // Phase 2: Net 30/60 (2)
        ["#badge-2", { opacity: 1 }, { duration: 0.3 }],
        ["#badge-2", { opacity: 1 }, { duration: 1.5 }],
        ["#badge-2", { opacity: 0.3 }, { duration: 0.3 }],

        // Phase 3: Global Logistics (3)
        ["#badge-3", { opacity: 1 }, { duration: 0.3 }],
        ["#badge-3", { opacity: 1 }, { duration: 1.5 }],
        ["#badge-3", { opacity: 0.3 }, { duration: 0.3 }],

        // Phase 4: B2B Portals (4)
        ["#badge-4", { opacity: 1 }, { duration: 0.3 }],
        ["#badge-4", { opacity: 1 }, { duration: 1.5 }],
        ["#badge-4", { opacity: 0.7 }, { duration: 0.3 }],
      ],
      { repeat: Number.POSITIVE_INFINITY }
    );
  }, [animate]);

  const ecosystemCards = [
    { icon: <Hotel className="w-7 h-7" />, title: t("ecosystem.globalHospitality"), desc: t("ecosystem.globalHospitalityDesc") },
    { icon: <Home className="w-7 h-7" />, title: t("ecosystem.rentalPortfolios"), desc: t("ecosystem.rentalPortfoliosDesc") },
    { icon: <Sparkles className="w-7 h-7" />, title: t("ecosystem.wellnessSpas"), desc: t("ecosystem.wellnessSpasDesc") },
    { icon: <ShieldCheck className="w-7 h-7" />, title: t("ecosystem.healthcare"), desc: t("ecosystem.healthcareDesc") },
    { icon: <Building2 className="w-7 h-7" />, title: t("ecosystem.residentialLiving"), desc: t("ecosystem.residentialLivingDesc") },
    { icon: <Layers className="w-7 h-7" />, title: t("ecosystem.institutionalSectors"), desc: t("ecosystem.institutionalSectorsDesc") },
  ];

  const whyUsCards = [
    { icon: <Truck className="w-5 h-5" />, title: t("whyUs.atScaleTitle"), desc: t("whyUs.atScaleDesc") },
    { icon: <Layers className="w-5 h-5" />, title: t("whyUs.unifiedTitle"), desc: t("whyUs.unifiedDesc") },
    { icon: <Tag className="w-5 h-5" />, title: t("whyUs.smartPricingTitle"), desc: t("whyUs.smartPricingDesc") },
    { icon: <ShieldCheck className="w-5 h-5" />, title: t("whyUs.continuityTitle"), desc: t("whyUs.continuityDesc") },
  ];

  const nicheCategories = [
    { id: 'clinics', name: t("niches.clinics"), icon: <Stethoscope className="w-12 h-12" /> },
    { id: 'gyms', name: t("niches.gyms"), icon: <Dumbbell className="w-12 h-12" /> },
    { id: 'hospitals', name: t("niches.hospitals"), icon: <Building2 className="w-12 h-12" /> },
    { id: 'hostels', name: t("niches.hostels"), icon: <BedDouble className="w-12 h-12" /> },
    { id: 'hotels', name: t("niches.hotels"), icon: <Hotel className="w-12 h-12" /> },
    { id: 'rentals', name: t("niches.shortTermRentals"), icon: <KeyRound className="w-12 h-12" /> },
    { id: 'residences', name: t("niches.residences"), icon: <Home className="w-12 h-12" /> },
    { id: 'spas', name: t("niches.spas"), icon: <Droplets className="w-12 h-12" /> },
  ];

  return (
    <div className="bg-[#004AAD] text-white">
      {/* Hero — 4 Image Grid & Marquee - Optimized for 100vh with Header Clearance */}
      <header className="relative h-screen min-h-[700px] w-full flex flex-col overflow-hidden bg-[#004AAD] pt-24 md:pt-32 pb-40 lg:pb-48">
        <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 xl:px-32 flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12 2xl:gap-24 flex-1">
          
          {/* Left Text Content */}
          <div className="w-full lg:w-1/2 relative space-y-6 md:space-y-8 z-20">
            <div className="space-y-4">
              <h1 className="font-sans text-[1.8rem] md:text-[2.5rem] xl:text-[2.8rem] leading-[1.15] tracking-tight text-white text-left font-normal max-w-[1000px]">
                {t("hero.heading")} <span className="italic text-white underline decoration-[#06DB9A]/30 underline-offset-8">{t("hero.headingHighlight")}</span>
              </h1>
              
              <p className="text-[16px] md:text-[18px] text-white/90 max-w-lg leading-relaxed text-left font-medium tracking-wide">
                {t("hero.subheading")}
              </p>
            </div>
            
            <div className="flex justify-start items-center gap-4 pt-2 md:pt-4">
              <ExploreButton />
              <ContactButton />
            </div>
          </div>
          
          {/* Right Image Grid (Liquid Glass Border) - Sized to fit comfortably in 100vh */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end z-20 relative">
            <div className="relative w-full max-w-[450px] xl:max-w-[550px] aspect-square bg-white/5 border border-white/20 backdrop-blur-md rounded-[32px] p-4 md:p-5 shadow-[0_8px_32px_rgba(0,0,0,0.15)] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-[32px]" />
              
              <div className="grid grid-cols-2 grid-rows-2 gap-3 md:gap-4 w-full h-full relative z-10">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCp-IM1rTzPRhLmvTVLJUGi-bffu6w-I0eQPQyPPM6sRHXM4QNR_JJvCdRKac7RA-jbN4b9rtJAupjy63b4VdDgT1V6hOUyljDdGYbyCQksSKf-njPJrB_vcYJSYFor-SPg-7bHky-cy1Xeh6mEIaeJS0nvZJvsRoFBSo1XdeFrwquEI4o2_W2OtpIC23NOYI00urX1pXUfHZnBEqznCXGMI-l4XajNZk3hXVRE8LdjrybM6T2G-wWwmGJkb0hfuDQRYbOQ_ime6JHA" alt="Premium Hospitality" className="w-full h-full object-cover rounded-[16px] shadow-inner" />
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuzwAx0clT8UiLYJEzEQZOq5ERyonPSTP2Xm-0Ws7mW2XhPBsP_tKarF7A5fHReVeXf5FmBpJMlNRiKAn1neGYD20EwiS1O61aS4dFIfmA5rqjVJiY8ieO5nScXonfcC94ehMuWFd9S6Ofk_0Ek1eLo6XiyPd9DKaR3iPm-fFnh7JeaCkkTwd8Rf8qGaYDw2MPapor6zkBSjqs2h6Rl49DlO5OthE4UOSddWM99t6Nr-VubEgjF8FBeC1_aW2If_oePoNVvqbC4Uv1" alt="Luxury Textiles" className="w-full h-full object-cover rounded-[16px] shadow-inner" />
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAS-Gl_jYi3WClkveHD4Ga_eVw5igmjXavTWBU5IexKU0Sy_n8ed-Ixf1ZskD98EBRp2f3FhEdO10nXmU86yIq_v4WO8bSyfYX9yRKIFRhHooAnvvgBVXOjClm1dQu_zoxVZPt_dZIZbShpINEFNzqpGd7IsWa1kQOBL0TUw4u0qfpiACv9zxE8MPZljMWzCcdZPtA_6m4mbYAEtKzvr3q9K15DMxCMsS9moj8NVKM777gb7_XCdwbcONuPywUOJl-sNrPH9IzTTEMx" alt="Essential Comfort" className="w-full h-full object-cover rounded-[16px] shadow-inner" />
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5zRhajUoAyfquJKwSeo4WmUOfmVnDC2gXxofrSbGa4pkAs2PTu1juD2KwXBDgCYoqeq5E3UmI7Bimz5Xf6kZrHwQJ00c-_VgofjERnWskawymhKPDfrPNbB5NdiZYnLMzGFBE8H4lpaLuVzqU5AhMWW7bC5Sa7h_4D6Y8-GXQCKcorunR_yvt7bODgJqLOmIvDYjrquhqzd6TUtUAQUXjE6n56XVZF0K8_X02hMOhr31bCnGsnbrZv7gdpPDxE8nxb-S1C841s50v" alt="Premium Bathrobes" className="w-full h-full object-cover rounded-[16px] shadow-inner" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Marquee Area - Carefully nested for 100vh layout */}
        <div className="absolute bottom-0 left-0 right-0 h-32 md:h-40 bg-gradient-to-t from-[#004AAD] via-[#004AAD]/80 to-transparent z-30 flex items-end pb-8 overflow-hidden pointer-events-none">
          <div className="w-full overflow-hidden flex relative">
            {/* Glassy Fading Overlays - Subtle, natural transition */}
            <div className="absolute left-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-r from-[#004AAD] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-l from-[#004AAD] to-transparent z-10" />
            
            <div className="flex w-max animate-marquee space-x-12 px-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex space-x-12 items-center">
                  {((t("hero.marquee", { returnObjects: true }) as string[]) || []).map((item, index) => (
                    <div key={index} className="flex items-center space-x-12">
                      <span className="text-white/80 font-serif-display text-2xl md:text-3xl lg:text-4xl whitespace-nowrap">
                        {item}
                      </span>
                      <span className="text-[#06DB9A] opacity-50 text-xl font-sans">✦</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Value Propositions */}
      <section className="py-20 bg-[#004AAD]">
        <div className="site-container">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 items-stretch">
            {/* Item 1 */}
            <div className="flex flex-col items-center text-center space-y-4 bg-white rounded-xl p-6 h-full">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <MapPin className="w-7 h-7 text-[#004AAD]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-lg text-[#004AAD] font-serif-display leading-tight">
                  {t("valueProps.stockHeldIn")}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-[#004AAD]/70 uppercase tracking-widest mt-1">
                  {t("valueProps.portugal")}
                </ScrollTextEffect>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex flex-col items-center text-center space-y-4 bg-white rounded-xl p-6 h-full">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <Truck className="w-7 h-7 text-[#004AAD]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-lg text-[#004AAD] font-serif-display leading-tight">
                  {t("valueProps.deliveryIn")}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-[#004AAD]/70 uppercase tracking-widest mt-1">
                  {t("valueProps.deliveryTime")}
                </ScrollTextEffect>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex flex-col items-center text-center space-y-4 bg-white rounded-xl p-6 h-full">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <Layers className="w-7 h-7 text-[#004AAD]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-lg text-[#004AAD] font-serif-display leading-tight">
                  {t("valueProps.economicMid")}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-[#004AAD]/70 uppercase tracking-widest mt-1">
                  {t("valueProps.highRange")}
                </ScrollTextEffect>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex flex-col items-center text-center space-y-4 bg-white rounded-xl p-6 h-full">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <Tag className="w-7 h-7 text-[#004AAD]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-lg text-[#004AAD] font-serif-display leading-tight">
                  {t("valueProps.wholesale")}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-[#004AAD]/70 uppercase tracking-widest mt-1">
                  {t("valueProps.prices")}
                </ScrollTextEffect>
              </div>
            </div>

            {/* Item 5 */}
            <div className="flex flex-col items-center text-center space-y-4 bg-white rounded-xl p-6 h-full col-span-2 lg:col-span-1">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <CreditCard className="w-7 h-7 text-[#004AAD]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-[15px] text-[#004AAD] font-serif-display leading-tight">
                  {t("valueProps.mbWay")}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-[#004AAD]/70 uppercase tracking-widest mt-1">
                  {t("valueProps.bankTransfer")}
                </ScrollTextEffect>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="h-screen flex items-center bg-[#004AAD]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
            <div className="max-w-2xl">
              <ScrollTextEffect per="char" preset="fade" as="span" className="text-white font-bold tracking-widest uppercase text-xs mb-3 block">
                {t("ecosystem.label")}
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-6xl leading-tight text-white">
                {t("ecosystem.heading")}
              </ScrollTextEffect>
            </div>
            <div className="text-white/80 max-w-sm text-sm">
              <ScrollTextEffect per="word" preset="slide" delay={0.3}>
                {t("ecosystem.description")}
              </ScrollTextEffect>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ecosystemCards.map((card) => (
              <div key={card.title} className="bg-white/10 p-6 rounded-xl space-y-3 hover:bg-white/20 transition-colors duration-500">
                <div className="text-white">{card.icon}</div>
                <ScrollTextEffect per="char" preset="fade" as="h3" className="text-lg font-bold text-white">
                  {card.title}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="text-white/80 leading-relaxed text-sm">
                  {card.desc}
                </ScrollTextEffect>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT RANGES START */}
      {/* Product Ranges - Liquid Glass Aesthetic */}
      <section className="min-h-screen flex items-center bg-[#004AAD] py-24 relative overflow-hidden">
        {/* Soft atmospheric lighting for glass refraction */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#06DB9A]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="site-container relative z-10 w-full">
          <div className="text-center mb-16 flex flex-col items-center">            <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-5xl text-white mb-4">
            {t("productRanges.heading")}
          </ScrollTextEffect>
            <ScrollTextEffect per="word" preset="fade" delay={0.2} as="p" className="text-white/70 text-base max-w-xl mx-auto font-light leading-relaxed">
              {t("productRanges.description")}
            </ScrollTextEffect>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">

            {/* Range 1 - Economy */}
            <div className="group relative bg-white/[0.08] backdrop-blur-[40px] border border-white/10 rounded-[20px] p-8 transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.12] hover:border-white/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_8px_32px_rgba(0,0,0,0.1)] flex flex-col h-full z-10 overflow-hidden">
              {/* Economy: 'Utility Weave' - Rigid, Structured Efficiency */}
              <div className="absolute -top-10 -right-10 w-56 h-56 opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M0 20H100M0 40H100M0 60H100M0 80H100" stroke="white" strokeWidth="0.5" />
                  <path d="M20 0V100M40 0V100M60 0V100M80 0V100" stroke="white" strokeWidth="0.5" />
                  <rect x="20" y="20" width="20" height="20" stroke="white" strokeWidth="1" opacity="0.3" />
                  <rect x="60" y="60" width="20" height="20" stroke="white" strokeWidth="1" opacity="0.3" />
                </svg>
              </div>

              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/90 text-[10px] font-bold uppercase tracking-widest border border-white/5 mb-6">
                  {t("productRanges.essential")}
                </span>
                <h3 className="text-2xl font-serif-display text-white mb-3 transition-colors">
                  {t("productRanges.economyRange")}
                </h3>
                <p className="text-white/60 text-sm font-light leading-relaxed line-clamp-3">
                  {t("productRanges.economyDesc")}
                </p>
              </div>
              <div className="mt-auto pt-8">
                <Link to="/contact">
                  <FancyBrandButton>{t("productRanges.requestQuote")}</FancyBrandButton>
                </Link>
              </div>
            </div>

            {/* Range 2 - Intermediate (Featured) */}
            <div className="group relative bg-white/[0.14] backdrop-blur-[40px] border border-white/20 rounded-[20px] p-8 lg:p-10 transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.18] hover:border-white/30 hover:shadow-[0_30px_60px_rgba(0,0,0,0.25)] shadow-[inset_0_1px_2px_rgba(255,255,255,0.4),inset_0_0_20px_rgba(255,255,255,0.05),0_10px_40px_rgba(0,0,0,0.15)] flex flex-col h-full lg:scale-105 z-20 overflow-hidden">
              <div className="absolute -inset-[1px] bg-gradient-to-br from-[#06DB9A]/40 via-transparent to-transparent rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Intermediate: 'Balanced Focus' - Versatile Concentricity */}
              <div className="absolute -top-12 -right-12 w-64 h-64 opacity-10 group-hover:opacity-25 transition-opacity duration-700 pointer-events-none rotate-12">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <circle cx="50" cy="50" r="45" stroke="#06DB9A" strokeWidth="0.5" />
                  <circle cx="50" cy="50" r="35" stroke="#06DB9A" strokeWidth="1" />
                  <circle cx="50" cy="50" r="25" stroke="#06DB9A" strokeWidth="0.5" strokeDasharray="5 5" />
                  <circle cx="50" cy="50" r="15" fill="#06DB9A" fillOpacity="0.3" className="animate-pulse" />
                </svg>
              </div>

              <div className="mb-6 relative z-10">
                <span className="inline-block px-3 py-1 rounded-full bg-[#06DB9A]/20 text-[#06DB9A] text-[10px] font-bold uppercase tracking-widest border border-[#06DB9A]/30 mb-6 shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)]">
                  {t("productRanges.mostPopular")}
                </span>
                <h3 className="text-[26px] font-serif-display text-white mb-3">
                  {t("productRanges.intermediateRange")}
                </h3>
                <p className="text-white/80 text-[15px] font-light leading-relaxed">
                  {t("productRanges.intermediateDesc")}
                </p>
              </div>
              <div className="mt-auto pt-8 relative z-10">
                <Link to="/contact">
                  <FancyBrandButton>{t("productRanges.requestQuote")}</FancyBrandButton>
                </Link>
              </div>
            </div>

            {/* Range 3 - Premium */}
            <div className="group relative bg-white/[0.08] backdrop-blur-[40px] border border-white/10 rounded-[20px] p-8 transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.12] hover:border-white/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_8px_32px_rgba(0,0,0,0.1)] flex flex-col h-full z-10 overflow-hidden">
              {/* Premium: 'Liquid Silk' - Flowing, Luxe Drapery */}
              <div className="absolute -top-10 -right-10 w-64 h-64 opacity-15 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M0 30Q25 10 50 30T100 30" stroke="white" strokeWidth="0.5" />
                  <path d="M0 50Q25 30 50 50T100 50" stroke="white" strokeWidth="0.5" />
                  <path d="M0 70Q25 50 50 70T100 70" stroke="white" strokeWidth="0.5" />
                  <path d="M10 40Q35 20 60 40T110 40" stroke="white" strokeWidth="0.2" opacity="0.5" />
                </svg>
              </div>

              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/90 text-[10px] font-bold uppercase tracking-widest border border-white/5 mb-6">
                  {t("productRanges.luxury")}
                </span>
                <h3 className="text-2xl font-serif-display text-white mb-3 transition-colors">
                  {t("productRanges.premiumRange")}
                </h3>
                <p className="text-white/60 text-sm font-light leading-relaxed line-clamp-3">
                  {t("productRanges.premiumDesc")}
                </p>
              </div>
              <div className="mt-auto pt-8">
                <Link to="/contact">
                  <FancyBrandButton>{t("productRanges.requestQuote")}</FancyBrandButton>
                </Link>
              </div>
            </div>

          </div>

          <div className="text-center mt-16 max-w-2xl mx-auto">
            <p className="text-white/40 italic text-[13px] font-light tracking-wide">
              {t("productRanges.disclaimer")}
            </p>
          </div>
        </div>
      </section>
      {/* PRODUCT RANGES END */}

      {/* Bento Grid - Premium Essentials */}
      <BentoGrid />

      {/* Why Us */}
      <section className="h-screen flex items-center bg-[#004AAD]">
        <div className="site-container flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2 flex flex-col justify-center">
            <h2 className="font-serif-display text-5xl md:text-5xl text-white leading-[1.1] mb-8">
              {t("whyUs.heading")}
            </h2>
            <div className="bg-white/10 p-8 rounded-xl shrink-0">
              <blockquote className="font-noto text-xl italic text-white leading-relaxed">
                {t("whyUs.testimonial")}
              </blockquote>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#06DB9A]"></div>
                <div>
                  <p className="font-bold text-white text-sm">
                    {t("whyUs.testimonialAuthor")}
                  </p>
                  <p className="text-xs text-white/80 uppercase tracking-widest">
                    {t("whyUs.testimonialRole")}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4 md:gap-8 content-center">
            {whyUsCards.map((item) => (
              <div key={item.title} className="space-y-3 bg-white/5 p-4 md:p-8 rounded-xl border border-white/5 hover:bg-white/10 transition-all h-full flex flex-col items-center text-center">
                <div className="bg-white/10 w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg border border-white/5">
                  {/* Scale icon down for mobile */}
                  <div className="scale-75 md:scale-100 flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>
                <div className="space-y-1 md:space-y-2">
                  <h4 className="text-[13px] md:text-lg font-bold text-white tracking-tight leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[10px] md:text-sm text-white/60 leading-relaxed font-light line-clamp-4">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Niche Categories — Vertical Specialization */}
      <section className="h-screen flex items-center bg-[#004AAD] text-white relative overflow-hidden py-12">
        {/* Subtle background texture */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="site-container relative z-10 w-full">
          <div className="text-center mb-10">
            <h2 className="font-serif-display text-3xl md:text-4xl text-white mb-2 tracking-tight flex flex-wrap justify-center gap-x-[0.3em]">
              <ScrollTextEffect per="word" preset="blur" as="span">
                {t("niches.heading1")}
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" as="span" className="text-[#06DB9A]" delay={0.3}>
                {t("niches.heading2")}
              </ScrollTextEffect>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {nicheCategories.map((niche) => (
              <div
                key={niche.id}
                className="bg-white/10 border border-white/10 rounded-xl p-6 flex flex-col items-center text-center space-y-3"
              >
                <div className="text-white">
                  {niche.icon}
                </div>
                <h3 className="font-bold text-lg text-white">
                  {niche.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — Seamless Procurement (Animated Layout) */}
      <section className="relative mx-auto py-24 bg-[#004AAD] overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#06DB9A]/5 rounded-full blur-[100px] opacity-30 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#06DB9A]/5 rounded-full blur-[100px] opacity-30 pointer-events-none" />

        <div className="site-container relative z-10">
          <div className="h-full">
            <div className="relative z-20 h-full overflow-hidden rounded-[2.5rem] md:rounded-[3rem] border border-white/50 bg-gradient-to-br from-white/20 via-white/5 to-transparent backdrop-blur-[40px] shadow-[inset_0_2px_8px_rgba(255,255,255,0.4),inset_0_0_20px_rgba(255,255,255,0.1)] transition-all duration-700">

              {/* Star Dots Faux Particle Effect */}
              <div
                className="absolute inset-0 z-0 opacity-100 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.15) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#004AAD]/80 via-transparent to-transparent z-0 pointer-events-none" />

              {/* ── MOBILE LAYOUT ── */}
              <div className="flex flex-col md:hidden p-8 gap-8 relative z-10">
                <div className="text-center">
                  <h3 className="text-3xl font-serif-display text-white mb-3 leading-tight">
                    {t("procurement.heading")} <br /><span className="text-[#06DB9A]">{t("procurement.headingHighlight")}</span>
                  </h3>
                  <p className="text-sm text-white/80 font-light leading-relaxed">
                    {t("procurement.description")}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-full border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent px-3 py-2 text-[10px] font-bold tracking-widest text-white text-center uppercase backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)]">
                    {t("procurement.priorityShipping")}
                  </div>
                  <div className="rounded-full border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent px-3 py-2 text-[10px] font-bold tracking-widest text-[#06DB9A] text-center uppercase backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)]">
                    {t("procurement.net3060")}
                  </div>
                  <div className="rounded-full border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent px-3 py-2 text-[10px] font-bold tracking-widest text-white text-center uppercase backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)]">
                    {t("procurement.globalLogistics")}
                  </div>
                  <div className="rounded-full border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent px-3 py-2 text-[10px] font-bold tracking-widest text-[#06DB9A] text-center uppercase backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)]">
                    {t("procurement.b2bPortals")}
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-2">
                  <Link to="/contact">
                    <button className="w-full bg-[#06DB9A] text-[#004AAD] hover:opacity-90 rounded-full h-12 font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 relative z-20">
                      {t("procurement.contactConcierge")}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                  <a href="https://wa.me/351926679237?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20as%20vossas%20solu%C3%A7%C3%B5es%20de%20t%C3%AAxteis%20para%20hotelaria." className="inline-flex items-center justify-center gap-2 border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent text-white rounded-full h-12 transition-all font-bold uppercase tracking-widest text-xs backdrop-blur-md shadow-[inset_0_1px_4px_rgba(255,255,255,0.3)] relative z-20">
                    <WhatsAppIcon className="w-6 h-6 text-[#06DB9A]" />
                    {t("procurement.whatsappWholesale")}
                  </a>
                </div>
              </div>

              {/* ── DESKTOP LAYOUT ── */}
              <div className="hidden md:flex justify-between items-center w-full p-12 gap-10 relative z-10">

                {/* Content Area */}
                <div className="flex flex-col justify-center w-1/2">
                  <div className="flex flex-col mb-8">
                    <h3 className="text-4xl lg:text-5xl font-serif-display text-white mb-4 leading-tight translate-x-1 transition-transform duration-500">
                      {t("procurement.heading")} <span className="text-[#06DB9A]">{t("procurement.headingHighlight")}</span>
                    </h3>
                    <p className="text-base text-white/70 font-light leading-relaxed max-w-sm">
                      {t("procurement.descriptionDesktop")}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 items-center">
                    <Link to="/contact">
                      <button className="bg-[#06DB9A] text-[#004AAD] hover:bg-white hover:scale-105 rounded-full px-6 h-12 font-bold uppercase tracking-widest text-xs transition-all shadow-[0_0_20px_rgba(6, 219, 154, 0.3)] flex items-center gap-2 group/btn relative z-20">
                        {t("procurement.partnerWithUs")}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </Link>
                    <a href="https://wa.me/351926679237?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20as%20vossas%20solu%C3%A7%C3%B5es%20de%20t%C3%AAxteis%20para%20hotelaria." className="inline-flex items-center justify-center border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent text-[#06DB9A] rounded-full w-12 h-12 transition-all hover:scale-110 backdrop-blur-xl shadow-[inset_0_1px_4px_rgba(255,255,255,0.3)] relative z-20">
                      <WhatsAppIcon className="w-6 h-6" />
                    </a>
                  </div>
                </div>

                {/* Animated Graph / Visual Area */}
                <div className="relative h-[350px] w-1/2" ref={scope}>
                  {/* Center Node */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-transparent rounded-[2rem] flex items-center justify-center border border-[#06DB9A]/50 backdrop-blur-[40px] relative z-20 scale-110 transition-all duration-700 shadow-[inset_0_2px_8px_rgba(255,255,255,0.4)]">
                      <Layers className="w-8 h-8 text-[#06DB9A] rotate-12 transition-transform duration-700 drop-shadow-[0_0_10px_rgba(6,219,154,0.4)]" />
                    </div>
                    <div className="absolute inset-0 bg-[#06DB9A]/60 rounded-[2rem] blur-xl animate-pulse transition-all duration-700" />
                  </div>

                  {/* Badges / Satellites */}
                  <div id="badge-1" style={{ opacity: 1 }} className="absolute top-8 right-[10%] rounded-full border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-xl cursor-default shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]">
                    {t("procurement.priorityShipping")}
                  </div>
                  <div id="badge-2" style={{ opacity: 1 }} className="absolute left-[5%] top-20 rounded-full border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-[#06DB9A] backdrop-blur-xl cursor-default shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]">
                    {t("procurement.net3060")}
                  </div>
                  <div id="badge-3" style={{ opacity: 1 }} className="absolute bottom-16 right-[5%] rounded-full border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-xl cursor-default shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]">
                    {t("procurement.globalLogistics")}
                  </div>
                  <div id="badge-4" style={{ opacity: 1 }} className="absolute bottom-6 left-[10%] rounded-full border border-white/30 border-b-white/5 border-r-white/5 bg-gradient-to-br from-white/10 to-transparent px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-[#06DB9A] backdrop-blur-xl cursor-default shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]">
                    {t("procurement.b2bPortals")}
                  </div>

                  {/* Connecting Lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-100 transition-opacity duration-700" viewBox="0 0 500 350" preserveAspectRatio="none">
                    <path d="M250 175 L 400 80" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="3 3" fill="none" className="animate-pulse" />
                    <path d="M250 175 L 100 110" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="3 3" fill="none" className="animate-pulse" />
                    <path d="M250 175 L 420 260" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="3 3" fill="none" className="animate-pulse" />
                    <path d="M250 175 L 120 280" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="3 3" fill="none" className="animate-pulse" />

                    <defs>
                      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="transparent" />
                        <stop offset="50%" stopColor="#06DB9A" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
