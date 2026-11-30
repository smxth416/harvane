import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Footer from "@/components/Footer";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import {
  Hotel,
  Building2,
  Home,
  ShieldCheck,
  Layers,
  Sparkles,
  Truck,
  ArrowRight,
  CheckCircle2,
  Package,
  Clock,
  Briefcase,
  ChevronRight,
  Trees,
  ShoppingBag,
  Gem,
  Handshake,
} from "lucide-react";

const Index = () => {
  const { t } = useTranslation();

  const badgeItems = [
    { label: t("hero.badges.quality") || "Quality Assured", icon: <ShieldCheck className="w-4 h-4 text-[#C49A55]" /> },
    { label: t("hero.badges.reliable") || "Reliable Supply", icon: <Truck className="w-4 h-4 text-[#C49A55]" /> },
    { label: t("hero.badges.range") || "Wide Product Range", icon: <Layers className="w-4 h-4 text-[#C49A55]" /> },
    { label: t("hero.badges.trusted") || "Trusted by Businesses", icon: <Briefcase className="w-4 h-4 text-[#C49A55]" /> },
  ];

  const sectorPreviews = [
    {
      title: "Hotels & Hospitality",
      desc: "Textile essentials for guest rooms, bathrooms and shared spaces.",
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
      icon: <Hotel className="w-4 h-4 text-[#C49A55]" />
    },
    {
      title: "Airbnbs & Holiday Homes",
      desc: "Practical textiles for individual properties and operators managing multiple units.",
      img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
      icon: <Home className="w-4 h-4 text-[#C49A55]" />
    },
    {
      title: "Holiday Parks & Leisure",
      desc: "Textile options for accommodation, leisure facilities and ongoing or seasonal requirements.",
      img: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=600&q=80",
      icon: <Trees className="w-4 h-4 text-[#C49A55]" />
    },
    {
      title: "Care Homes & Residential",
      desc: "Textile products for day-to-day use in residential settings, subject to required specifications.",
      img: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=600&q=80",
      icon: <Building2 className="w-4 h-4 text-[#C49A55]" />
    },
    {
      title: "Hospitals & Healthcare",
      desc: "Textile sourcing for healthcare organisations, subject to procurement requirements.",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
      icon: <ShieldCheck className="w-4 h-4 text-[#C49A55]" />
    },
    {
      title: "Retailers",
      desc: "Wholesale supply options for businesses sourcing products for resale.",
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80",
      icon: <ShoppingBag className="w-4 h-4 text-[#C49A55]" />
    },
  ];

  const productCategories = [
    {
      name: "Bed Linen & Bedding",
      desc: "Sheets, pillowcases, duvet covers and bedding sets for guest rooms and accommodation.",
      img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Towels & Bath Textiles",
      desc: "Durable towels and bath textiles for hospitality, accommodation and leisure.",
      img: "https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Duvets & Pillows",
      desc: "Bedding essentials to help businesses equip bedrooms and guest spaces comfortably.",
      img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Mattress Protectors",
      desc: "Practical protective bedding options for accommodation and residential use.",
      img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Curtains",
      desc: "Curtain options for furnishing and refreshing interior commercial spaces.",
      img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Additional Textiles",
      desc: "Ask us about other home and hospitality textile requirements for your business.",
      img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
    },
  ];

  const benefits = [
    {
      num: "01",
      title: t("whyHarvane.benefit1Title") || "A Range of Options",
      desc: t("whyHarvane.benefit1Desc") || "Discuss products and specifications suited to your business and the people you serve.",
      icon: <Layers className="w-6 h-6 text-[#C49A55]" />
    },
    {
      num: "02",
      title: t("whyHarvane.benefit2Title") || "Wholesale-Focused Service",
      desc: t("whyHarvane.benefit2Desc") || "A professional point of contact for product enquiries, quantities and purchasing requirements.",
      icon: <Briefcase className="w-6 h-6 text-[#C49A55]" />
    },
    {
      num: "03",
      title: t("whyHarvane.benefit3Title") || "Practical Value",
      desc: t("whyHarvane.benefit3Desc") || "Find a suitable balance between product requirements, quality expectations and budget.",
      icon: <ShieldCheck className="w-6 h-6 text-[#C49A55]" />
    },
    {
      num: "04",
      title: t("whyHarvane.benefit4Title") || "Built Around Your Requirements",
      desc: t("whyHarvane.benefit4Desc") || "From replenishment to larger orders, tell us what you need and we will discuss the next steps.",
      icon: <Package className="w-6 h-6 text-[#C49A55]" />
    },
  ];

  return (
    <div className="bg-white text-[#344252] overflow-x-hidden">
      
      {/* ── 1. HERO / MAIN BANNER (FULLY SHOWN UNDER 100VH ON ALL DESKTOP SCREENS) ── */}
      <header className="relative w-full bg-white lg:h-screen lg:max-h-[100dvh] lg:min-h-[560px] flex flex-col justify-center pt-20 sm:pt-24 lg:pt-20 xl:pt-24 pb-6 sm:pb-8 lg:pb-6 overflow-hidden border-b border-[#F7F5F0]">
        {/* Right Bed Photo (Desktop) - Fills exact 100vh hero height with smooth organic left gradient fade into white */}
        <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[45%] xl:w-[48%] 2xl:w-[50%] pointer-events-none select-none overflow-hidden">
          <img
            src="/hero-bed-2x.jpg"
            alt="Harvane Home & Hospitality Textiles"
            className="w-full h-full object-cover object-left-center"
          />
          {/* Smooth left gradient fade into pure white background */}
          <div className="absolute inset-y-0 left-0 w-24 xl:w-36 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none" />
          {/* Subtle bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        </div>

        <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="w-full lg:max-w-[500px] xl:max-w-[560px] text-left">
            {/* Small Heading / Eyebrow */}
            <p className="font-roman text-[11px] sm:text-[12px] lg:text-[12px] xl:text-[13px] font-medium text-[#C49A55] tracking-[0.16em] uppercase mb-2.5 sm:mb-3 lg:mb-3">
              {t("hero.smallHeading") || "WHOLESALE HOME & HOSPITALITY TEXTILES"}
            </p>

            {/* Main Headline */}
            <h1 className="font-roman text-[#123B5D] text-3xl sm:text-4xl md:text-5xl lg:text-[2.65rem] xl:text-[3.25rem] 2xl:text-[3.65rem] font-medium leading-[1.08] tracking-[-0.03em] mb-3 sm:mb-3.5 lg:mb-4">
              {t("hero.heading") || "Textiles that work harder for your business."}
            </h1>

            {/* Description */}
            <p className="font-light text-sm sm:text-base lg:text-[13.5px] xl:text-[15px] 2xl:text-base text-[#344252] leading-[1.55] tracking-[-0.01em] max-w-xl mb-5 sm:mb-6 lg:mb-6 font-normal">
              {t("hero.description") || "High-quality, durable and great value textiles for hotels, Airbnbs, holiday parks, care homes, hospitals, retailers and more."}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-6 sm:mb-7 lg:mb-7">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#C49A55] hover:bg-[#b08744] text-white px-6 sm:px-7 py-3 rounded-full text-xs sm:text-[13px] font-roman font-medium tracking-wider transition-colors shadow-sm"
              >
                <span>{t("hero.primaryBtn") || "Request a Quote"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/collections"
                className="inline-flex items-center justify-center bg-white hover:bg-[#F7F5F0] text-[#123B5D] px-6 sm:px-7 py-3 rounded-full text-xs sm:text-[13px] font-roman font-medium tracking-wider transition-colors border border-[#123B5D]/40 hover:border-[#123B5D] shadow-sm"
              >
                <span>{t("hero.secondaryBtn") || "Explore Our Products"}</span>
              </Link>
            </div>

            {/* 4 Value Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-3 xl:gap-4 pt-1 max-w-[520px]">
              <div className="flex items-center gap-2">
                <Gem className="w-5 h-5 lg:w-[22px] lg:h-[22px] text-[#123B5D] stroke-[1.6] shrink-0" />
                <div className="leading-[1.2]">
                  <span className="block text-[11px] sm:text-xs font-roman font-medium text-[#123B5D] whitespace-nowrap">Quality</span>
                  <span className="block text-[11px] sm:text-xs font-roman font-medium text-[#123B5D] whitespace-nowrap">Assured</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 lg:w-[22px] lg:h-[22px] text-[#123B5D] stroke-[1.6] shrink-0" />
                <div className="leading-[1.2]">
                  <span className="block text-[11px] sm:text-xs font-roman font-medium text-[#123B5D] whitespace-nowrap">Reliable</span>
                  <span className="block text-[11px] sm:text-xs font-roman font-medium text-[#123B5D] whitespace-nowrap">Supply</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 lg:w-[22px] lg:h-[22px] text-[#123B5D] stroke-[1.6] shrink-0" />
                <div className="leading-[1.2]">
                  <span className="block text-[11px] sm:text-xs font-roman font-medium text-[#123B5D] whitespace-nowrap">Wide Range</span>
                  <span className="block text-[11px] sm:text-xs font-roman font-medium text-[#123B5D] whitespace-nowrap">of Products</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Handshake className="w-5 h-5 lg:w-[22px] lg:h-[22px] text-[#123B5D] stroke-[1.6] shrink-0" />
                <div className="leading-[1.2]">
                  <span className="block text-[11px] sm:text-xs font-roman font-medium text-[#123B5D] whitespace-nowrap">Trusted by</span>
                  <span className="block text-[11px] sm:text-xs font-roman font-medium text-[#123B5D] whitespace-nowrap">Businesses</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Bed Image Feature */}
          <div className="mt-8 sm:mt-10 lg:hidden w-full overflow-hidden rounded-xl shadow-lg border border-gray-100">
            <img
              src="/hero-bed-2x.jpg"
              alt="Harvane Home & Hospitality Textiles"
              className="w-full aspect-[16/10] sm:aspect-[2/1] object-cover"
            />
          </div>
        </div>
      </header>

      {/* ── 2. INTRO / WELCOME SECTION (ENHANCED) ── */}
      <section className="py-20 lg:py-28 bg-[#F7F5F0] border-b border-[#F7F5F0] relative overflow-hidden">
        {/* Subtle decorative background ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[350px] bg-white/70 rounded-full blur-3xl pointer-events-none" />

        <div className="site-container relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-5 mb-14 lg:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#C49A55]/30 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C49A55]" />
              <span className="text-[11px] font-roman font-medium text-[#123B5D] uppercase tracking-wider">
                Wholesale Textile Supply
              </span>
            </div>

            <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl md:text-[2.75rem] text-[#123B5D] tracking-tight leading-[1.15]">
              {t("intro.heading") || "Your Partner in Textile Supply"}
            </ScrollTextEffect>

            <p className="text-base sm:text-lg text-[#344252] leading-relaxed max-w-2xl mx-auto font-normal">
              {t("intro.text") || "Every business has different needs. Harvane offers a straightforward approach to sourcing home and hospitality textiles, with a focus on product suitability, dependable communication and value. Whether you supply guests, residents, customers or your own teams, we welcome the opportunity to discuss your requirements."}
            </p>
          </div>

          {/* 3 Value Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* Pillar 1 */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#C49A55]/40 transition-all duration-300 flex flex-col justify-between group h-full">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#F7F5F0] border border-[#C49A55]/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Layers className="w-6 h-6 text-[#C49A55]" />
                </div>
                <h3 className="font-roman font-medium text-lg text-[#123B5D] min-h-[1.75rem] flex items-center leading-snug">
                  Product Suitability
                </h3>
                <p className="text-sm text-[#344252] leading-relaxed font-normal min-h-[4.25rem]">
                  Tailored specifications suited to your bedrooms, bathrooms and commercial spaces, ensuring durability and comfort.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center gap-1.5 text-xs font-roman font-medium text-[#C49A55]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Purpose-Specified Textiles</span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#C49A55]/40 transition-all duration-300 flex flex-col justify-between group h-full">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#F7F5F0] border border-[#C49A55]/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Handshake className="w-6 h-6 text-[#C49A55]" />
                </div>
                <h3 className="font-roman font-medium text-lg text-[#123B5D] min-h-[1.75rem] flex items-center leading-snug">
                  Dependable Communication
                </h3>
                <p className="text-sm text-[#344252] leading-relaxed font-normal min-h-[4.25rem]">
                  A direct wholesale point of contact for clear specifications, straightforward quotes and dependable replenishment.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center gap-1.5 text-xs font-roman font-medium text-[#C49A55]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Dedicated Wholesale Service</span>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#C49A55]/40 transition-all duration-300 flex flex-col justify-between group h-full">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#F7F5F0] border border-[#C49A55]/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-6 h-6 text-[#C49A55]" />
                </div>
                <h3 className="font-roman font-medium text-lg text-[#123B5D] min-h-[1.75rem] flex items-center leading-snug">
                  Practical Value
                </h3>
                <p className="text-sm text-[#344252] leading-relaxed font-normal min-h-[4.25rem]">
                  Finding the right commercial balance between quality expectations, high-turnover durability and purchasing budget.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center gap-1.5 text-xs font-roman font-medium text-[#C49A55]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Commercial Quality & Budget</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. WHO WE SERVE PREVIEW SECTION ── */}
      <section className="py-24 bg-white border-b border-[#F7F5F0]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl md:text-5xl text-[#123B5D]">
              {t("homeSectors.heading") || "Quality Textiles for Every Sector"}
            </ScrollTextEffect>

            <Link
              to="/who-we-serve"
              className="inline-flex items-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all shrink-0 shadow-sm"
            >
              {t("homeSectors.linkBtn") || "View All Sectors"}
              <ArrowRight className="w-3.5 h-3.5 text-[#C49A55]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {sectorPreviews.map((sector, index) => (
              <div
                key={index}
                className="group bg-[#F7F5F0] rounded-xl overflow-hidden border border-gray-100 hover:border-[#C49A55]/40 transition-all duration-300 hover:shadow-lg hover:bg-white flex flex-col h-full"
              >
                <div className="aspect-[16/10] overflow-hidden relative shrink-0">
                  <img
                    src={sector.img}
                    alt={sector.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-white/90 backdrop-blur flex items-center justify-center shadow-sm">
                    {sector.icon}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-roman font-medium text-xl text-[#123B5D] min-h-[3.25rem] flex items-start leading-snug mb-2">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-[#344252] leading-relaxed font-normal min-h-[3.75rem]">
                      {sector.desc}
                    </p>
                  </div>
                  <Link
                    to="/who-we-serve"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#123B5D] group-hover:text-[#C49A55] transition-colors pt-2"
                  >
                    Learn more <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. PRODUCTS PREVIEW SECTION ON HOMEPAGE ── */}
      <section className="py-24 bg-[#F7F5F0] border-b border-[#F7F5F0]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl md:text-5xl text-[#123B5D]">
              {t("homeProducts.heading") || "Textile Essentials for Every Setting"}
            </ScrollTextEffect>

            <Link
              to="/collections"
              className="inline-flex items-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all shrink-0 shadow-sm"
            >
              {t("homeProducts.cardLink") || "View Products"}
              <ArrowRight className="w-3.5 h-3.5 text-[#C49A55]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {productCategories.map((cat, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-[#C49A55]/40 transition-all duration-300 hover:shadow-lg flex flex-col h-full"
              >
                <div className="aspect-[4/3] overflow-hidden relative shrink-0">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#123B5D] shadow-sm">
                      Harvane Range
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-roman font-medium text-xl text-[#123B5D] min-h-[3.25rem] flex items-start leading-snug mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-[#344252] leading-relaxed font-normal min-h-[3.75rem]">
                      {cat.desc}
                    </p>
                  </div>
                  <Link
                    to="/collections"
                    className="inline-flex items-center justify-between w-full pt-4 border-t border-gray-100 text-xs font-bold text-[#123B5D] group-hover:text-[#C49A55] transition-colors"
                  >
                    <span>{t("homeProducts.cardLink") || "View Products"}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. WHY CHOOSE HARVANE SECTION ── */}
      <section className="py-24 bg-[#123B5D] text-white relative overflow-hidden">
        {/* Decorative gold ambient light */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#C49A55]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="site-container relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-16">
            <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl md:text-5xl text-white">
              {t("whyHarvane.heading") || "A Trusted Partner for Your Textile Needs"}
            </ScrollTextEffect>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#C49A55] hover:bg-[#d8b374] text-[#123B5D] px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm hover:scale-105 shrink-0"
            >
              {t("whyHarvane.button") || "Request a Quote"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {benefits.map((b) => (
              <div
                key={b.num}
                className="bg-white/5 border border-white/10 rounded-xl p-7 flex flex-col justify-between hover:bg-white/10 hover:border-[#C49A55]/40 transition-all duration-300 group h-full"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-2xl font-roman font-medium text-[#C49A55] opacity-60">
                      {b.num}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      {b.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-roman font-medium text-white min-h-[3.25rem] flex items-start leading-snug mb-3">
                    {b.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed font-normal min-h-[4.75rem]">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. ABOUT PREVIEW SECTION ON HOMEPAGE ── */}
      <section className="py-24 bg-[#F7F5F0]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Image Collage */}
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-xl overflow-hidden shadow-xl border border-white aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=800&q=80"
                  alt="Quality Textiles Weave"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden sm:block w-48 h-48 rounded-lg overflow-hidden shadow-xl border border-white">
                <img
                  src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=400&q=80"
                  alt="Bedding Detail"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Text */}
            <div className="space-y-6 order-1 lg:order-2">
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl text-[#123B5D] leading-tight">
                {t("homeAbout.heading") || "A Considered Approach to Textile Supply"}
              </ScrollTextEffect>
              <p className="text-base text-[#344252] leading-relaxed">
                {t("homeAbout.text") || "Harvane Ltd is a UK-based wholesale supplier of home and hospitality textiles. We work with businesses across a range of sectors, helping them source products for their customers, guests, residents and teams."}
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm"
                >
                  {t("homeAbout.button") || "Learn More About Us"}
                  <ArrowRight className="w-4 h-4 text-[#C49A55]" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 7. HOMEPAGE CLOSING CALL TO ACTION ── */}
      <section className="py-20 bg-white">
        <div className="site-container">
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-[#123B5D] to-[#0D2A42] text-white p-10 md:p-16 text-center max-w-4xl mx-auto shadow-xl border border-[#C49A55]/30">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#C49A55]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl md:text-5xl text-white">
                {t("homeClosing.heading") || "Let's Talk About Your Textile Requirements"}
              </ScrollTextEffect>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light">
                {t("homeClosing.text") || "Looking for a textile supplier for your business? Tell us about the products and quantities you need, and our team will be happy to discuss your enquiry."}
              </p>

              <div className="pt-4 flex justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#C49A55] hover:bg-[#d8b374] text-[#123B5D] px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm"
                >
                  {t("homeClosing.button") || "Contact Harvane"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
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
