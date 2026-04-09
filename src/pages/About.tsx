import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import {
  Compass,
  Factory,
  Package,
  Leaf,
  Star,
  Globe,
  MessageCircle,
  Mail,
} from "lucide-react";

const About = () => {
  return (
    <div className="bg-[#004AAD] text-white">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="h-screen flex flex-col items-center justify-center text-center bg-[#004AAD]">
          <div className="site-container">
            <h1 className="font-serif-display text-5xl md:text-8xl text-[#06DB9A] tracking-tight leading-tight">Heritage in Every Thread</h1>
            <p className="mt-6 text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
              Defining the atmosphere of the world's most prestigious interiors through bespoke textile engineering and timeless European craftsmanship.
            </p>
          </div>
        </section>

        {/* Company Overview */}
        <section className="h-screen flex items-center bg-[#004AAD]">
          <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="uppercase tracking-widest text-[#06DB9A] font-bold text-xs">The Narrative</span>
              <h2 className="font-serif-display text-3xl md:text-4xl text-[#06DB9A] leading-snug">European Craftsmanship, Global Standard.</h2>
              <p className="text-white/80 leading-relaxed text-base">
                Rooted in the rich tradition of textile weaving, Hotel Center represents the pinnacle of hospitality soft goods. Each collection is a dialogue between heritage techniques and the rigorous demands of modern global logistics.
              </p>
              <p className="text-white/80 leading-relaxed text-base">
                We don't just supply linens; we curate the tactile environment that stays with your guests long after they check out.
              </p>
            </div>
            <div className="relative group h-[400px] overflow-hidden rounded-xl">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Premium white cotton fabric" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2NaUsFokuBHDsi6o-9Oi3lvx60SOy75ej00cjGkXZioCwPkFYoHIp2O8GVt7DQjVYgjCU1oPyV2S4Z0PGhJS2d6hGWQdt7WhMKkqZtwqiwtA4fxSBDt-1ap6skJRm7THaMem08mkLv0RHwQRbbecpiGscN8PzPeqKXy7tx36sDjXTEe6ykOpUFKItvqsOhgLk_ac-ovvh1S2g4-AKSf3qgXuhbNW2y6x_4W39t7ckoPnNz3iPrHL3gb4E_I9cw5Wr5oVev45LlBWW" />
            </div>
          </div>
        </section>

        {/* Bento Metrics */}
        <section className="h-screen flex items-center bg-[#004AAD]">
          <div className="site-container grid grid-cols-1 md:grid-cols-4 gap-5">
            <div className="bg-white/10 p-8 rounded-xl flex flex-col justify-between h-48">
              <span className="text-[#06DB9A] font-bold text-3xl font-serif-display">40 Years</span>
              <p className="text-white/80 font-medium text-xs uppercase tracking-wider">Years of Excellence</p>
            </div>
            <div className="bg-[#06DB9A] p-8 rounded-xl flex flex-col justify-between h-48">
              <span className="text-[#004AAD] font-bold text-3xl font-serif-display">500+</span>
              <p className="text-[#004AAD]/80 font-medium text-xs uppercase tracking-wider">Luxury Hotel Partnerships</p>
            </div>
            <div className="bg-[#06DB9A]/10 p-8 rounded-xl flex flex-col justify-between h-48">
              <span className="text-[#06DB9A] font-bold text-3xl font-serif-display">Global</span>
              <p className="text-white/80 font-medium text-xs uppercase tracking-wider">Supply Logistics Network</p>
            </div>
            <div className="bg-white/5 p-8 rounded-xl flex flex-col justify-between h-48">
              <span className="text-[#06DB9A] font-bold text-3xl font-serif-display">100%</span>
              <p className="text-white/80 font-medium text-xs uppercase tracking-wider">Ethically Sourced Fibers</p>
            </div>
          </div>
        </section>

        {/* Sectors Served */}
        <section className="h-screen flex flex-col justify-center bg-[#004AAD]">
          <div className="site-container">
            <div className="mb-10 text-center md:text-left">
              <span className="uppercase tracking-widest text-[#06DB9A] font-bold text-xs">Specializations</span>
              <h2 className="font-serif-display text-4xl mt-3 text-[#06DB9A]">Tailored for Every Space</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhQuGk1scWpQwD4nCxaNOyDbNvTD66clGRRqKCva9CO0IEg-n0FTIxZkPOGInxHTs6nN3936huUEuNLoG-8ncb20-ZK8J4TI7AG-FDao_7ufgGQ1v6Ouxc05XtCz9fojudtc3afqzhhTCWIgvJBfj_GH1QH1iqRZ5JjhSpUJkLlCjBcTYfFM8aHkWWJDHM-8_8Mp_66NTtKfvJbXBlJPO5cBG7PekWvErLF5tYHrFfsUd5y2QOmwJ7KKDoMaUJt3OEU9BQtgOHB0VA", title: "Luxury Resorts", desc: "Indulgent textures designed for high-end leisure environments." },
                { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8Pqg5ZU8cnT0zdH09Ga44QNPeH2jxS4tX03qplUEd1sfahBtrV2xGBsn8oGDY02yd_jVWY9LPYQK56cRwkT6vcsc0iPRuhJiNvqV8mmTAVQCh7kTCrin5_DB-xmRwD6nrtfCAsVLfiFx_brT_SEwGqqy9kgD-HDbmnJUn64T_j8zztzd652W_RFhldT9lX9XNHROgEbMFzkg8_XtCRe4BOUMILnswvA8SOC9G3ikiRUCmF_DGRoNarMKcnQOOQ22-uFH0nedLYfyV", title: "Boutique Stays", desc: "Bespoke textile identities reflecting brand philosophies." },
                { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_QyKf6bKIDBurc0UIAQgafKhaY4-k9j76kIn-KTfUwIwhRTNjZzifbbpBnoKNti8H48BJgdZDAZonh5HT7PXkQ4DgtZSUOsCnrp4GDgJuw18pVqfu5f0UksKeBje7rWUk5hAYcsZRiyCjSK9VNXaMv97sj_IpmMygCNYOv9FHWp9vhbFQ_7NfYrtav2Dg_tWA-y2D1dr9FQqGbGISm9xs9tmxW8jWCwHdO3xXD6oeVAYXg56-wggRQWAyjjAay2hWCvWH30dViS5z", title: "Urban Business", desc: "Elite durability with sophisticated comfort." },
                { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxgpEiMK6UFDGK1Hu42Rp9fTYb8vVPC8RUKdMt9_GEPfX_9bl9jz_XLwq8EW0r3zJm2sTe9jRPFrDfTAGu6-57JU0dBUeh5QFH1uiNbUU7205yzzY_AUo1JgtTnuBhZRjSDxAhyjpd_FW5A6RtZu5PPiYyN1tBpCmyzbiyNuUeZ0fXDGi0b_hr9tKBacE70oEOXADuXOv3bg3Erp5LkQNsCiVTCNEVkaVSeGwAwERp-PCOeNyJCrtcuAxQPMuFyvdqDyWgxGJlKT5Y", title: "Spa & Wellness", desc: "Organic cotton and bamboo blends for serene sanctuary spaces." },
                { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFijfoy9r3-vNNpkEQx4UJBI034n-8WMq1kM2KmmIKb2JNPADB70b-plkr8BWdbngkLNzoUvMfyGpnnl56x-Uh-UcfsXGKGpCp_65J3iVH0-9nhpGFMgLJOIBQ5r_W-Y5pu0oOr_L9fo_RcpHMWJg7FJpDyDaqEMrIpqTzyEvrz84ut9Q1ffBWMGMuDdiOsP3Eea4VOEGRQ7dfS3I254hTfp89ocA-WzZbcBOZGISre6C3VxqBP43Wvr3qHYLStBEW27BpoX_yo0ZZ", title: "Fine Dining", desc: "Heavyweight damask and stain-resistant napery for five-star service." },
                { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoaffZIY6aWrqIXRy3disEJ-7vByjTBOKLHzxL61I-xZHTvtPbQ6l_VcFiCdSCwLnKFfUI5DHhn-2fEu1zlt6Cgh-clHgvEt6tlDMV60I4_IA2i4JcKyk4dr1bpgzuyGjmhxwpsELrEQgBnCmqkljCdG1ZZqd0lGTlOrcS2WAUfmjur_BDj9ws1C8L4E5ap-JplX__Y8mpCvLYrsyZYhhxLzZdg1ereYU1VuWj1Fqi5ffLkQDXUm_gbPiNl8iAGEpZrPLwbuTzDX", title: "Cruise Lines", desc: "Marine-grade textiles with flame-retardant and salt-resistant properties." },
              ].map((item) => (
                <div key={item.title} className="group">
                  <div className="h-56 overflow-hidden rounded-xl mb-4 border border-white/10">
                    <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={item.title} src={item.img} />
                  </div>
                  <h3 className="font-serif-display text-xl mb-2 text-[#06DB9A]">{item.title}</h3>
                  <p className="text-white/80 leading-relaxed text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How We Work */}
        <section className="h-screen flex items-center bg-[#004AAD]">
          <div className="site-container">
            <div className="bg-white/10 rounded-2xl px-8 md:px-16 py-16 w-full">
              <div className="text-center mb-14">
                <h2 className="font-serif-display text-3xl text-[#06DB9A]">The Collaborative Journey</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                  { num: "01", icon: <Compass className="w-7 h-7" />, title: "Conceptualization", desc: "Defining the tactile needs and brand alignment for your specific property." },
                  { num: "02", icon: <Factory className="w-7 h-7" />, title: "Bespoke Weaving", desc: "Precision manufacturing using the highest grade natural and tech-fibers." },
                  { num: "03", icon: <Package className="w-7 h-7" />, title: "Global Logistics", desc: "Seamless delivery to any destination worldwide through our logistics hub." },
                ].map((step) => (
                  <div key={step.num} className="relative flex flex-col items-center text-center">
                    <div className="text-5xl font-light text-[#06DB9A]/20 font-serif-display mb-3">{step.num}</div>
                    <div className="text-[#06DB9A] mb-4">{step.icon}</div>
                    <h4 className="font-bold text-base mb-2 text-white">{step.title}</h4>
                    <p className="text-white/80 text-sm px-4">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="h-screen flex items-center justify-center bg-[#004AAD]">
          <div className="site-container text-center">
            <span className="uppercase tracking-widest text-[#06DB9A] font-bold text-xs">Our Philosophy</span>
            <h2 className="font-serif-display text-4xl md:text-6xl mt-5 mb-8 text-[#06DB9A]">The Tactile Identity</h2>
            <p className="text-lg md:text-xl font-light text-white/80 leading-relaxed max-w-3xl mx-auto">
              We believe that the quality of a stay is measured by the feeling of the fabric against the skin. From the weight of a towel to the drape of a duvet, our philosophy is rooted in sensory perfection.
            </p>
            <div className="mt-12 flex justify-center items-center gap-12">
              <Leaf className="w-9 h-9 text-[#06DB9A]/40" />
              <Star className="w-9 h-9 text-[#06DB9A]/40" />
              <Globe className="w-9 h-9 text-[#06DB9A]/40" />
            </div>
          </div>
        </section>

        {/* CTA — full bleed */}
        <section className="h-screen flex items-center bg-[#06DB9A]">
          <div className="site-container">
            <div className="text-center p-10 md:p-16 rounded-2xl bg-[#004AAD]/10 backdrop-blur-sm border border-[#004AAD]/10">
              <h2 className="font-serif-display text-4xl md:text-6xl mb-6 text-[#004AAD]">Let's Elevate Your Brand</h2>
              <p className="text-[#004AAD]/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
                Partner with Hotel Center to redefine luxury through textiles.
              </p>
              <div className="flex flex-col md:flex-row gap-5 justify-center">
                <Link to="/contact" className="bg-[#004AAD] text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-[#00398A] transition-all">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Concierge
                </Link>
                <Link to="/contact" className="bg-white text-[#004AAD] px-8 py-4 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-gray-100 transition-all">
                  <Mail className="w-5 h-5" />
                  Email Our Team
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

export default About;
