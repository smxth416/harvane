import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="bg-surface text-on-surface">
      <Navbar />

      <main className="max-w-screen-2xl mx-auto px-6 md:px-12">
        {/* Hero Section */}
        <section className="h-screen flex flex-col items-center justify-center text-center">
          <h1 className="font-serif-display text-6xl md:text-9xl text-primary tracking-tight leading-tight">Heritage in Every Thread</h1>
          <p className="mt-8 text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
            Defining the atmosphere of the world's most prestigious interiors through bespoke textile engineering and timeless European craftsmanship.
          </p>
        </section>

        {/* Company Overview */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center py-20">
          <div className="space-y-8 pr-0 md:pr-12">
            <span className="uppercase tracking-widest text-primary font-bold text-xs">The Narrative</span>
            <h2 className="font-serif-display text-4xl md:text-5xl text-on-surface leading-snug">European Craftsmanship, Global Standard.</h2>
            <p className="text-on-surface-variant leading-relaxed text-lg">
              Rooted in the rich tradition of textile weaving, Hotel Center represents the pinnacle of hospitality soft goods. Each collection is a dialogue between heritage techniques and the rigorous demands of modern global logistics.
            </p>
            <p className="text-on-surface-variant leading-relaxed text-lg">
              We don't just supply linens; we curate the tactile environment that stays with your guests long after they check out.
            </p>
          </div>
          <div className="relative group h-[500px] overflow-hidden rounded-lg">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Premium white cotton fabric" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2NaUsFokuBHDsi6o-9Oi3lvx60SOy75ej00cjGkXZioCwPkFYoHIp2O8GVt7DQjVYgjCU1oPyV2S4Z0PGhJS2d6hGWQdt7WhMKkqZtwqiwtA4fxSBDt-1ap6skJRm7THaMem08mkLv0RHwQRbbecpiGscN8PzPeqKXy7tx36sDjXTEe6ykOpUFKItvqsOhgLk_ac-ovvh1S2g4-AKSf3qgXuhbNW2y6x_4W39t7ckoPnNz3iPrHL3gb4E_I9cw5Wr5oVev45LlBWW" />
            <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
          </div>
        </section>

        {/* Bento Metrics */}
        <section className="py-24">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-surface-container-low p-10 rounded-lg flex flex-col justify-between h-64">
              <span className="text-primary font-bold text-4xl font-serif-display">40 Years</span>
              <p className="text-on-surface-variant font-medium text-sm uppercase tracking-wider">Years of Excellence</p>
            </div>
            <div className="bg-primary p-10 rounded-lg flex flex-col justify-between h-64">
              <span className="text-white font-bold text-4xl font-serif-display">500+</span>
              <p className="text-white/80 font-medium text-sm uppercase tracking-wider">Luxury Hotel Partnerships</p>
            </div>
            <div className="bg-surface-container-highest p-10 rounded-lg flex flex-col justify-between h-64">
              <span className="text-primary font-bold text-4xl font-serif-display">Global</span>
              <p className="text-on-surface-variant font-medium text-sm uppercase tracking-wider">Supply Logistics Network</p>
            </div>
            <div className="bg-secondary-container p-10 rounded-lg flex flex-col justify-between h-64">
              <span className="text-secondary-container-foreground font-bold text-4xl font-serif-display">100%</span>
              <p className="text-secondary-container-foreground/80 font-medium text-sm uppercase tracking-wider">Ethically Sourced Fibers</p>
            </div>
          </div>
        </section>

        {/* Sectors Served */}
        <section className="py-24">
          <div className="mb-16 text-center md:text-left">
            <span className="uppercase tracking-widest text-primary font-bold text-xs">Specializations</span>
            <h2 className="font-serif-display text-5xl mt-4 text-on-surface">Tailored for Every Space</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhQuGk1scWpQwD4nCxaNOyDbNvTD66clGRRqKCva9CO0IEg-n0FTIxZkPOGInxHTs6nN3936huUEuNLoG-8ncb20-ZK8J4TI7AG-FDao_7ufgGQ1v6Ouxc05XtCz9fojudtc3afqzhhTCWIgvJBfj_GH1QH1iqRZ5JjhSpUJkLlCjBcTYfFM8aHkWWJDHM-8_8Mp_66NTtKfvJbXBlJPO5cBG7PekWvErLF5tYHrFfsUd5y2QOmwJ7KKDoMaUJt3OEU9BQtgOHB0VA", title: "Luxury Resorts", desc: "Indulgent textures designed for high-end leisure and restorative environments." },
              { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8Pqg5ZU8cnT0zdH09Ga44QNPeH2jxS4tX03qplUEd1sfahBtrV2xGBsn8oGDY02yd_jVWY9LPYQK56cRwkT6vcsc0iPRuhJiNvqV8mmTAVQCh7kTCrin5_DB-xmRwD6nrtfCAsVLfiFx_brT_SEwGqqy9kgD-HDbmnJUn64T_j8zztzd652W_RFhldT9lX9XNHROgEbMFzkg8_XtCRe4BOUMILnswvA8SOC9G3ikiRUCmF_DGRoNarMKcnQOOQ22-uFH0nedLYfyV", title: "Boutique Stays", desc: "Unique, bespoke textile identities that reflect individual brand philosophies." },
              { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_QyKf6bKIDBurc0UIAQgafKhaY4-k9j76kIn-KTfUwIwhRTNjZzifbbpBnoKNti8H48BJgdZDAZonh5HT7PXkQ4DgtZSUOsCnrp4GDgJuw18pVqfu5f0UksKeBje7rWUk5hAYcsZRiyCjSK9VNXaMv97sj_IpmMygCNYOv9FHWp9vhbFQ_7NfYrtav2Dg_tWA-y2D1dr9FQqGbGISm9xs9tmxW8jWCwHdO3xXD6oeVAYXg56-wggRQWAyjjAay2hWCvWH30dViS5z", title: "Urban Business", desc: "Performance-driven fabrics that combine elite durability with sophisticated comfort." },
            ].map((item) => (
              <div key={item.title} className="group">
                <div className="h-80 overflow-hidden rounded-lg mb-6">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={item.title} src={item.img} />
                </div>
                <h3 className="font-serif-display text-2xl mb-3 text-on-surface">{item.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How We Work */}
        <section className="py-24 bg-surface-container-low rounded-lg px-8 md:px-20">
          <div className="text-center mb-20">
            <h2 className="font-serif-display text-4xl text-on-surface">The Collaborative Journey</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { num: "01", icon: "architecture", title: "Conceptualization", desc: "Defining the tactile needs and brand alignment for your specific property." },
              { num: "02", icon: "precision_manufacturing", title: "Bespoke Weaving", desc: "Precision manufacturing using the highest grade natural and tech-fibers." },
              { num: "03", icon: "inventory_2", title: "Global Logistics", desc: "Seamless delivery to any destination worldwide through our logistics hub." },
            ].map((step) => (
              <div key={step.num} className="relative flex flex-col items-center text-center">
                <div className="text-6xl font-light text-primary/20 font-serif-display mb-4">{step.num}</div>
                <span className="material-symbols-outlined text-primary mb-6 text-4xl">{step.icon}</span>
                <h4 className="font-bold text-lg mb-2 text-on-surface">{step.title}</h4>
                <p className="text-on-surface-variant text-sm px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-32 text-center max-w-4xl mx-auto">
          <span className="uppercase tracking-widest text-primary font-bold text-xs">Our Philosophy</span>
          <h2 className="font-serif-display text-5xl md:text-7xl mt-6 mb-10 text-on-surface">The Tactile Identity</h2>
          <p className="text-xl md:text-2xl font-light text-on-surface-variant leading-relaxed">
            We believe that the quality of a stay is measured by the feeling of the fabric against the skin. From the weight of a towel to the drape of a duvet, our philosophy is rooted in sensory perfection.
          </p>
          <div className="mt-16 flex justify-center items-center gap-12">
            <span className="material-symbols-outlined text-primary-fixed-dim text-5xl">eco</span>
            <span className="material-symbols-outlined text-primary-fixed-dim text-5xl">star</span>
            <span className="material-symbols-outlined text-primary-fixed-dim text-5xl">public</span>
          </div>
        </section>

        {/* CTA */}
        <section className="mb-24">
          <div className="bg-primary text-primary-foreground p-12 md:p-24 rounded-lg text-center shadow-lg">
            <h2 className="font-serif-display text-5xl md:text-7xl mb-8 text-white">Let's Elevate Your Brand</h2>
            <p className="text-primary-fixed text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-light">
              Partner with Hotel Center to redefine luxury through textiles.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <Link to="/contact" className="bg-secondary-fixed text-on-secondary-fixed px-10 py-5 rounded-full font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-all">
                <span className="material-symbols-outlined">chat</span>
                WhatsApp Concierge
              </Link>
              <Link to="/contact" className="bg-white text-primary px-10 py-5 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-white/90 transition-all">
                <span className="material-symbols-outlined">mail</span>
                Email Our Team
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
