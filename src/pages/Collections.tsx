import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import { ArrowRight, ChevronRight, Bookmark, Sparkles, Award, Shield, Zap } from "lucide-react";

const products = [
  { tag: "Signature", title: "Heritage Cotton Suite", desc: "800 Thread Count Egyptian cotton with sateen finish for ultimate softness.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuzwAx0clT8UiLYJEzEQZOq5ERyonPSTP2Xm-0Ws7mW2XhPBsP_tKarF7A5fHReVeXf5FmBpJMlNRiKAn1neGYD20EwiS1O61aS4dFIfmA5rqjVJiY8ieO5nScXonfcC94ehMuWFd9S6Ofk_0Ek1eLo6XiyPd9DKaR3iPm-fFnh7JeaCkkTwd8Rf8qGaYDw2MPapor6zkBSjqs2h6Rl49DlO5OthE4UOSddWM99t6Nr-VubEgjF8FBeC1_aW2If_oePoNVvqbC4Uv1", range: "Signature" },
  { tag: "Premium", title: "Velvet Texture Plaid", desc: "Durable, stain-resistant velvet weave for boutique suites.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5zRhajUoAyfquJKwSeo4WmUOfmVnDC2gXxofrSbGa4pkAs2PTu1juD2KwXBDgCYoqeq5E3UmI7Bimz5Xf6kZrHwQJ00c-_VgofjERnWskawymhKPDfrPNbB5NdiZYnLMzGFBE8H4lpaLuVzqU5AhMWW7bC5Sa7h_4D6Y8-GXQCKcorunR_yvt7bODgJqLOmIvDYjrquhqzd6TUtUAQUXjE6n56XVZF0K8_X02hMOhr31bCnGsnbrZv7gdpPDxE8nxb-S1C841s50v", range: "Premium" },
  { tag: "Essential", title: "Classic Bistro Linen", desc: "Industrial-grade durability for high-end dining.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS-Gl_jYi3WClkveHD4Ga_eVw5igmjXavTWBU5IexKU0Sy_n8ed-Ixf1ZskD98EBRp2f3FhEdO10nXmU86yIq_v4WO8bSyfYX9yRKIFRhHooAnvvgBVXOjClm1dQu_zoxVZPt_dZIZbShpINEFNzqpGd7IsWa1kQOBL0TUw4u0qfpiACv9zxE8MPZljMWzCcdZPtA_6m4mbYAEtKzvr3q9K15DMxCMsS9moj8NVKM777gb7_XCdwbcONuPywUOJl-sNrPH9IzTTEMx", range: "Essential" },
  { tag: "Signature", title: "Modal Silk Bathrobe", desc: "Sustainable modal-silk blend with cloud-like comfort.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkrrqje73ao6XzOUS13usdNpYt3hBEh6qriyshHXmqtkke2PZwhGZ3YDJJDACnOcBPCPJV-nubP2xiWp1Ioh0ptnupFFErWxNVjNm94bMpt37HV7uLBaNVCXPjetJp_sBnLtiRH3lKCxwO73o7fqS_eqyDw5N6s9SPztzAVqiO7qXKDPE9AnNlTXK_adJUlLb0Fhx8r9_0agFORzCAgLinH9H3WQbzmaESBw2F6R0cgJqN1L9YyoF7NOqKlGdYYHNKt-BPzb5x1kf2", range: "Signature" },
  { tag: "Premium", title: "Artisan Napkin Set", desc: "Hand-finished edges and organic dyes for luxury dining.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp-IM1rTzPRhLmvTVLJUGi-bffu6w-I0eQPQyPPM6sRHXM4QNR_JJvCdRKac7RA-jbN4b9rtJAupjy63b4VdDgT1V6hOUyljDdGYbyCQksSKf-njPJrB_vcYJSYFor-SPg-7bHky-cy1Xeh6mEIaeJS0nvZJvsRoFBSo1XdeFrwquEI4o2_W2OtpIC23NOYI00urX1pXUfHZnBEqznCXGMI-l4XajNZk3hXVRE8LdjrybM6T2G-wWwmGJkb0hfuDQRYbOQ_ime6JHA", range: "Premium" },
  { tag: "Signature", title: "Ethereal Sheer Drapery", desc: "Aero-light fabrics that diffuse morning light.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCj8yGzYOaJ7JoNOUPrgsII7IaHVyQjiS2fbu2LWPWKk81CNP8Y3EgJejYHB7AvE1hql7K466JBCB7pnE7dB6CnktGmt4Rjzxa0bM20-Ic9DOeq07E0VmsvnPE8cFAKmQrI5sxleRDPBLw84dkuDGowcm18cNlNUugR0r2B4LjJQ2xLvtGpgddA8IFxmYSdpOI-IDensUEr7myBp1YQz5kaBL0nk6EmbgUrHtLwEvGormPIO_Z54oCMLJNcWc-Ef-QTZI3-bXJghtS0", range: "Signature" },
];

const filters = ["All Collections", "Essential Range", "Premium Heritage", "Signature Series"];

const Collections = () => {
  const [activeFilter, setActiveFilter] = useState("All Collections");

  const filteredProducts = activeFilter === "All Collections"
    ? products
    : products.filter((p) => {
        if (activeFilter === "Essential Range") return p.range === "Essential";
        if (activeFilter === "Premium Heritage") return p.range === "Premium";
        if (activeFilter === "Signature Series") return p.range === "Signature";
        return true;
      });

  return (
    <div className="bg-[#004AAD] text-white">
      <Navbar />

      <main className="pt-24">
        {/* Minimal & Clean Hero */}
        <section className="min-h-[90vh] flex items-center bg-[#004AAD] py-20">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="order-2 lg:order-1 space-y-6">
                <div className="space-y-4">
                  <ScrollTextEffect 
                    per="char" 
                    preset="fade" 
                    as="span" 
                    className="text-white/60 font-bold tracking-widest uppercase text-xs block"
                  >
                    Collections
                  </ScrollTextEffect>
                  
                  <h1 className="font-serif-display text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-white max-w-2xl">
                    <ScrollTextEffect 
                      per="word" 
                      preset="blur" 
                      as="span"
                    >
                      Textile Excellence
                    </ScrollTextEffect>
                    <br className="hidden md:block" />
                    <ScrollTextEffect 
                      per="word" 
                      preset="blur" 
                      as="span"
                      delay={0.2}
                    >
                      for Modern Hospitality
                    </ScrollTextEffect>
                  </h1>
                  
                  <ScrollTextEffect 
                    per="word" 
                    preset="slide" 
                    delay={0.2}
                    as="p" 
                    className="text-base text-white/70 max-w-lg leading-relaxed"
                  >
                    Crafted for the world's most distinguished properties. Three quality ranges designed to meet every need and budget.
                  </ScrollTextEffect>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button className="group flex items-center justify-center gap-2 bg-[#06DB9A] text-[#004AAD] px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#05c589] transition-all">
                    Explore Catalog
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <Link 
                    to="/about" 
                    className="group flex items-center justify-center gap-2 text-white px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-white/5 transition-all"
                  >
                    Our Story 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Right Image Section */}
              <div className="order-1 lg:order-2">
                <div className="relative aspect-[4/5] max-h-[70vh] rounded-2xl overflow-hidden border border-white/10 group">
                  <img 
                    alt="Premium white linens" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZIELRIUCqCxZCLAYSRjlchyJXZS7l24IUqjQWLMhRQnURhLEzfswWWU9rFp9yYSFga93RLuhenzKWaasNlN2u0oi93kwCAx50Tq2G4Yy5K4w7Ys1aHdfwYi4e2fNbxj5X5NuYUnX1M3qYlBzXRKcDdDIesc5ACujzeB77b4kkxN4nxZs93wGX4QMz_jEncTOCmycGNMTJA_03Vjy6RDIQRE0Fs_mqUsPc4IACtounpyQYAbp7ljlnV7oSqGaeXPcg8AnhWxKBF4Fa" 
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="min-h-screen py-16 bg-[#004AAD] flex flex-col justify-center">
          <div className="site-container">
            <div className="mb-10">
              <span className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-white/60 mb-3 block">Catalog</span>
              <h2 className="text-3xl md:text-4xl text-white font-headline mb-3">Textiles for every need and budget</h2>
              <p className="text-base text-white/80 max-w-2xl font-light">We work with three quality ranges so that every client finds the ideal solution.</p>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap gap-3 mb-10 border-b border-white/10 pb-6">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all ${
                    activeFilter === f
                      ? "bg-[#06DB9A] text-[#004AAD]"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.title} className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:bg-white/10">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={product.img} />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#06DB9A]/90 backdrop-blur px-3 py-1 rounded-full text-[0.6rem] font-bold uppercase tracking-widest text-[#004AAD]">{product.tag}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-headline text-2xl text-white mb-1">{product.title}</h3>
                    <p className="text-white/70 text-sm mb-5 leading-relaxed">{product.desc}</p>
                    <div className="flex justify-between items-center">
                      <button className="text-white font-bold text-sm tracking-wide flex items-center gap-2 group/btn hover:opacity-80 transition-all">
                        View Details
                        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                      <Bookmark className="w-4 h-4 text-white/30" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="min-h-[85vh] flex items-center bg-gradient-to-br from-[#004AAD] via-[#004AAD] to-[#06DB9A]/20 py-20 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-20 right-20 w-64 h-64 bg-[#06DB9A]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          
          <div className="site-container relative z-10">
            <div className="text-center max-w-3xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12 md:p-16">
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-5xl mb-6 text-white">
                Ready to Elevate Your Property?
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="text-white/70 text-base md:text-lg mb-10 leading-relaxed">
                Join the ranks of elite hospitality providers who trust Hotel Center for their textile needs.
              </ScrollTextEffect>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/quote"
                  className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#06DB9A] text-[#004AAD] font-bold text-sm uppercase tracking-wider hover:bg-[#05c589] transition-all duration-300 hover:scale-105"
                >
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Request Custom Proposal
                </Link>
                <Link
                  to="/contact"
                  className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-[#004AAD] font-bold text-sm uppercase tracking-wider hover:bg-white/90 transition-all duration-300 hover:scale-105"
                >
                  Contact Our Team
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
