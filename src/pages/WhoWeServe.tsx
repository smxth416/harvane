import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import {
  Hotel,
  Sparkles,
  Building2,
  Home,
  ShieldCheck,
  Layers,
  Dumbbell,
  Droplets,
  Stethoscope,
  BedDouble,
  KeyRound,
  ArrowRight,
  CheckCircle2,
  Package,
  Truck,
  Clock,
  Globe,
  Mail,
} from "lucide-react";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const sectors = [
  {
    id: "hotels",
    icon: <Hotel className="w-8 h-8" />,
    title: "Hotels & Resorts",
    subtitle: "Global Hospitality",
    description:
      "From boutique city hotels to international resort chains, we supply the tactile identity that defines your guest's first and lasting impression. Engineered for high-occupancy luxury through hundreds of industrial maintenance cycles.",
    features: [
      "800-thread Egyptian cotton sheets",
      "Industrial-grade towels & bathrobes",
      "Eco-certified toiletry kits",
      "Custom embroidery & branding",
    ],
    color: "#004AAD",
    bg: "bg-white",
  },
  {
    id: "rentals",
    icon: <KeyRound className="w-8 h-8" />,
    title: "Short-Term Rentals",
    subtitle: "Airbnb & Vacation Stays",
    description:
      "High-rotation textiles optimized for rapid turnovers. Maximize guest satisfaction and review scores while minimizing long-term replacement costs — the smart choice for Airbnb super-hosts and rental portfolio managers.",
    features: [
      "Quick-dry, fast-turnaround linens",
      "Consistent quality across properties",
      "Wholesale pricing for portfolios",
      "24–48h delivery from Portugal",
    ],
    color: "#004AAD",
    bg: "bg-[#F5F5F5]",
  },
  {
    id: "spas",
    icon: <Droplets className="w-8 h-8" />,
    title: "Wellness & Spas",
    subtitle: "Premium Relaxation",
    description:
      "Plush, high-absorbency fibers designed for intensive use. Balance superior tactile comfort with strict hygiene performance standards required by premium wellness facilities and day spas.",
    features: [
      "Ultra-plush robes & towels",
      "Aromatherapy toiletry lines",
      "Anti-microbial treatment options",
      "Spa-grade cotton blends",
    ],
    color: "#004AAD",
    bg: "bg-white",
  },
  {
    id: "healthcare",
    icon: <Stethoscope className="w-8 h-8" />,
    title: "Healthcare Facilities",
    subtitle: "Clinical Standards",
    description:
      "High-grade, clinical-standard textiles that prioritize patient safety and operational hygiene without compromising industrial longevity. Rigorously compliant with European healthcare standards.",
    features: [
      "Clinical hygiene certified fabrics",
      "High-temp wash resistance (90°C)",
      "Hospital-grade durability",
      "Bulk supply continuity guarantee",
    ],
    color: "#004AAD",
    bg: "bg-[#F5F5F5]",
  },
  {
    id: "hostels",
    icon: <BedDouble className="w-8 h-8" />,
    title: "Hostels & Budget Stays",
    subtitle: "Economical Excellence",
    description:
      "Smart textile solutions that deliver comfort and durability without breaking the budget. Our Economy Range is purpose-built for high-volume, high-turnover hospitality environments.",
    features: [
      "Cost-effective economy range",
      "High durability, low maintenance",
      "Consistent sizing & quality",
      "Volume discount pricing",
    ],
    color: "#004AAD",
    bg: "bg-white",
  },
  {
    id: "residences",
    icon: <Home className="w-8 h-8" />,
    title: "Residential & Living",
    subtitle: "Serviced Apartments",
    description:
      "Scalable soft-goods solutions for serviced apartments and high-density residential living. Bridge the gap between residential comfort and industrial reliability with our curated collections.",
    features: [
      "Furnished apartment packages",
      "Seasonal replenishment plans",
      "Scalable for large buildings",
      "Premium mid-range comfort",
    ],
    color: "#004AAD",
    bg: "bg-[#F5F5F5]",
  },
  {
    id: "gyms",
    icon: <Dumbbell className="w-8 h-8" />,
    title: "Gyms & Fitness Clubs",
    subtitle: "Performance Textiles",
    description:
      "Heavy-duty towels and robes engineered for the demands of fitness environments. Anti-bacterial treatments, rapid moisture absorption, and durability through intensive machine wash cycles.",
    features: [
      "Rapid-dry microfibre towels",
      "Anti-bacterial fabric treatment",
      "Bulk member towel packages",
      "Branded options available",
    ],
    color: "#004AAD",
    bg: "bg-white",
  },
  {
    id: "clinics",
    icon: <Building2 className="w-8 h-8" />,
    title: "Clinics & Medical",
    subtitle: "Aesthetic & Surgical",
    description:
      "Premium textiles for aesthetic clinics, physiotherapy centers, and private medical practices. Where clinical hygiene meets the warm hospitality expected by discerning private patients.",
    features: [
      "Sterile-grade treatment linens",
      "Patient comfort focused design",
      "Easy maintenance protocols",
      "Consistent colour & quality",
    ],
    color: "#004AAD",
    bg: "bg-[#F5F5F5]",
  },
];

const reasons = [
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Portugal-Based Stock",
    desc: "All inventory held in our Loures warehouse. Dispatch within 24–48 hours across Europe.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Three Quality Tiers",
    desc: "Economy, Intermediate & Premium — one partner for your entire operation.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Operational Continuity",
    desc: "Permanent stock levels and reliable restocking cycles ensure you never run out.",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "European Delivery",
    desc: "Shipping across Portugal, Spain, France, Italy, and beyond. Net 30/60 terms available.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Certified Quality",
    desc: "All products meet European textile standards for performance and sustainability.",
  },
  {
    icon: <Package className="w-6 h-6" />,
    title: "Wholesale Pricing",
    desc: "Volume-based pricing structures tailored for B2B procurement at any scale.",
  },
];

const WhoWeServe = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-[#004AAD] text-white">
      <main>

        {/* ── HERO ── */}
        <section className="min-h-screen lg:h-screen flex flex-col justify-center bg-[#004AAD] relative overflow-hidden">
          {/* Background dots */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "48px 48px" }}
          />
          {/* Atmospheric glows */}
          <div className="absolute top-0 left-1/3 w-[700px] h-[700px] bg-[#06DB9A]/8 rounded-full blur-[200px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-white/4 rounded-full blur-[160px] pointer-events-none" />

          <div className="relative z-10 site-container flex flex-col lg:flex-row items-center gap-12 lg:gap-20 py-28 lg:py-0">

            {/* Left — Main Content */}
            <div className="flex-1 flex flex-col gap-7 text-center lg:text-left items-center lg:items-start">
              {/* Label */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/8 border border-white/15 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#06DB9A] animate-pulse inline-block" />
                <span className="text-[#06DB9A] font-bold tracking-[0.3em] uppercase text-[10px]">Who We Serve</span>
              </div>

              {/* Heading — use moderate sizes, not massive */}
              <div className="space-y-1">
                <p className="text-white/50 text-sm font-light tracking-wide uppercase">Hotel Center · Textile Partner</p>
                <h1 className="font-serif-display text-[2.4rem] md:text-[3.2rem] lg:text-[3.8rem] leading-[1.1] tracking-tight text-white">
                  Every&nbsp;
                  <span className="relative inline-block">
                    <span className="italic text-[#06DB9A]">Hospitality</span>
                    <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#06DB9A]/40 rounded-full" />
                  </span>
                  <br />
                  Vertical. Covered.
                </h1>
              </div>

              <p className="text-white/70 text-[15px] leading-relaxed font-light max-w-lg">
                From boutique sanctuaries and global resort chains to healthcare facilities and gyms — Hotel Center delivers premium textiles for every sector, every scale.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 bg-white text-[#004AAD] px-7 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white/92 transition-all shadow-xl hover:scale-105"
                >
                  Get a Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/collections"
                  className="flex items-center justify-center gap-2 bg-white/8 backdrop-blur-md border border-white/18 text-white px-7 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white/14 transition-all"
                >
                  View Products
                </Link>
              </div>
            </div>

            {/* Right — Metric Cards */}
            <div className="flex-shrink-0 w-full lg:w-auto grid grid-cols-2 gap-4 max-w-sm lg:max-w-none">
              {[
                { value: "8+", label: "Industry Verticals", sub: "Served worldwide" },
                { value: "500+", label: "Active Partners", sub: "Across Europe" },
                { value: "24h", label: "Avg. Dispatch", sub: "Portugal stock" },
                { value: "3", label: "Quality Tiers", sub: "Eco · Mid · Premium" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/6 backdrop-blur-md border border-white/12 rounded-[2rem] p-6 flex flex-col items-center justify-center text-center gap-1 hover:bg-white/10 transition-all min-h-[140px]"
                >
                  <span className="font-serif-display text-4xl text-white leading-none">{stat.value}</span>
                  <span className="text-white font-bold text-[10px] uppercase tracking-[0.2em] mt-2">{stat.label}</span>
                  <span className="text-white/40 text-[9px] font-light mt-1 uppercase tracking-wider">{stat.sub}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
            <span className="text-white text-[10px] uppercase tracking-widest">Scroll</span>
            <div className="w-px h-8 bg-white/50 animate-pulse" />
          </div>
        </section>


        {/* ── SECTORS ── */}
        {sectors.map((sector, index) => (
          <section
            key={sector.id}
            id={sector.id}
            className={`${sector.bg} py-20 md:py-28 relative overflow-hidden`}
          >
            {/* Subtle blob */}
            <div
              className="absolute pointer-events-none"
              style={{
                width: 500,
                height: 500,
                background: "radial-gradient(circle, rgba(0,74,173,0.04) 0%, transparent 70%)",
                top: index % 2 === 0 ? "-100px" : "auto",
                bottom: index % 2 !== 0 ? "-100px" : "auto",
                right: index % 2 === 0 ? "-100px" : "auto",
                left: index % 2 !== 0 ? "-100px" : "auto",
              }}
            />

            <div className="site-container relative z-10">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${index % 2 !== 0 ? "lg:flex lg:flex-row-reverse" : ""}`}>

                {/* Text Side */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#004AAD]/10 flex items-center justify-center text-[#004AAD]">
                      {sector.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-[#06DB9A]">{sector.subtitle}</span>
                      <h2 className="font-serif-display text-2xl md:text-3xl text-[#004AAD] leading-tight">{sector.title}</h2>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed text-[15px] md:text-base max-w-lg">
                    {sector.description}
                  </p>

                  <ul className="space-y-3">
                    {sector.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-[#06DB9A] shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#004AAD] text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#003a8c] transition-all hover:scale-105 shadow-lg mt-2"
                  >
                    Request Quotation <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Visual Card Side */}
                <div className={`relative ${index % 2 !== 0 ? "lg:mr-12" : "lg:ml-12"} w-full`}>
                  <div className="relative bg-gradient-to-br from-[#004AAD]/5 to-transparent border border-[#004AAD]/10 rounded-[3rem] p-8 flex flex-col items-center justify-center w-full min-h-[340px] overflow-hidden shadow-[0_20px_60px_rgba(0,74,173,0.08)]">
                    {/* Background pattern */}
                    <div
                      className="absolute inset-0 opacity-[0.04] rounded-[32px]"
                      style={{ backgroundImage: "radial-gradient(circle, #004AAD 1px, transparent 1px)", backgroundSize: "24px 24px" }}
                    />
                    {/* Large icon */}
                    <div className="relative z-10 text-[#004AAD]/20 mb-6">
                      <div style={{ transform: "scale(3)", transformOrigin: "center" }}>
                        {sector.icon}
                      </div>
                    </div>
                    {/* Stat chips */}
                    <div className="relative z-10 flex flex-wrap gap-3 justify-center mt-8">
                      <span className="px-4 py-2 bg-white border border-gray-100 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#004AAD] shadow-sm">
                        24–48h Delivery
                      </span>
                      <span className="px-4 py-2 bg-[#06DB9A]/10 border border-[#06DB9A]/20 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#004AAD] shadow-sm">
                        Wholesale Pricing
                      </span>
                      <span className="px-4 py-2 bg-white border border-gray-100 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#004AAD] shadow-sm">
                        EU Certified
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
        ))}

        {/* ── WHY HOTEL CENTER ── */}
        <section className="bg-[#004AAD] h-screen flex items-center relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "36px 36px" }}
          />
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#06DB9A]/10 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-white/4 rounded-full blur-[120px] pointer-events-none" />

          <div className="site-container relative z-10 w-full">
            {/* Header */}
            <div className="text-center mb-10">
              <span className="text-[#06DB9A] font-bold tracking-[0.4em] uppercase text-[10px] mb-3 block">
                Why Choose Us
              </span>
              <h2 className="font-serif-display text-3xl md:text-4xl text-white mb-3">
                One Partner. Every Vertical.
              </h2>
              <p className="text-white/60 text-sm max-w-md mx-auto font-light leading-relaxed">
                Regardless of your sector, Hotel Center delivers a consistent supply chain, unmatched quality, and the speed your operations demand.
              </p>
            </div>

            {/* Cards — compact grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {reasons.map((r) => (
                <div
                  key={r.title}
                  className="bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/8 transition-all duration-300 group flex flex-col items-center justify-center text-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#06DB9A]/12 border border-[#06DB9A]/20 flex items-center justify-center text-[#06DB9A] mb-5 group-hover:bg-[#06DB9A]/20 transition-all shrink-0">
                    {r.icon}
                  </div>
                  <h3 className="font-bold text-xs text-white uppercase tracking-[0.15em] mb-3">{r.title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed font-light max-w-[200px]">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="bg-white py-24 md:py-32 relative overflow-hidden px-6">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#06DB9A]/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#004AAD]/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="site-container relative z-10">
            <div className="text-center max-w-3xl mx-auto bg-[#F5F5F5] border border-gray-100 rounded-[2.5rem] p-10 md:p-16 shadow-lg">
              <span className="text-[#06DB9A] font-bold tracking-widest uppercase text-xs mb-4 block">
                Get Started
              </span>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-3xl md:text-5xl text-[#004AAD] leading-tight mb-4">
                Ready to Elevate Your Property?
              </ScrollTextEffect>
              <p className="text-gray-600 text-base font-light leading-relaxed mb-10 max-w-xl mx-auto">
                Tell us about your property type and volume. We'll craft a tailored textile proposal with competitive wholesale pricing within 24 hours.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/351926679237?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20as%20vossas%20solu%C3%A7%C3%B5es%20de%20t%C3%AAxteis%20para%20hotelaria."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#06DB9A] text-[#004AAD] font-bold text-xs uppercase tracking-widest hover:bg-[#05c589] transition-all hover:scale-105 shadow-xl"
                >
                  <WhatsAppIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  WhatsApp Concierge
                </a>
                <Link
                  to="/contact"
                  className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#004AAD] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#003a8c] transition-all hover:scale-105 shadow-xl"
                >
                  <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Request a Quote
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
