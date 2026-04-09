import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ChevronDown,
  Mail,
  MessageCircle,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  MapPinned,
  Compass,
  Globe,
  HeadphonesIcon,
} from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-[#004AAD] text-white">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="h-screen flex flex-col items-center justify-center text-center bg-[#004AAD]">
          <div className="site-container">
            <h1 className="text-5xl md:text-8xl font-headline text-[#06DB9A] mb-6 tracking-tight">Contact Our Concierge</h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 font-light leading-relaxed">
              Experience bespoke textile solutions tailored for the world's most discerning hospitality projects.
            </p>
            <div className="mt-10 animate-bounce">
              <ChevronDown className="w-8 h-8 text-[#06DB9A] mx-auto" />
            </div>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="min-h-screen flex items-center py-16 bg-[#004AAD]">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-14 items-stretch">
            {/* Left: Form */}
            <div className="lg:col-span-7">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-[#06DB9A] ml-3">Full Name</label>
                    <input className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 transition-all placeholder:text-white/30 text-sm text-white outline-none" placeholder="Julian Vellum" type="text" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-[#06DB9A] ml-3">Company Name</label>
                    <input className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 transition-all placeholder:text-white/30 text-sm text-white outline-none" placeholder="Grand Atelier" type="text" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-[#06DB9A] ml-3">Business Type</label>
                    <select className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 transition-all text-white/70 text-sm outline-none cursor-pointer">
                      <option className="bg-[#004AAD]">Hotel</option>
                      <option className="bg-[#004AAD]">Boutique</option>
                      <option className="bg-[#004AAD]">Designer</option>
                      <option className="bg-[#004AAD]">Developer</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-[#06DB9A] ml-3">Project Location</label>
                    <input className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 transition-all placeholder:text-white/30 text-sm text-white outline-none" placeholder="e.g. Lisbon, PT" type="text" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-[#06DB9A] ml-3">Email Address</label>
                  <input className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 transition-all placeholder:text-white/30 text-sm text-white outline-none" placeholder="concierge@hotelcenter.pt" type="email" />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-[#06DB9A] ml-3">Message</label>
                  <textarea className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 transition-all placeholder:text-white/30 resize-none text-sm text-white outline-none" placeholder="Describe your project vision..." rows={4}></textarea>
                </div>
                <div className="pt-2">
                  <button className="bg-[#06DB9A] text-[#004AAD] w-full md:w-auto px-10 py-4 rounded-full font-bold text-base hover:opacity-90 transition-all shadow-lg shadow-[#06DB9A]/20" type="submit">
                    Send Inquiry
                  </button>
                </div>
              </form>
            </div>

            {/* Right: Details */}
            <div className="lg:col-span-5 flex flex-col space-y-8">
              <div className="relative h-48 rounded-xl overflow-hidden group flex-shrink-0 border border-white/10">
                <img alt="Luxury textiles" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKSw44wY51GkzLEfIAxb9PHpcZT9DsijoSDnDmsK6fNayxdhX1VZoOatpuGq4LOcBZeTfS5a8hPCDA3iA6nEOOaq-ojIiLGeJ1by6xGC8p2Mc8YY6VQ0pGBlImWu7A00rOqZwhEZ2Am824zBDBmtOETxrfnVNhf9zKRqwR3Rz_ZTJGPwggEUpAmkpX8Wm9X7ienDrgM2TurRaaajyQ8saleS_eHyj5MlaK8B9ERJwWXfIjjTuU9WSOGphEiqokfMHUjp8twS-Ynhcj" />
                <div className="absolute inset-0 bg-[#004AAD]/20"></div>
              </div>
              <div className="space-y-8 flex-grow flex flex-col justify-center">
                <div className="flex items-start gap-5">
                  <div className="w-10 h-10 bg-[#06DB9A]/10 rounded-full flex items-center justify-center text-[#06DB9A] flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#06DB9A]/80 mb-1">Direct Line</p>
                    <a className="text-xl font-headline text-[#06DB9A] hover:underline" href="mailto:concierge@hotelcenter.pt">concierge@hotelcenter.pt</a>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-10 h-10 bg-[#06DB9A] rounded-full flex items-center justify-center text-[#004AAD] flex-shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#06DB9A]/80 mb-2">Instant Concierge</p>
                    <button className="flex items-center gap-3 bg-[#06DB9A] text-[#004AAD] px-6 py-3 rounded-full font-bold text-sm transition-all hover:opacity-90">
                      Contact on WhatsApp
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-10 h-10 bg-[#06DB9A]/10 rounded-full flex items-center justify-center text-[#06DB9A] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#06DB9A]/80 mb-1">Our Atelier</p>
                    <p className="text-xl font-headline text-white leading-tight">Rua da Prata 120,<br />1100-415 Lisboa, Portugal</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="h-screen flex items-center bg-[#004AAD]">
          <div className="site-container">
            <div className="w-full rounded-2xl overflow-hidden h-[70vh] bg-white/5 relative shadow-xl border border-white/10">
              <div
                className="absolute inset-0 grayscale opacity-40 hover:opacity-60 transition-opacity duration-700"
                style={{
                  backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCKW1lO3G4mKme4ARBAI7dA3BZ2xfdcjcFyAmDbT96QcAbdObrtPbH_IH0RUHof7-PpBVGzXNehGIlqwhIzLAeb_25hVcX8VyC7oo_djsGaYZKxTjGUXJ8FTRXx86yQ9xSw9v_Xs3Ej2afQ1zmSfKPkROkJn8Xl5Ii7uvR_NTxYrb9gt8UZTOO52rH3AaGUJs6eXlXPl98IJ-a8hanchoMRvVfHrpPEozO-55burWzeZnwO1T7mHRpahtevUX2Tnw8Z11E9n6cEyeGH')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              ></div>
              <div className="absolute inset-0 flex items-center justify-center text-[#06DB9A]">
                <div className="group relative">
                  <div className="absolute -inset-4 bg-[#06DB9A]/20 rounded-full blur-xl animate-pulse"></div>
                  <div className="bg-[#06DB9A] text-[#004AAD] p-4 rounded-full shadow-2xl relative z-10 transition-transform duration-500 group-hover:scale-110">
                    <MapPinned className="w-7 h-7" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-8 left-8 bg-[#004AAD]/90 backdrop-blur-md p-6 rounded-xl shadow-xl max-w-sm border border-white/10">
                <h4 className="font-headline text-2xl text-[#06DB9A] mb-2">Visit the Atelier</h4>
                <p className="text-sm text-white/70 font-medium mb-3">Experience our collections in person. Private tours by appointment.</p>
                <a className="inline-flex items-center text-[#06DB9A] font-bold text-sm uppercase tracking-widest gap-2 hover:gap-4 transition-all" href="#">
                  Get Directions
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Elements */}
        <section className="h-screen flex items-center bg-[#004AAD]">
          <div className="site-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1 rounded-2xl bg-white/10 overflow-hidden border border-white/10">
              {[
                { icon: <Compass className="w-7 h-7" />, title: "Bespoke Production", desc: "Every thread woven to your exact technical and aesthetic requirements." },
                { icon: <Globe className="w-7 h-7" />, title: "Global Logistics", desc: "Seamless door-to-door shipping for hospitality projects in 60+ countries." },
                { icon: <HeadphonesIcon className="w-7 h-7" />, title: "Priority B2B Support", desc: "Dedicated account managers for trade professionals and hoteliers." },
              ].map((item) => (
                <div key={item.title} className="bg-[#004AAD] p-10 flex flex-col items-center text-center space-y-3 hover:bg-white/5 transition-colors">
                  <div className="text-[#06DB9A]">{item.icon}</div>
                  <h3 className="font-bold text-base text-white">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
