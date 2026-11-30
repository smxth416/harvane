import { useState } from "react";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import { ArrowRight, ChevronRight, Sparkles, Package } from "lucide-react";

interface ProductCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  items: string[];
}

const Collections = () => {
  const { t } = useTranslation();

  const categories: ProductCategory[] = [
    {
      id: "bed-linen",
      title: t("productsPage.categories.cat1.title") || "Bed Linen",
      description: t("productsPage.categories.cat1.description") || "Bed linen for guest rooms, accommodation and everyday use, including sheets, pillowcases and duvet covers where available.",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      items: ["Fitted & Flat Sheets", "Pillowcases", "Duvet Covers", "Complete Linen Sets"],
    },
    {
      id: "towels",
      title: t("productsPage.categories.cat2.title") || "Towels & Bath Textiles",
      description: t("productsPage.categories.cat2.description") || "Towels and bath textiles for hospitality, accommodation, leisure and everyday requirements.",
      image: "https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=800&q=80",
      items: ["Bath Towels", "Hand Towels", "Face Cloths", "Bath Mats & Robes"],
    },
    {
      id: "duvets-pillows",
      title: t("productsPage.categories.cat3.title") || "Duvets & Pillows",
      description: t("productsPage.categories.cat3.description") || "Bedding essentials to help businesses equip bedrooms and guest spaces.",
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
      items: ["Hollowfibre & Microfibre Duvets", "Support & Comfort Pillows", "All Tog Ratings", "Hypoallergenic Options"],
    },
    {
      id: "mattress-protectors",
      title: t("productsPage.categories.cat4.title") || "Mattress Protectors",
      description: t("productsPage.categories.cat4.description") || "Practical protective bedding options for accommodation and residential use.",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
      items: ["Waterproof Protectors", "Breathable Quilted Covers", "Fitted Elasticated Skirts", "Pillow Protectors"],
    },
    {
      id: "curtains",
      title: t("productsPage.categories.cat5.title") || "Curtains",
      description: t("productsPage.categories.cat5.description") || "Curtain options for furnishing and refreshing interior spaces.",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      items: ["Ready-Made Curtains", "Blackout Lining Options", "Neutral Textures", "Commercial Fittings"],
    },
    {
      id: "additional-textiles",
      title: t("productsPage.categories.cat6.title") || "Additional Textiles",
      description: t("productsPage.categories.cat6.description") || "Ask us about other home and hospitality textile requirements, including additional products that may suit your business.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      items: ["Throws & Bed Runners", "Blankets", "Kitchen & Dining Linens", "Bespoke Requests"],
    },
  ];

  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = activeCategory === "all" 
    ? categories 
    : categories.filter(c => c.id === activeCategory);

  return (
    <div className="bg-white text-[#344252] overflow-x-hidden min-h-screen">
      <main>
        
        {/* ── HEADER BANNER ── */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#123B5D] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C49A55_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#C49A55]/10 rounded-full blur-[140px] pointer-events-none" />
          
          <div className="site-container relative z-10 text-center max-w-4xl mx-auto space-y-4">

            
            <h1 className="font-roman font-medium text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              {t("productsPage.heading") || "Our Products"}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed font-light">
              {t("productsPage.intro") || "Explore our range of home and hospitality textiles for business use. From everyday essentials to products for guest accommodation and wider commercial settings, Harvane helps businesses discuss suitable options based on their requirements, specifications and quantities."}
            </p>
          </div>
        </section>

        {/* ── PRODUCT CATEGORIES GRID ── */}
        <section className="py-20 md:py-28 bg-[#F7F5F0]">
          <div className="site-container">
            
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-16">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeCategory === "all"
                    ? "bg-[#123B5D] text-white shadow-md"
                    : "bg-white text-[#344252] border border-gray-200 hover:border-[#C49A55]"
                }`}
              >
                All Ranges
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all ${
                    activeCategory === c.id
                      ? "bg-[#123B5D] text-white shadow-md"
                      : "bg-white text-[#344252] border border-gray-200 hover:border-[#C49A55]"
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>

            {/* 6 Category Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((cat) => (
                <div
                  key={cat.id}
                  className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-[#C49A55]/40 transition-all duration-300 hover:shadow-xl flex flex-col"
                >
                  {/* Photo */}
                  <div className="aspect-[16/11] overflow-hidden relative">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-md bg-white/95 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-[#123B5D] shadow-sm">
                        Wholesale
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <h3 className="font-roman font-medium text-2xl text-[#123B5D] min-h-[2rem] flex items-center">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-[#344252] leading-relaxed min-h-[3.75rem]">
                        {cat.description}
                      </p>

                      {/* Items list */}
                      <ul className="pt-3 space-y-1.5 border-t border-gray-100 min-h-[6.5rem]">
                        {cat.items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs text-[#344252]/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C49A55]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Button */}
                    <div className="pt-2">
                      <Link
                        to="/contact"
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white py-3 px-6 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow hover:shadow-md"
                      >
                        {t("productsPage.categoryButton") || "Enquire About This Range"}
                        <ArrowRight className="w-3.5 h-3.5 text-[#C49A55]" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Disclaimer */}
            <div className="mt-12 text-center text-xs text-[#344252]/60 italic">
              * Harvane works on a wholesale order model. Specifications, minimum quantities and delivery schedules are confirmed during quotation.
            </div>

          </div>
        </section>

        {/* ── CLOSING CALL TO ACTION ── */}
        <section className="py-24 bg-white border-t border-[#F7F5F0]">
          <div className="site-container">
            <div className="text-center max-w-3xl mx-auto bg-[#F7F5F0] border border-gray-200 rounded-xl p-10 md:p-16 shadow-lg space-y-6">
              <span className="text-[#C49A55] font-bold tracking-[0.25em] uppercase text-xs block">
                Bespoke & Volume Enquiries
              </span>

              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl md:text-4xl text-[#123B5D]">
                {t("productsPage.closingHeading") || "Looking for Something Specific?"}
              </ScrollTextEffect>

              <p className="text-sm md:text-base text-[#344252] leading-relaxed max-w-xl mx-auto font-normal">
                {t("productsPage.closingText") || "Tell us which products, specifications and quantities you need. We welcome enquiries from businesses of different sizes and will discuss the most appropriate next step."}
              </p>

              <div className="pt-2 flex justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md"
                >
                  {t("productsPage.closingButton") || "Request a Quote"}
                  <ArrowRight className="w-4 h-4 text-[#C49A55]" />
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
