import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import BentoGrid from "@/components/BentoGrid";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import {
  Hotel,
  Sparkles,
  UtensilsCrossed,
  Building2,
  Anchor,
  Home,
  ShieldCheck,
  Leaf,
  Package,
  Palette,
  Mail,
  MessageCircle,
  MapPin,
  Truck,
  Layers,
  Tag,
  CreditCard,
} from "lucide-react";

const Index = () => {
  return (
    <div className="bg-[#004AAD] text-white">
      {/* Hero — full bleed */}
      <header className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover" alt="luxury hotel bed" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWwk9LDDUCgfl-_CLS70zVTpN9sFv6AGA8BlMYPyX0Glom5OxJJAQ_ja5u4iGxFBa8ZelNgNp6YrIWvqQqZR8oXIKCoDQJVtGEIBK0HnDxywgo2zJ0bgC7U8GR9rOsoRcVEEQ_6lAdD38S0Syb1XzmCR2vCuQhv7iwUMfoSmNvQB4t0P2SkwVA3I-F6Nlx97ho2s5p90E4OVZgs9b_s4OHpV-o0LWvKnXN5EMpp64YyawgCEEPQMpJ0QZuYSBz_SxAAw8J9U8FjtAH" />
        </div>
      </header>

      {/* Trust Bar */}
      <section className="py-20 bg-[#004AAD]">
        <div className="site-container">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 items-start">
            {/* Item 1 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <MapPin className="w-7 h-7 text-[#06DB9A]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-lg text-[#06DB9A] font-serif-display leading-tight">
                  Stock held in
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-white/80 uppercase tracking-widest mt-1">
                  Portugal
                </ScrollTextEffect>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <Truck className="w-7 h-7 text-[#06DB9A]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-lg text-[#06DB9A] font-serif-display leading-tight">
                  Delivery in
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-white/80 uppercase tracking-widest mt-1">
                  24–48 hours
                </ScrollTextEffect>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <Layers className="w-7 h-7 text-[#06DB9A]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-lg text-[#06DB9A] font-serif-display leading-tight">
                  Economic, Mid
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-white/80 uppercase tracking-widest mt-1">
                  & High Range
                </ScrollTextEffect>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <Tag className="w-7 h-7 text-[#06DB9A]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-lg text-[#06DB9A] font-serif-display leading-tight">
                  Wholesale
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-white/80 uppercase tracking-widest mt-1">
                  Prices
                </ScrollTextEffect>
              </div>
            </div>

            {/* Item 5 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#06DB9A]/10 flex items-center justify-center shrink-0">
                <CreditCard className="w-7 h-7 text-[#06DB9A]" />
              </div>
              <div>
                <ScrollTextEffect per="word" preset="fade" as="p" className="font-bold text-[15px] text-[#06DB9A] font-serif-display leading-tight">
                  MB Way · Multibanco
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[10px] text-white/80 uppercase tracking-widest mt-1">
                  & Bank Transfer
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
              <ScrollTextEffect per="char" preset="fade" as="span" className="text-[#06DB9A] font-bold tracking-widest uppercase text-xs mb-3 block">
                Ecosystem
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-6xl leading-tight text-[#06DB9A]">
                Tailored solutions for every hospitality tier.
              </ScrollTextEffect>
            </div>
            <div className="text-white/80 max-w-sm text-sm">
              <ScrollTextEffect per="word" preset="slide" delay={0.3}>
                From boutique sanctuaries to global resorts, we provide the tactile identity that defines your guest's first impression.
              </ScrollTextEffect>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: <Hotel className="w-7 h-7" />, title: "Luxury Resorts", desc: "Ultra-soft 800+ thread count Egyptian cotton linens for the most discerning travelers." },
              { icon: <Sparkles className="w-7 h-7" />, title: "Boutique Wellness", desc: "Eco-conscious materials and bamboo blends for sustainable sanctuary spaces." },
              { icon: <UtensilsCrossed className="w-7 h-7" />, title: "Fine Dining", desc: "Heavyweight damask linens and stain-resistant Napery for five-star service." },
              { icon: <Building2 className="w-7 h-7" />, title: "Urban Business", desc: "High-durability, easy-iron textiles designed for high-frequency turnover." },
              { icon: <Anchor className="w-7 h-7" />, title: "Cruise Lines", desc: "Flame-retardant and sea-salt resistant technical textiles for marine hospitality." },
              { icon: <Home className="w-7 h-7" />, title: "Serviced Living", desc: "Homely comfort meets industrial performance for long-stay residences." },
            ].map((card) => (
              <div key={card.title} className="bg-white/10 p-6 rounded-xl space-y-3 hover:bg-white/20 transition-colors duration-500">
                <div className="text-[#06DB9A]">{card.icon}</div>
                <ScrollTextEffect per="char" preset="fade" as="h3" className="text-lg font-bold text-[#06DB9A]">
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

      {/* Product Ranges */}
      <section className="h-screen flex items-center bg-[#004AAD]">
        <div className="site-container space-y-10">
          <div className="text-center">
            <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-5xl text-[#06DB9A] mb-3">
              Our Signature Collections
            </ScrollTextEffect>
            <ScrollTextEffect per="word" preset="fade" delay={0.3} as="p" className="text-white/80 text-base max-w-2xl mx-auto">
              Masterpieces in thread, curated for your specific brand identity.
            </ScrollTextEffect>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* The Bath Series */}
            <div className="bg-white/10 rounded-xl shadow-sm border border-white/5 overflow-hidden group hover:shadow-lg transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="neatly folded high quality white towels" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxgpEiMK6UFDGK1Hu42Rp9fTYb8vVPC8RUKdMt9_GEPfX_9bl9jz_XLwq8EW0r3zJm2sTe9jRPFrDfTAGu6-57JU0dBUeh5QFH1uiNbUU7205yzzY_AUo1JgtTnuBhZRjSDxAhyjpd_FW5A6RtZu5PPiYyN1tBpCmyzbiyNuUeZ0fXDGi0b_hr9tKBacE70oEOXADuXOv3bg3Erp5LkQNsCiVTCNEVkaVSeGwAwERp-PCOeNyJCrtcuAxQPMuFyvdqDyWgxGJlKT5Y" />
                <div className="absolute top-3 left-3 bg-[#06DB9A] text-[#004AAD] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Performance</div>
              </div>
              <div className="p-6">
                <ScrollTextEffect per="char" preset="fade" as="h4" className="font-noto text-xl mb-2 text-[#06DB9A]">
                  The Bath Series
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="text-white/80 text-sm mb-4 leading-relaxed">
                  Plush, high-absorbency zero-twist cotton that stays soft after 200+ industrial washes.
                </ScrollTextEffect>
                <button className="text-[#06DB9A] font-bold uppercase tracking-widest text-xs border-b-2 border-[#06DB9A]/20 hover:border-[#06DB9A] pb-1 transition-all">View Specs</button>
              </div>
            </div>

            {/* Royal Satin 1000 - Featured */}
            <div className="bg-[#06DB9A] rounded-xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300 lg:scale-105">
              <div className="relative h-48 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Royal Satin 1000 luxury bedding" src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80" />
                <div className="absolute top-3 left-3 bg-[#004AAD] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Most Requested</div>
              </div>
              <div className="p-6">
                <ScrollTextEffect per="char" preset="fade" as="h4" className="font-noto text-2xl mb-2 text-[#004AAD]">
                  Royal Satin 1000
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="text-[#004AAD]/80 text-sm mb-4 leading-relaxed">
                  Our flagship bedding. A proprietary sateen weave that balances silk-like touch with extreme durability.
                </ScrollTextEffect>
                <a 
                  href="https://wa.me/1234567890?text=I'm%20interested%20in%20Royal%20Satin%201000" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#004AAD] text-white px-6 py-3 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-[#004AAD] transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Order via WhatsApp
                </a>
              </div>
            </div>

            {/* Table & Lounge */}
            <div className="bg-white/10 rounded-xl shadow-sm border border-white/5 overflow-hidden group hover:shadow-lg transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="elegant dark blue dinner napkins" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFijfoy9r3-vNNpkEQx4UJBI034n-8WMq1kM2KmmIKb2JNPADB70b-plkr8BWdbngkLNzoUvMfyGpnnl56x-Uh-UcfsXGKGpCp_65J3iVH0-9nhpGFMgLJOIBQ5r_W-Y5pu0oOr_L9fo_RcpHMWJg7FJpDyDaqEMrIpqTzyEvrz84ut9Q1ffBWMGMuDdiOsP3Eea4VOEGRQ7dfS3I254hTfp89ocA-WzZbcBOZGISre6C3VxqBP43Wvr3qHYLStBEW27BpoX_yo0ZZ" />
                <div className="absolute top-3 left-3 bg-[#06DB9A] text-[#004AAD] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Bespoke</div>
              </div>
              <div className="p-6">
                <ScrollTextEffect per="char" preset="fade" as="h4" className="font-noto text-xl mb-2 text-[#06DB9A]">
                  Table & Lounge
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="text-white/80 text-sm mb-4 leading-relaxed">
                  Custom-dyed napery and decorative upholstery fabrics designed for brands.
                </ScrollTextEffect>
                <button className="text-[#06DB9A] font-bold uppercase tracking-widest text-xs border-b-2 border-[#06DB9A]/20 hover:border-[#06DB9A] pb-1 transition-all">Consult Design</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid - Premium Essentials */}
      <BentoGrid />

      {/* Why Us */}
      <section className="h-screen flex items-center bg-[#004AAD]">
        <div className="site-container flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2 space-y-8">
            <ScrollTextEffect per="char" preset="fade" as="span" className="text-[#06DB9A] font-bold tracking-widest uppercase text-xs">
              The Excellence Framework
            </ScrollTextEffect>
            <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-5xl text-[#06DB9A] leading-[1.1] text-balance">
              Why the world's leaders trust our loom.
            </ScrollTextEffect>
            <div className="bg-white/10 p-8 rounded-xl">
              <ScrollTextEffect per="word" preset="slide" as="blockquote" className="font-noto text-xl italic text-white leading-relaxed">
                "In our business, the 'touch' is everything. HOTEL CENTER understands the sensory architecture of luxury better than any supplier we've partnered with in 40 years."
              </ScrollTextEffect>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#06DB9A]"></div>
                <div>
                  <ScrollTextEffect per="char" preset="fade" delay={0.5} as="p" className="font-bold text-[#06DB9A] text-sm">
                    Julian Vercetti
                  </ScrollTextEffect>
                  <ScrollTextEffect per="char" preset="blur" delay={0.6} as="p" className="text-xs text-white/80 uppercase tracking-widest">
                    Head of Procurement, Grand Elysée Paris
                  </ScrollTextEffect>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
            {[
              { icon: <ShieldCheck className="w-5 h-5" />, title: "Industrial Longevity", desc: "Engineered for 250+ commercial laundry cycles without loss of integrity.", offset: true },
              { icon: <Leaf className="w-5 h-5" />, title: "Sustainable Chain", desc: "OEKO-TEX® certified supply chain, zero harmful substances.", offset: false },
              { icon: <Package className="w-5 h-5" />, title: "Inventory Safety", desc: "Global warehousing ensuring 48-hour delivery on core items.", offset: true },
              { icon: <Palette className="w-5 h-5" />, title: "Bespoke Identity", desc: "In-house embroidery and custom weave services for your brand.", offset: false },
            ].map((item) => (
              <div key={item.title} className={`space-y-3 ${item.offset ? "pt-8" : ""}`}>
                <div className="bg-[#06DB9A]/10 w-12 h-12 rounded-xl flex items-center justify-center text-[#06DB9A]">
                  {item.icon}
                </div>
                <ScrollTextEffect per="word" preset="fade" as="h4" className="text-base font-bold text-[#06DB9A]">
                  {item.title}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" delay={0.1} as="p" className="text-white/80 leading-relaxed text-sm">
                  {item.desc}
                </ScrollTextEffect>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — full bleed */}
      <section className="h-screen flex items-center bg-[#004AAD]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row justify-between items-center bg-[#06DB9A] rounded-2xl p-12">
            <div className="space-y-5 max-w-xl text-center md:text-left mb-8 md:mb-0">
              <ScrollTextEffect per="char" preset="fade" as="h2" className="font-serif-display text-4xl text-[#004AAD]">
                Seamless Procurement.
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" delay={0.2} as="p" className="text-[#004AAD]/80 text-base">
                Flexible billing, global shipping, and 24/7 dedicated account management for B2B partners.
              </ScrollTextEffect>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {["SWIFT", "NET 30/60", "VISA BUSINESS", "AMEX"].map((tag) => (
                  <span key={tag} className="bg-[#004AAD]/10 text-[#004AAD]/80 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-[#004AAD]/10">{tag}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <Link to="/contact" className="bg-[#004AAD] text-white px-10 py-4 rounded-full font-bold text-center hover:bg-[#00398A] transition-all flex items-center justify-center gap-3">
                <Mail className="w-5 h-5" />
                Contact Concierge
              </Link>
              <Link to="/quote" className="bg-white text-[#004AAD] px-10 py-4 rounded-full font-bold text-center hover:bg-gray-100 transition-all flex items-center justify-center gap-3">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp Wholesale
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Floating FAB */}
      <div className="fixed bottom-10 right-10 z-40">
        <button className="w-16 h-16 bg-[#06DB9A] text-[#004AAD] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
          <MessageCircle className="w-7 h-7" />
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default Index;
