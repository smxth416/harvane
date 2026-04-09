import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ChevronDown,
  Send,
  Headphones,
  Clock,
  CreditCard,
  ShieldCheck,
  MessageCircle,
  Globe,
  Award,
  Lock,
} from "lucide-react";

const Quote = () => {
  return (
    <div className="bg-[#004AAD] text-white">
      <Navbar />

      <main>
        {/* Hero */}
        <header className="h-screen flex flex-col items-center justify-center text-center bg-[#004AAD]">
          <div className="site-container">
            <h1 className="font-headline text-5xl md:text-7xl text-[#06DB9A] tracking-tight mb-6">Request a Custom Quote</h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-light">
              Elevate your guest experience with bespoke textile solutions. Our concierge team is ready to curate a premium selection tailored to your property's unique aesthetic.
            </p>
            <div className="mt-10 animate-bounce">
              <ChevronDown className="w-8 h-8 text-[#06DB9A] mx-auto" />
            </div>
          </div>
        </header>

        {/* Form & Info */}
        <section className="min-h-screen flex items-center py-16 bg-[#004AAD]">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Form */}
            <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-10 hover:bg-white/10 transition-colors">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-widest text-[#06DB9A] font-bold px-1">Full Name</label>
                    <input className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 text-white placeholder:text-white/30 transition-all text-sm outline-none" placeholder="Julianne Moore" type="text" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-widest text-[#06DB9A] font-bold px-1">Email Address</label>
                    <input className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 text-white placeholder:text-white/30 transition-all text-sm outline-none" placeholder="concierge@hotelcenter.pt" type="email" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-widest text-[#06DB9A] font-bold px-1">Organization Name</label>
                    <input className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 text-white placeholder:text-white/30 transition-all text-sm outline-none" placeholder="Grand Belvedere Group" type="text" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-widest text-[#06DB9A] font-bold px-1">Project Type</label>
                    <select className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 text-white/70 transition-all text-sm outline-none cursor-pointer">
                      <option className="bg-[#004AAD]">Luxury Hotel</option>
                      <option className="bg-[#004AAD]">Boutique Resort</option>
                      <option className="bg-[#004AAD]">Serviced Living</option>
                      <option className="bg-[#004AAD]">Private Villa</option>
                      <option className="bg-[#004AAD]">Cruise Liners</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-[#06DB9A] font-bold px-1">Expected Quantity</label>
                  <input className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 text-white placeholder:text-white/30 transition-all text-sm outline-none" placeholder="e.g., 500 sets for standard king suites" type="text" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-[#06DB9A] font-bold px-1">Message &amp; Specifications</label>
                  <textarea className="w-full bg-white/10 border border-white/10 rounded-xl px-5 py-3 focus:ring-2 focus:ring-[#06DB9A]/20 text-white placeholder:text-white/30 transition-all text-sm resize-none outline-none" placeholder="Tell us about your thread count preferences, color palettes, or specific material requirements..." rows={4}></textarea>
                </div>
                <button className="w-full bg-[#06DB9A] text-[#004AAD] font-bold py-4 rounded-xl text-base hover:opacity-90 active:scale-[0.98] transition-all flex justify-center items-center gap-3 shadow-lg shadow-[#06DB9A]/10" type="submit">
                  Submit Request
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Right: Concierge */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Headphones className="w-20 h-20 text-white" />
                </div>
                <h3 className="font-headline text-2xl text-[#06DB9A] mb-6">Quote Concierge</h3>
                <div className="space-y-6">
                  {[
                    { icon: <Clock className="w-5 h-5" />, title: "Guaranteed Response", desc: "Formal proposal within 24 business hours.", iconClass: "text-[#06DB9A]", bgClass: "bg-[#06DB9A]/10" },
                    { icon: <CreditCard className="w-5 h-5" />, title: "Wholesale Tier Pricing", desc: "Exclusive discounts for high-volume orders.", iconClass: "text-white", bgClass: "bg-white/10" },
                    { icon: <ShieldCheck className="w-5 h-5" />, title: "Premium Support", desc: "Dedicated account management throughout your project.", iconClass: "text-[#06DB9A]", bgClass: "bg-[#06DB9A]/10" },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-3">
                      <div className={`${item.bgClass} p-2.5 rounded-full h-fit ${item.iconClass}`}>
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#06DB9A] text-sm mb-0.5">{item.title}</h4>
                        <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <hr className="my-6 border-white/10" />
                <div className="space-y-3">
                  <p className="text-white/60 text-sm text-center">Need an immediate answer?</p>
                  <button className="w-full flex items-center justify-center gap-3 bg-[#06DB9A] text-[#004AAD] font-bold py-3 px-6 rounded-full hover:opacity-90 transition-all text-sm">
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </button>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden h-48 shadow-lg group border border-white/10">
                <img alt="Luxury Bedding" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB31GYooE0aJPj6SeEpv8xL55Vk3FWHE_AHgh-YKME-_B46EJfYihgv63vs8QdlDxmyBBWagKyz8LGUiQOWJEvTmsczOJ8Z4HL6dC9qWaYaHLL92syaJ7PSRz_Hkk3-bFpqptXLwQd7B2D1IAPefA5gDRQUN1n6NvC_Nt8owlVN62cDEzTbew_oDJD1db4eKXQeGHP5I2s4tkReRlSQt9UvXp5CvLAQI5s-Mffz8E8yMC4TkbMV-PjpagBpvDmTLh5LuiSTsbUi3iQ5" />
              </div>
            </aside>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="h-screen flex items-center bg-[#004AAD]">
          <div className="site-container">
            <div className="bg-white/5 border border-white/10 rounded-2xl py-10 px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                {[
                  { icon: <Globe className="w-8 h-8" />, title: "Global Shipping", desc: "Seamless logistics to over 140 countries with duty-inclusive delivery." },
                  { icon: <Award className="w-8 h-8" />, title: "Quality Guarantee", desc: "Rigorous Swiss-standard quality audits before dispatch." },
                  { icon: <Lock className="w-8 h-8" />, title: "Secure B2B Transactions", desc: "End-to-end encrypted financial workflows." },
                ].map((item) => (
                  <div key={item.title} className="space-y-3">
                    <div className="text-[#06DB9A] flex justify-center">{item.icon}</div>
                    <h5 className="font-bold uppercase tracking-widest text-[#06DB9A] text-xs font-serif-display">{item.title}</h5>
                    <p className="text-white/70 text-sm px-4">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Quote;
