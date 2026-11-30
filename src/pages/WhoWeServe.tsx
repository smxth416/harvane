import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import {
  Hotel,
  Building2,
  Home,
  ShieldCheck,
  Layers,
  Dumbbell,
  Trees,
  ShoppingBag,
  Store,
  ArrowRight,
  CheckCircle2,
  Package,
  Truck,
  Briefcase,
  Users,
} from "lucide-react";

const sectors = [
  {
    id: "hotels",
    icon: <Hotel className="w-8 h-8 text-[#C49A55]" />,
    title: "Hotels & Hospitality",
    subtitle: "Guest Rooms & Shared Spaces",
    description: "Textile essentials for guest rooms, bathrooms and shared spaces.",
    features: [
      "Bed linen, duvet covers and pillowcases",
      "Bath sheets, hand towels and bath mats",
      "Mattress protectors and pillow protectors",
      "Suitable for regular commercial laundering",
    ],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    bg: "bg-white",
  },
  {
    id: "airbnbs",
    icon: <Home className="w-8 h-8 text-[#C49A55]" />,
    title: "Serviced Apartments, Airbnbs & Holiday Homes",
    subtitle: "Single Properties & Multi-Unit Operators",
    description: "Practical textiles for individual properties and operators managing multiple units.",
    features: [
      "Consistent product specifications across units",
      "Durable, practical fabrics designed for easy upkeep",
      "Replenishment packs and standard bedding sets",
      "Cost-effective wholesale pricing",
    ],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    bg: "bg-[#F7F5F0]",
  },
  {
    id: "holiday-parks",
    icon: <Trees className="w-8 h-8 text-[#C49A55]" />,
    title: "Holiday Parks & Leisure",
    subtitle: "Seasonal & Ongoing Supply",
    description: "Textile options for accommodation, leisure facilities and ongoing or seasonal requirements.",
    features: [
      "Bedding for chalets, lodges and caravans",
      "High-rotation towels and leisure textiles",
      "Protective covers and duvets",
      "Pre-season bulk ordering support",
    ],
    image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80",
    bg: "bg-white",
  },
  {
    id: "care-homes",
    icon: <Building2 className="w-8 h-8 text-[#C49A55]" />,
    title: "Care Homes & Residential Care",
    subtitle: "Residential Accommodation",
    description: "Textile products for day-to-day use in residential settings, subject to required product specifications.",
    features: [
      "Comfortable bed linens and bedding essentials",
      "Mattress and pillow protectors",
      "Wash-resistant everyday towels",
      "Dependable repeat supply schedules",
    ],
    image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=800&q=80",
    bg: "bg-[#F7F5F0]",
  },
  {
    id: "healthcare",
    icon: <ShieldCheck className="w-8 h-8 text-[#C49A55]" />,
    title: "Hospitals & Healthcare",
    subtitle: "Healthcare Organisations",
    description: "Textile sourcing for healthcare organisations, subject to applicable product specifications and procurement requirements.",
    features: [
      "Textiles aligned to procurement requirements",
      "Practical, hygienic bedding solutions",
      "Clear communication on lead times and volume",
      "Professional wholesale point of contact",
    ],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
    bg: "bg-white",
  },
  {
    id: "gyms-spas",
    icon: <Dumbbell className="w-8 h-8 text-[#C49A55]" />,
    title: "Gyms & Spas",
    subtitle: "Changing Rooms & Guest Facilities",
    description: "Textile options for changing rooms, treatment spaces and guest facilities, depending on the products required.",
    features: [
      "Towels for fitness floors and changing rooms",
      "Treatment couch towels and covers",
      "Comfortable robes where available",
      "Continuous wholesale restocking",
    ],
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    bg: "bg-[#F7F5F0]",
  },
  {
    id: "retailers",
    icon: <ShoppingBag className="w-8 h-8 text-[#C49A55]" />,
    title: "Retailers",
    subtitle: "Wholesale for Resale",
    description: "Wholesale supply options for businesses sourcing products for resale.",
    features: [
      "Packaged products ready for retail distribution",
      "Competitive wholesale margins",
      "Consistent repeat product lines",
      "Flexible order quantities by arrangement",
    ],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    bg: "bg-white",
  },
  {
    id: "wholesalers",
    icon: <Store className="w-8 h-8 text-[#C49A55]" />,
    title: "Wholesalers & Distributors",
    subtitle: "B2B Trade Partnerships",
    description: "A point of contact for businesses exploring textile products and potential wholesale supply.",
    features: [
      "Pallet and carton supply arrangements",
      "Direct communication on batch specifications",
      "Reliable UK nationwide delivery",
      "Long-term trade relationship focus",
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    bg: "bg-[#F7F5F0]",
  },
  {
    id: "property-managers",
    icon: <Briefcase className="w-8 h-8 text-[#C49A55]" />,
    title: "Property & Facilities Managers",
    subtitle: "Managed Accommodation & Multi-Site",
    description: "Textile requirements for managed accommodation, multi-site properties and shared facilities.",
    features: [
      "Multi-location order coordination",
      "Centralized billing and account communication",
      "Turnkey soft goods packs for new properties",
      "Fast response on replenishments",
    ],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    bg: "bg-white",
  },
];

const reasons = [
  {
    icon: <Truck className="w-6 h-6 text-[#C49A55]" />,
    title: "UK-Focused Supply",
    desc: "Wholesale distribution serving independent operators and larger businesses across the UK.",
  },
  {
    icon: <Layers className="w-6 h-6 text-[#C49A55]" />,
    title: "A Range of Options",
    desc: "Products and specifications suited to your business and the people you serve.",
  },
  {
    icon: <Briefcase className="w-6 h-6 text-[#C49A55]" />,
    title: "Wholesale-Focused Service",
    desc: "A professional point of contact for product enquiries, quantities and purchasing requirements.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#C49A55]" />,
    title: "Practical Value",
    desc: "Find a suitable balance between product requirements, quality expectations and budget.",
  },
  {
    icon: <Package className="w-6 h-6 text-[#C49A55]" />,
    title: "Built Around Requirements",
    desc: "From replenishment to larger orders, tell us what you need and we will discuss next steps.",
  },
  {
    icon: <Users className="w-6 h-6 text-[#C49A55]" />,
    title: "Support for Different Sizes",
    desc: "From single sites to multi-property portfolios, we welcome enquiries from all sectors.",
  },
];

const WhoWeServe = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-[#344252] overflow-x-hidden min-h-screen">
      <main>

        {/* ── HERO BANNER ── */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#123B5D] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C49A55_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#C49A55]/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="site-container relative z-10 text-center max-w-4xl mx-auto space-y-5">


            <h1 className="font-roman font-medium text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              {t("whoWeServePage.mainHeadline") || "Quality Textiles for Every Sector"}
            </h1>

            <div className="pt-4 flex justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#C49A55] hover:bg-[#d8b374] text-[#123B5D] px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md"
              >
                Discuss Your Requirements <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── SECTOR CARDS ── */}
        {sectors.map((sector, index) => (
          <section
            key={sector.id}
            id={sector.id}
            className={`${sector.bg} py-16 md:py-24 relative overflow-hidden border-b border-gray-100`}
          >
            <div className="site-container relative z-10">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${index % 2 !== 0 ? "lg:flex lg:flex-row-reverse" : ""}`}>

                {/* Text Side */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#123B5D]/10 flex items-center justify-center shrink-0">
                      {sector.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-[#C49A55] block">
                        {sector.subtitle}
                      </span>
                      <h2 className="font-roman font-medium text-2xl md:text-3xl text-[#123B5D] leading-tight">
                        {sector.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-base text-[#344252] leading-relaxed">
                    {sector.description}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {sector.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-[#344252]/90">
                        <CheckCircle2 className="w-4 h-4 text-[#C49A55] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm"
                    >
                      Enquire for this Sector <ArrowRight className="w-3.5 h-3.5 text-[#C49A55]" />
                    </Link>
                  </div>
                </div>

                {/* Photo Side */}
                <div className="w-full">
                  <div className="relative rounded-xl overflow-hidden shadow-xl border-4 border-white aspect-[16/11]">
                    <img
                      src={sector.image}
                      alt={sector.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-md bg-[#123B5D]/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white shadow">
                        Harvane Wholesale
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
        ))}

        {/* ── WHY HARVANE LTD ── */}
        <section className="bg-[#123B5D] py-20 md:py-28 text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#C49A55]/10 rounded-full blur-[150px] pointer-events-none" />

          <div className="site-container relative z-10 w-full">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="text-[#C49A55] font-bold tracking-[0.25em] uppercase text-[10px] block">
                Partner with Harvane
              </span>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl md:text-4xl text-white">
                A Dependable Point of Contact
              </ScrollTextEffect>
              <p className="text-white/70 text-sm leading-relaxed font-light">
                Whether you supply guests, residents, customers or your own teams, we welcome the opportunity to discuss your requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {reasons.map((r, i) => (
                <div
                  key={i}
                  className="bg-white/5 border border-white/10 rounded-xl p-7 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between group h-full"
                >
                  <div className="flex flex-col h-full">
                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mb-4">
                      {r.icon}
                    </div>
                    <h3 className="font-roman font-medium text-lg text-white min-h-[2rem] flex items-start leading-snug mb-3">
                      {r.title}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed font-normal min-h-[4rem]">
                      {r.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CLOSING CTA ── */}
        <section className="bg-white py-24 border-t border-[#F7F5F0]">
          <div className="site-container">
            <div className="text-center max-w-3xl mx-auto bg-[#F7F5F0] border border-gray-200 rounded-xl p-10 md:p-16 shadow-lg space-y-6">
              <span className="text-[#C49A55] font-bold tracking-[0.25em] uppercase text-xs block">
                Wholesale Discussions
              </span>

              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl md:text-4xl text-[#123B5D]">
                {t("whoWeServePage.closingHeading") || "Let's Discuss Your Sector's Requirements"}
              </ScrollTextEffect>

              <p className="text-sm md:text-base text-[#344252] leading-relaxed max-w-xl mx-auto font-normal">
                {t("whoWeServePage.closingText") || "Whether you are sourcing for one location or multiple sites, tell us about your requirements and we will be happy to discuss suitable product options."}
              </p>

              <div className="pt-2 flex justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md"
                >
                  {t("whoWeServePage.closingButton") || "Discuss Your Requirements"}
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

export default WhoWeServe;
