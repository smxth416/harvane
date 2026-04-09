import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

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
    <div className="bg-surface text-on-surface">
      <Navbar />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="h-screen px-6 md:px-12 flex items-center overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center w-full">
            <div className="order-2 md:order-1">
              <span className="inline-block px-4 py-1.5 mb-4 text-[0.7rem] font-bold tracking-[0.2em] uppercase bg-primary-fixed text-primary rounded-full">Editorial Selection</span>
              <h1 className="font-headline text-5xl md:text-7xl mb-6 leading-[0.9] text-primary tracking-tight">Curation of Textile Excellence</h1>
              <p className="text-base md:text-lg text-on-surface-variant max-w-md leading-relaxed mb-8">
                Crafted for the world's most distinguished properties, our collections define the tactile landscape of modern hospitality.
              </p>
              <div className="flex gap-4">
                <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold">Explore Catalog</button>
                <Link to="/about" className="border-b-2 border-primary text-primary font-bold px-4 py-3 flex items-center gap-2">
                  Our Story <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
            <div className="order-1 md:order-2 relative">
              <div className="aspect-[4/5] max-h-[70vh] rounded-xl overflow-hidden shadow-2xl">
                <img alt="Premium white linens" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZIELRIUCqCxZCLAYSRjlchyJXZS7l24IUqjQWLMhRQnURhLEzfswWWU9rFp9yYSFga93RLuhenzKWaasNlN2u0oi93kwCAx50Tq2G4Yy5K4w7Ys1aHdfwYi4e2fNbxj5X5NuYUnX1M3qYlBzXRKcDdDIesc5ACujzeB77b4kkxN4nxZs93wGX4QMz_jEncTOCmycGNMTJA_03Vjy6RDIQRE0Fs_mqUsPc4IACtounpyQYAbp7ljlnV7oSqGaeXPcg8AnhWxKBF4Fa" />
              </div>
              <div className="absolute -bottom-8 -left-8 hidden lg:block w-52 h-52 bg-secondary-fixed rounded-lg p-6 shadow-xl">
                <span className="material-symbols-outlined text-3xl text-on-secondary-fixed mb-3">auto_awesome</span>
                <h3 className="font-headline text-xl text-on-secondary-fixed leading-tight">Mastering the Art of Sleep</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="min-h-screen px-6 md:px-12 py-16 bg-surface-container-low flex flex-col justify-center">
          <div className="max-w-7xl mx-auto w-full">
            <div className="mb-10">
              <span className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-on-surface-variant mb-3 block">Catalog</span>
              <h2 className="text-3xl md:text-4xl text-primary font-headline mb-3">Textiles for every need and budget</h2>
              <p className="text-base text-on-surface-variant max-w-2xl font-light">We work with three quality ranges so that every client finds the ideal solution.</p>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap gap-3 mb-10 border-b border-surface-container-highest pb-6">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-6 py-2.5 rounded-full font-medium text-sm transition-colors ${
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.title} className="group bg-surface-container-lowest rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_rgba(28,27,27,0.06)]">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={product.img} />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[0.6rem] font-bold uppercase tracking-widest text-primary">{product.tag}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-headline text-2xl text-primary mb-1">{product.title}</h3>
                    <p className="text-on-surface-variant text-sm mb-5 leading-relaxed">{product.desc}</p>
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
        <section className="h-screen flex items-center px-6 md:px-12 bg-primary">
          <div className="max-w-7xl mx-auto text-center w-full">
            <h2 className="text-white text-4xl md:text-6xl font-headline mb-6">Ready to elevate your property?</h2>
            <p className="text-primary-container-foreground text-lg mb-10 max-w-xl mx-auto font-light">Join the ranks of elite hospitality providers who trust Hotel Center for their textile needs.</p>
            <Link to="/quote" className="inline-block bg-secondary-fixed text-on-secondary-fixed px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform">Request a Custom Proposal</Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Collections;
