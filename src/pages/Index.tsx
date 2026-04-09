import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="bg-surface text-on-surface">
      <Navbar />

      {/* Hero Section */}
      <header className="relative h-screen w-full flex items-center justify-center text-center px-6 overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            className="w-full h-full object-cover"
            alt="luxury hotel bed with high-thread count white cotton sheets"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWwk9LDDUCgfl-_CLS70zVTpN9sFv6AGA8BlMYPyX0Glom5OxJJAQ_ja5u4iGxFBa8ZelNgNp6YrIWvqQqZR8oXIKCoDQJVtGEIBK0HnDxywgo2zJ0bgC7U8GR9rOsoRcVEEQ_6lAdD38S0Syb1XzmCR2vCuQhv7iwUMfoSmNvQB4t0P2SkwVA3I-F6Nlx97ho2s5p90E4OVZgs9b_s4OHpV-o0LWvKnXN5EMpp64YyawgCEEPQMpJ0QZuYSBz_SxAAw8J9U8FjtAH"
          />
        </div>
        <div className="relative z-10 max-w-5xl space-y-10">
          <h1 className="font-serif-display text-white text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter">
            The Fabric of <br />Superior Service.
          </h1>
          <p className="text-white font-body text-xl md:text-2xl max-w-2xl mx-auto font-light leading-relaxed opacity-90">
            Elevating the world's finest hospitality brands with bespoke textile solutions engineered for luxury and longevity.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link to="/collections" className="bg-secondary-fixed text-on-secondary-fixed px-10 py-5 rounded-full font-bold text-lg hover:opacity-90 transition-all">
              Explore Collections
            </Link>
            <Link to="/about" className="border border-white/30 text-white backdrop-blur-md px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-primary transition-all">
              Our Sustainability
            </Link>
          </div>
        </div>
      </header>

      {/* Trust Bar */}
      <section className="bg-surface-container-low py-12 px-6 md:px-12 overflow-hidden border-b border-surface-container-highest">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-60">
          <span className="font-noto text-2xl tracking-tight text-primary">MARRIOTT</span>
          <span className="font-noto text-2xl tracking-tight text-primary">HILTON</span>
          <span className="font-noto text-2xl tracking-tight text-primary">FOUR SEASONS</span>
          <span className="font-noto text-2xl tracking-tight text-primary">ACCOR</span>
          <span className="font-noto text-2xl tracking-tight text-primary">RITZ-CARLTON</span>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-32 px-6 md:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Ecosystem</span>
              <h2 className="font-serif-display text-5xl md:text-7xl leading-tight text-primary">Tailored solutions for every hospitality tier.</h2>
            </div>
            <div className="text-on-surface-variant max-w-sm mb-4">
              From boutique sanctuaries to global resorts, we provide the tactile identity that defines your guest's first impression.
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "hotel", title: "Luxury Resorts", desc: "Ultra-soft 800+ thread count Egyptian cotton linens for the most discerning travelers." },
              { icon: "spa", title: "Boutique Wellness", desc: "Eco-conscious materials and bamboo blends for sustainable sanctuary spaces." },
              { icon: "restaurant", title: "Fine Dining", desc: "Heavyweight damask linens and stain-resistant Napery for five-star service." },
              { icon: "apartment", title: "Urban Business", desc: "High-durability, easy-iron textiles designed for high-frequency turnover." },
              { icon: "sailing", title: "Cruise Lines", desc: "Flame-retardant and sea-salt resistant technical textiles for marine hospitality." },
              { icon: "night_shelter", title: "Serviced Living", desc: "Homely comfort meets industrial performance for long-stay residences." },
            ].map((card) => (
              <div key={card.title} className="bg-surface-container-low p-10 rounded-lg space-y-6 hover:bg-surface-container transition-colors duration-500">
                <span className="material-symbols-outlined text-4xl text-primary">{card.icon}</span>
                <h3 className="text-2xl font-bold font-body text-primary">{card.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Ranges */}
      <section className="py-32 px-6 md:px-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center">
            <h2 className="font-serif-display text-6xl text-primary mb-6">Our Signature Collections</h2>
            <p className="text-on-surface-variant text-xl max-w-2xl mx-auto">Masterpieces in thread, curated for your specific brand identity.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {/* Product 1 */}
            <div className="bg-white p-2 rounded-lg shadow-sm group">
              <div className="relative rounded-lg overflow-hidden aspect-[3/2] mb-4">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="neatly folded high quality white towels" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxgpEiMK6UFDGK1Hu42Rp9fTYb8vVPC8RUKdMt9_GEPfX_9bl9jz_XLwq8EW0r3zJm2sTe9jRPFrDfTAGu6-57JU0dBUeh5QFH1uiNbUU7205yzzY_AUo1JgtTnuBhZRjSDxAhyjpd_FW5A6RtZu5PPiYyN1tBpCmyzbiyNuUeZ0fXDGi0b_hr9tKBacE70oEOXADuXOv3bg3Erp5LkQNsCiVTCNEVkaVSeGwAwERp-PCOeNyJCrtcuAxQPMuFyvdqDyWgxGJlKT5Y" />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Performance</div>
              </div>
              <div className="px-6 text-center pb-6">
                <h4 className="font-noto text-3xl mb-4 text-primary">The Bath Series</h4>
                <p className="text-on-surface-variant px-4 mb-6">Plush, high-absorbency zero-twist cotton that stays soft after 200+ industrial washes.</p>
                <button className="text-primary font-bold uppercase tracking-widest text-xs border-b-2 border-primary/20 hover:border-primary pb-1 transition-all">View Specs</button>
              </div>
            </div>
            {/* Featured Product */}
            <div className="bg-primary p-2 rounded-lg shadow-xl scale-105 z-10 text-white group">
              <div className="relative rounded-lg overflow-hidden aspect-[3/2] mb-4">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="fine white linen fabric showing detailed weave texture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoaffZIY6aWrqIXRy3disEJ-7vByjTBOKLHzxL61I-xZHTvtPbQ6l_VcFiCdSCqyxLnKFfUI5DHhn-2fEu1zlt6Cgh-clHgvEt6tlDMV60I4_IA2i4JcKyk4dr1bpgzuyGjmhxwpsELrEQgBnCmqkljCdG1ZZqd0lGTlOrcS2WAUfmjur_BDj9ws1C8L4E5ap-JplX__Y8mpCvLYrsyZYhhxLzZdg1ereYU1VuWj1Fqi5ffLkQDXUm_gbPiNl8iAGEpZrPLwbuTzDX" />
                <div className="absolute top-4 left-4 bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Most Requested</div>
              </div>
              <div className="px-6 text-center pb-6">
                <h4 className="font-noto text-4xl mb-4">Royal Satin 1000</h4>
                <p className="text-white opacity-80 px-4 mb-6">Our flagship bedding. A proprietary sateen weave that balances silk-like touch with extreme durability.</p>
                <button className="bg-white text-primary px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-all">Order Sample Kit</button>
              </div>
            </div>
            {/* Product 3 */}
            <div className="bg-white p-2 rounded-lg shadow-sm group">
              <div className="relative rounded-lg overflow-hidden aspect-[3/2] mb-4">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="elegant dark blue dinner napkins with embroidered logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFijfoy9r3-vNNpkEQx4UJBI034n-8WMq1kM2KmmIKb2JNPADB70b-plkr8BWdbngkLNzoUvMfyGpnnl56x-Uh-UcfsXGKGpCp_65J3iVH0-9nhpGFMgLJOIBQ5r_W-Y5pu0oOr_L9fo_RcpHMWJg7FJpDyDaqEMrIpqTzyEvrz84ut9Q1ffBWMGMuDdiOsP3Eea4VOEGRQ7dfS3I254hTfp89ocA-WzZbcBOZGISre6C3VxqBP43Wvr3qHYLStBEW27BpoX_yo0ZZ" />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Bespoke</div>
              </div>
              <div className="px-6 text-center pb-6">
                <h4 className="font-noto text-3xl mb-4 text-primary">Table &amp; Lounge</h4>
                <p className="text-on-surface-variant px-4 mb-6">Custom-dyed napery and decorative upholstery fabrics designed for brand cohesion.</p>
                <button className="text-primary font-bold uppercase tracking-widest text-xs border-b-2 border-primary/20 hover:border-primary pb-1 transition-all">Consult Design</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/2 space-y-12">
            <span className="text-primary font-bold tracking-widest uppercase text-xs">The Excellence Framework</span>
            <h2 className="font-serif-display text-7xl text-primary leading-[1.1]">Why the world's leaders trust our loom.</h2>
            <div className="bg-surface-container-low p-12 rounded-lg">
              <blockquote className="font-noto text-2xl italic text-on-surface leading-relaxed">
                "In our business, the 'touch' is everything. HOTEL CENTER understands the sensory architecture of luxury better than any supplier we've partnered with in 40 years."
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-fixed"></div>
                <div>
                  <p className="font-bold text-primary">Julian Vercetti</p>
                  <p className="text-sm text-on-surface-variant uppercase tracking-widest">Head of Procurement, Grand Elysée Paris</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: "verified", title: "Industrial Longevity", desc: "Engineered for 250+ commercial laundry cycles without loss of structural integrity or color vibrancy.", offset: true },
              { icon: "eco", title: "Sustainable Chain", desc: "OEKO-TEX® certified supply chain, ensuring zero harmful substances and ethical labor practices.", offset: false },
              { icon: "inventory_2", title: "Inventory Safety", desc: "Global warehousing strategy ensuring 48-hour delivery on core items to prevent hotel outages.", offset: true },
              { icon: "palette", title: "Bespoke Identity", desc: "In-house embroidery and custom weave services to translate your brand logo into a tactile asset.", offset: false },
            ].map((item) => (
              <div key={item.title} className={`space-y-4 ${item.offset ? "pt-12" : ""}`}>
                <div className="bg-primary/5 w-16 h-16 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">{item.icon}</span>
                </div>
                <h4 className="text-xl font-bold text-primary">{item.title}</h4>
                <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 md:px-12 bg-primary">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center bg-white/5 rounded-lg p-16 backdrop-blur-md">
          <div className="space-y-6 max-w-xl text-center md:text-left mb-12 md:mb-0">
            <h2 className="font-serif-display text-5xl text-white">Seamless Procurement.</h2>
            <p className="text-white opacity-70 text-lg">Flexible billing, global shipping, and 24/7 dedicated account management for B2B partners.</p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              {["SWIFT", "NET 30/60", "VISA BUSINESS", "AMEX"].map((tag) => (
                <span key={tag} className="bg-white/10 text-white/80 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">{tag}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4 w-full md:w-auto">
            <Link to="/contact" className="bg-white text-primary px-12 py-5 rounded-full font-bold text-center hover:bg-blue-50 transition-all flex items-center justify-center gap-3">
              <span className="material-symbols-outlined">mail</span>
              Contact Concierge
            </Link>
            <Link to="/quote" className="bg-secondary-fixed text-on-secondary-fixed px-12 py-5 rounded-full font-bold text-center hover:opacity-90 transition-all flex items-center justify-center gap-3">
              <span className="material-symbols-outlined">forum</span>
              WhatsApp Wholesale
            </Link>
          </div>
        </div>
      </section>

      {/* Floating FAB */}
      <div className="fixed bottom-10 right-10 z-[60]">
        <button className="w-16 h-16 bg-secondary-fixed text-on-secondary-fixed rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
          <span className="material-symbols-outlined text-3xl">chat</span>
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default Index;
