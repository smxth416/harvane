import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="bg-surface text-on-surface font-body">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="h-screen w-full flex flex-col items-center justify-center text-center px-6 md:px-12 bg-surface">
          <div className="max-w-screen-xl mx-auto">
            <h1 className="text-7xl md:text-9xl font-headline text-primary mb-8 tracking-tight">Contact Our Concierge</h1>
            <p className="max-w-2xl mx-auto text-xl md:text-2xl text-on-surface-variant font-light leading-relaxed">
              Experience bespoke textile solutions tailored for the world's most discerning hospitality projects. Our consultants are ready to translate your vision into woven reality.
            </p>
            <div className="mt-12 animate-bounce">
              <span className="material-symbols-outlined text-primary text-3xl">expand_more</span>
            </div>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="max-w-screen-xl mx-auto px-6 md:px-12 py-24 grid grid-cols-1 lg:grid-cols-12 gap-20 items-stretch">
          {/* Left: Form */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <form className="space-y-8 h-full flex flex-col" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface ml-4">Full Name</label>
                  <input className="w-full bg-surface-container-low border-0 rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline-variant" placeholder="Julian Vellum" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface ml-4">Company Name</label>
                  <input className="w-full bg-surface-container-low border-0 rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline-variant" placeholder="Grand Atelier" type="text" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface ml-4">Business Type</label>
                  <select className="w-full bg-surface-container-low border-0 rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all text-on-surface-variant">
                    <option>Hotel</option>
                    <option>Boutique</option>
                    <option>Designer</option>
                    <option>Developer</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface ml-4">Project Location</label>
                  <input className="w-full bg-surface-container-low border-0 rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline-variant" placeholder="e.g. Lisbon, PT" type="text" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-on-surface ml-4">Email Address</label>
                <input className="w-full bg-surface-container-low border-0 rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline-variant" placeholder="concierge@hotelcenter.pt" type="email" />
              </div>
              <div className="space-y-2 flex-grow">
                <label className="block text-sm font-bold text-on-surface ml-4">Message</label>
                <textarea className="w-full h-full bg-surface-container-low border-0 rounded-lg px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline-variant resize-none" placeholder="Describe your project vision..." rows={6}></textarea>
              </div>
              <div className="pt-4">
                <button className="bg-primary text-primary-foreground w-full md:w-auto px-12 py-5 rounded-full font-bold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/20" type="submit">
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-5 flex flex-col space-y-12 h-full">
            <div className="relative h-64 rounded-lg overflow-hidden group flex-shrink-0">
              <img alt="Luxury textiles" className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKSw44wY51GkzLEfIAxb9PHpcZT9DsijoSDnDmsK6fNayxdhX1VZoOatpuGq4LOcBZeTfS5a8hPCDA3iA6nEOOaq-ojIiLGeJ1by6xGC8p2Mc8YY6VQ0pGBlImWu7A00rOqZwhEZ2Am824zBDBmtOETxrfnVNhf9zKRqwR3Rz_ZTJGPwggEUpAmkpX8Wm9X7ienDrgM2TurRaaajyQ8saleS_eHyj5MlaK8B9ERJwWXfIjjTuU9WSOGphEiqokfMHUjp8twS-Ynhcj" />
              <div className="absolute inset-0 bg-primary/10"></div>
            </div>
            <div className="space-y-10 flex-grow flex flex-col justify-center">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center text-primary flex-shrink-0">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-1">Direct Line</p>
                  <a className="text-2xl font-headline text-primary hover:underline" href="mailto:concierge@hotelcenter.pt">concierge@hotelcenter.pt</a>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-secondary-fixed rounded-full flex items-center justify-center text-on-secondary-fixed flex-shrink-0">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>chat_bubble</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-3">Instant Concierge</p>
                  <button className="flex items-center gap-3 bg-secondary-fixed text-on-secondary-fixed px-8 py-4 rounded-full font-bold transition-all hover:opacity-80">
                    Contact on WhatsApp
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center text-primary flex-shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-1">Our Atelier</p>
                  <p className="text-2xl font-headline text-on-surface leading-tight">Rua da Prata 120,<br />1100-415 Lisboa, Portugal</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="max-w-screen-2xl mx-auto px-6 md:px-12 mt-24">
          <div className="rounded-[20px] overflow-hidden h-[600px] bg-surface-container-low relative shadow-2xl shadow-primary/5">
            <div
              className="absolute inset-0 grayscale opacity-60"
              style={{
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCKW1lO3G4mKme4ARBAI7dA3BZ2xfdcjcFyAmDbT96QcAbdObrtPbH_IH0RUHof7-PpBVGzXNehGIlqwhIzLAeb_25hVcX8VyC7oo_djsGaYZKxTjGUXJ8FTRXx86yQ9xSw9v_Xs3Ej2afQ1zmSfKPkROkJn8Xl5Ii7uvR_NTxYrb9gt8UZTOO52rH3AaGUJs6eXlXPl98IJ-a8hanchoMRvVfHrpPEozO-55burWzeZnwO1T7mHRpahtevUX2Tnw8Z11E9n6cEyeGH')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="group relative">
                <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
                <div className="bg-primary text-primary-foreground p-5 rounded-full shadow-2xl relative z-10 transition-transform duration-500 group-hover:scale-110">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>push_pin</span>
                </div>
              </div>
            </div>
            <div className="absolute bottom-10 left-10 bg-white/90 backdrop-blur-md p-8 rounded-lg shadow-xl max-w-sm border border-white">
              <h4 className="font-headline text-3xl text-primary mb-2">Visit the Atelier</h4>
              <p className="text-sm text-on-surface-variant font-medium mb-4">Experience our collections in person. Private tours available by appointment only.</p>
              <a className="inline-flex items-center text-primary font-bold text-sm uppercase tracking-widest gap-2 hover:gap-4 transition-all" href="#">
                Get Directions
                <span className="material-symbols-outlined text-sm">north_east</span>
              </a>
            </div>
          </div>
        </section>

        {/* Trust Elements */}
        <section className="max-w-screen-xl mx-auto px-6 md:px-12 mt-32 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1 px-1 rounded-lg bg-surface-container-highest overflow-hidden">
            {[
              { icon: "architecture", title: "Bespoke Production", desc: "Every thread woven to your exact technical and aesthetic requirements." },
              { icon: "public", title: "Global Logistics", desc: "Seamless door-to-door shipping for hospitality projects in 60+ countries." },
              { icon: "support_agent", title: "Priority B2B Support", desc: "Dedicated account managers for trade professionals and hoteliers." },
            ].map((item) => (
              <div key={item.title} className="bg-surface p-12 flex flex-col items-center text-center space-y-4">
                <span className="material-symbols-outlined text-primary text-4xl">{item.icon}</span>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-on-surface-variant text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
