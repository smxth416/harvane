import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Bookmark, Sparkles } from "lucide-react";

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
        {/* Hero */}
        <section className="h-screen flex items-center overflow-hidden bg-[#004AAD]">
          <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1">
              <span className="inline-block px-4 py-1.5 mb-4 text-[0.7rem] font-bold tracking-[0.2em] uppercase bg-[#06DB9A] text-[#004AAD] rounded-full">Editorial Selection</span>
              <h1 className="font-headline text-5xl md:text-7xl mb-6 leading-[0.9] text-[#06DB9A] tracking-tight">Curation of Textile Excellence</h1>
              <p className="text-base md:text-lg text-white/80 max-w-md leading-relaxed mb-8">
                Crafted for the world's most distinguished properties, our collections define the tactile landscape of modern hospitality.
              </p>
              <div className="flex gap-4">
                <button className="bg-[#06DB9A] text-[#004AAD] px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-all">Explore Catalog</button>
                <Link to="/about" className="border-b-2 border-[#06DB9A] text-[#06DB9A] font-bold px-4 py-3 flex items-center gap-2 hover:bg-[#06DB9A]/10 transition-all">
                  Our Story <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="order-1 md:order-2 relative">
              <div className="aspect-[4/5] max-h-[70vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img alt="Premium white linens" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZIELRIUCqCxZCLAYSRjlchyJXZS7l24IUqjQWLMhRQnURhLEzfswWWU9rFp9yYSFga93RLuhenzKWaasNlN2u0oi93kwCAx50Tq2G4Yy5K4w7Ys1aHdfwYi4e2fNbxj5X5NuYUnX1M3qYlBzXRKcDdDIesc5ACujzeB77b4kkxN4nxZs93wGX4QMz_jEncTOCmycGNMTJA_03Vjy6RDIQRE0Fs_mqUsPc4IACtounpyQYAbp7ljlnV7oSqGaeXPcg8AnhWxKBF4Fa" />
              </div>
              <div className="absolute -bottom-8 -left-8 hidden lg:block w-52 h-52 bg-[#06DB9A] rounded-2xl p-6 shadow-xl">
                <Sparkles className="w-8 h-8 text-[#004AAD] mb-3" />
                <h3 className="font-headline text-xl text-[#004AAD] leading-tight">Mastering the Art of Sleep</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="min-h-screen py-16 bg-[#004AAD] flex flex-col justify-center">
          <div className="site-container">
            <div className="mb-10">
              <span className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-white/60 mb-3 block">Catalog</span>
              <h2 className="text-3xl md:text-4xl text-[#06DB9A] font-headline mb-3">Textiles for every need and budget</h2>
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
                    <h3 className="font-headline text-2xl text-[#06DB9A] mb-1">{product.title}</h3>
                    <p className="text-white/70 text-sm mb-5 leading-relaxed">{product.desc}</p>
                    <div className="flex justify-between items-center">
                      <button className="text-[#06DB9A] font-bold text-sm tracking-wide flex items-center gap-2 group/btn hover:opacity-80 transition-all">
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

        {/* CTA — full bleed */}
        <section className="h-screen flex items-center bg-[#06DB9A]">
          <div className="site-container text-center">
            <h2 className="text-[#004AAD] text-4xl md:text-6xl font-headline mb-6">Ready to elevate your property?</h2>
            <p className="text-[#004AAD]/80 text-lg mb-10 max-w-xl mx-auto font-light">Join the ranks of elite hospitality providers who trust Hotel Center for their textile needs.</p>
            <Link to="/quote" className="inline-block bg-[#004AAD] text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl">Request a Custom Proposal</Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Collections;
