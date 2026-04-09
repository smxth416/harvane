import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const products = [
  { tag: "Signature", title: "Heritage Cotton Suite", desc: "800 Thread Count Egyptian cotton with sateen finish for ultimate softness.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuzwAx0clT8UiLYJEzEQZOq5ERyonPSTP2Xm-0Ws7mW2XhPBsP_tKarF7A5fHReVeXf5FmBpJMlNRiKAn1neGYD20EwiS1O61aS4dFIfmA5rqjVJiY8ieO5nScXonfcC94ehMuWFd9S6Ofk_0Ek1eLo6XiyPd9DKaR3iPm-fFnh7JeaCkkTwd8Rf8qGaYDw2MPapor6zkBSjqs2h6Rl49DlO5OthE4UOSddWM99t6Nr-VubEgjF8FBeC1_aW2If_oePoNVvqbC4Uv1", range: "Signature" },
  { tag: "Premium", title: "Velvet Texture Plaid", desc: "Durable, stain-resistant velvet weave designed for high-traffic boutique suites.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5zRhajUoAyfquJKwSeo4WmUOfmVnDC2gXxofrSbGa4pkAs2PTu1juD2KwXBDgCYoqeq5E3UmI7Bimz5Xf6kZrHwQJ00c-_VgofjERnWskawymhKPDfrPNbB5NdiZYnLMzGFBE8H4lpaLuVzqU5AhMWW7bC5Sa7h_4D6Y8-GXQCKcorunR_yvt7bODgJqLOmIvDYjrquhqzd6TUtUAQUXjE6n56XVZF0K8_X02hMOhr31bCnGsnbrZv7gdpPDxE8nxb-S1C841s50v", range: "Premium" },
  { tag: "Essential", title: "Classic Bistro Linen", desc: "Industrial-grade durability with a refined weave for high-end dining experiences.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS-Gl_jYi3WClkveHD4Ga_eVw5igmjXavTWBU5IexKU0Sy_n8ed-Ixf1ZskD98EBRp2f3FhEdO10nXmU86yIq_v4WO8bSyfYX9yRKIFRhHooAnvvgBVXOjClm1dQu_zoxVZPt_dZIZbShpINEFNzqpGd7IsWa1kQOBL0TUw4u0qfpiACv9zxE8MPZljMWzCcdZPtA_6m4mbYAEtKzvr3q9K15DMxCMsS9moj8NVKM777gb7_XCdwbcONuPywUOJl-sNrPH9IzTTEMx", range: "Essential" },
  { tag: "Signature", title: "Modal Silk Bathrobe", desc: "Sustainable modal-silk blend providing cloud-like comfort and high absorbency.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkrrqje73ao6XzOUS13usdNpYt3hBEh6qriyshHXmqtkke2PZwhGZ3YDJJDACnOcBPCPJV-nubP2xiWp1Ioh0ptnupFFErWxNVjNm94bMpt37HV7uLBaNVCXPjetJp_sBnLtiRH3lKCxwO73o7fqS_eqyDw5N6s9SPztzAVqiO7qXKDPE9AnNlTXK_adJUlLb0Fhx8r9_0agFORzCAgLinH9H3WQbzmaESBw2F6R0cgJqN1L9YyoF7NOqKlGdYYHNKt-BPzb5x1kf2", range: "Signature" },
  { tag: "Premium", title: "Artisan Napkin Set", desc: "Hand-finished edges and organic dyes for a sustainable touch to luxury dining.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp-IM1rTzPRhLmvTVLJUGi-bffu6w-I0eQPQyPPM6sRHXM4QNR_JJvCdRKac7RA-jbN4b9rtJAupjy63b4VdDgT1V6hOUyljDdGYbyCQksSKf-njPJrB_vcYJSYFor-SPg-7bHky-cy1Xeh6mEIaeJS0nvZJvsRoFBSo1XdeFrwquEI4o2_W2OtpIC23NOYI00urX1pXUfHZnBEqznCXGMI-l4XajNZk3hXVRE8LdjrybM6T2G-wWwmGJkb0hfuDQRYbOQ_ime6JHA", range: "Premium" },
  { tag: "Signature", title: "Ethereal Sheer Drapery", desc: "Aero-light fabrics that diffuse morning light into a soft, ethereal glow.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCj8yGzYOaJ7JoNOUPrgsII7IaHVyQjiS2fbu2LWPWKk81CNP8Y3EgJejYHB7AvE1hql7K466JBCB7pnE7dB6CnktGmt4Rjzxa0bM20-Ic9DOeq07E0VmsvnPE8cFAKmQrI5sxleRDPBLw84dkuDGowcm18cNlNUugR0r2B4LjJQ2xLvtGpgddA8IFxmYSdpOI-IDensUEr7myBp1YQz5kaBL0nk6EmbgUrHtLwEvGormPIO_Z54oCMLJNcWc-Ef-QTZI3-bXJghtS0", range: "Signature" },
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
    <div className="bg-surface text-on-surface">
      <Navbar />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative w-full h-screen px-6 md:px-12 flex items-center overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
            <div className="order-2 md:order-1">
              <span className="inline-block px-4 py-1.5 mb-6 text-[0.7rem] font-bold tracking-[0.2em] uppercase bg-primary-fixed text-primary rounded-full">Editorial Selection</span>
              <h1 className="font-headline text-6xl md:text-8xl mb-8 leading-[0.9] text-primary tracking-tight">Curation of Textile Excellence</h1>
              <p className="text-lg md:text-xl text-on-surface-variant max-w-md leading-relaxed mb-10">
                Crafted for the world's most distinguished properties, our collections define the tactile landscape of modern hospitality.
              </p>
              <div className="flex gap-4">
                <button className="bg-primary text-primary-foreground px-10 py-4 rounded-lg font-semibold">Explore Catalog</button>
                <Link to="/about" className="border-b-2 border-primary text-primary font-bold px-4 py-4 flex items-center gap-2">
                  Our Story <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
            <div className="order-1 md:order-2 relative">
              <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
                <img alt="Premium white linens" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZIELRIUCqCxZCLAYSRjlchyJXZS7l24IUqjQWLMhRQnURhLEzfswWWU9rFp9yYSFga93RLuhenzKWaasNlN2u0oi93kwCAx50Tq2G4Yy5K4w7Ys1aHdfwYi4e2fNbxj5X5NuYUnX1M3qYlBzXRKcDdDIesc5ACujzeB77b4kkxN4nxZs93wGX4QMz_jEncTOCmycGNMTJA_03Vjy6RDIQRE0Fs_mqUsPc4IACtounpyQYAbp7ljlnV7oSqGaeXPcg8AnhWxKBF4Fa" />
              </div>
              <div className="absolute -bottom-10 -left-10 hidden lg:block w-64 h-64 bg-secondary-fixed rounded-lg p-8 shadow-xl">
                <span className="material-symbols-outlined text-4xl text-on-secondary-fixed mb-4">auto_awesome</span>
                <h3 className="font-headline text-2xl text-on-secondary-fixed leading-tight">Mastering the Art of Sleep</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="w-full px-6 md:px-12 py-20 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <span className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-on-surface-variant mb-4 block">Catalog</span>
              <h2 className="text-4xl md:text-5xl text-primary font-headline mb-4">Textiles for every need and budget</h2>
              <p className="text-xl text-on-surface-variant max-w-2xl font-light">We work with three quality ranges so that every client finds the ideal solution.</p>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap gap-4 mb-16 border-b border-surface-container-highest pb-8">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-8 py-3 rounded-full font-medium transition-colors ${
                    activeFilter === f
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface-container-highest text-on-surface hover:bg-primary-fixed"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {filteredProducts.map((product) => (
                <div key={product.title} className="group bg-surface-container-lowest rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_rgba(28,27,27,0.06)]">
                  <div className="aspect-square overflow-hidden relative">
                    <img alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={product.img} />
                    <div className="absolute top-6 left-6">
                      <span className="bg-white/90 backdrop-blur px-4 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-widest text-primary">{product.tag}</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="font-headline text-3xl text-primary mb-2">{product.title}</h3>
                    <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">{product.desc}</p>
                    <div className="flex justify-between items-center">
                      <button className="text-primary font-bold text-sm tracking-wide flex items-center gap-2 group/btn">
                        View Details
                        <span className="material-symbols-outlined text-base group-hover/btn:translate-x-1 transition-transform">chevron_right</span>
                      </button>
                      <span className="material-symbols-outlined text-on-surface-variant/30">bookmark</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full px-6 md:px-12 py-32 bg-primary">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-white text-5xl md:text-7xl font-headline mb-8">Ready to elevate your property?</h2>
            <p className="text-primary-container-foreground text-xl mb-12 max-w-xl mx-auto font-light">Join the ranks of elite hospitality providers who trust Hotel Center for their textile needs.</p>
            <Link to="/quote" className="inline-block bg-secondary-fixed text-on-secondary-fixed px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform">Request a Custom Proposal</Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Collections;
