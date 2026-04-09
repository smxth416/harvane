import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Quote = () => {
  return (
    <div className="bg-surface text-on-surface font-body">
      <Navbar />

      <main>
        {/* Hero Section */}
        <header className="h-screen w-full flex flex-col items-center justify-center text-center px-6 bg-surface-container-lowest">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-noto text-5xl md:text-7xl text-primary tracking-tight mb-6">Request a Custom Quote</h1>
            <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              Elevate your guest experience with bespoke textile solutions. Our concierge team is ready to curate a premium selection tailored to your property's unique aesthetic.
            </p>
            <div className="mt-10 animate-bounce">
              <span className="material-symbols-outlined text-3xl text-primary">expand_more</span>
            </div>
          </div>
        </header>

        {/* Main Form & Info Section */}
        <section className="min-h-screen flex items-center py-16 px-6">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Form */}
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg p-6 md:p-10">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant px-1">Full Name</label>
                    <input className="w-full bg-surface-container-low border-none rounded-lg px-5 py-3 focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline/50 transition-all text-sm" placeholder="Julianne Moore" type="text" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant px-1">Email Address</label>
                    <input className="w-full bg-surface-container-low border-none rounded-lg px-5 py-3 focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline/50 transition-all text-sm" placeholder="concierge@hotelcenter.pt" type="email" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant px-1">Organization Name</label>
                    <input className="w-full bg-surface-container-low border-none rounded-lg px-5 py-3 focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline/50 transition-all text-sm" placeholder="Grand Belvedere Group" type="text" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant px-1">Project Type</label>
                    <select className="w-full bg-surface-container-low border-none rounded-lg px-5 py-3 focus:ring-2 focus:ring-primary text-on-surface cursor-pointer transition-all text-sm">
                      <option>Luxury Hotel</option>
                      <option>Boutique Resort</option>
                      <option>Serviced Living</option>
                      <option>Private Villa</option>
                      <option>Cruise Liners</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant px-1">Expected Quantity</label>
                  <input className="w-full bg-surface-container-low border-none rounded-lg px-5 py-3 focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline/50 transition-all text-sm" placeholder="e.g., 500 sets for standard king suites" type="text" />
                </div>
                <div className="space-y-1.5">
                  <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant px-1">Message &amp; Specifications</label>
                  <textarea className="w-full bg-surface-container-low border-none rounded-lg px-5 py-3 focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline/50 transition-all text-sm" placeholder="Tell us about your thread count preferences, color palettes, or specific material requirements..." rows={4}></textarea>
                </div>
                <button className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-lg text-base hover:brightness-110 active:scale-[0.98] transition-all flex justify-center items-center gap-3" type="submit">
                  Submit Request
                  <span className="material-symbols-outlined">send</span>
                </button>
              </form>
            </div>

            {/* Right Column: Quote Concierge */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-surface-container-low rounded-lg p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                  <span className="material-symbols-outlined text-[72px]">support_agent</span>
                </div>
                <h3 className="font-noto text-2xl text-primary mb-6">Quote Concierge</h3>
                <div className="space-y-6">
                  {[
                    { icon: "schedule", title: "Guaranteed Response", desc: "Formal proposal within 24 business hours.", bgClass: "bg-primary/10", iconClass: "text-primary" },
                    { icon: "payments", title: "Wholesale Tier Pricing", desc: "Exclusive discounts for high-volume orders.", bgClass: "bg-secondary-fixed/30", iconClass: "text-secondary" },
                    { icon: "verified_user", title: "Premium Support", desc: "Dedicated account management throughout your project.", bgClass: "bg-primary/10", iconClass: "text-primary" },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-3">
                      <div className={`${item.bgClass} p-2.5 rounded-full h-fit`}>
                        <span className={`material-symbols-outlined ${item.iconClass} text-xl`}>{item.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-on-surface text-sm mb-0.5">{item.title}</h4>
                        <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <hr className="my-6 border-outline-variant/30" />
                <div className="space-y-3">
                  <p className="text-on-surface-variant text-sm text-center">Need an immediate answer?</p>
                  <a className="flex items-center justify-center gap-3 bg-secondary-fixed text-on-secondary-fixed font-bold py-3 px-6 rounded-full hover:brightness-105 transition-all text-sm" href="#">
                    <span className="material-symbols-outlined text-lg">chat</span>
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden h-48 shadow-lg group">
                <img alt="Luxury Bedding" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB31GYooE0aJPj6SeEpv8xL55Vk3FWHE_AHgh-YKME-_B46EJfYihgv63vs8QdlDxmyBBWagKyz8LGUiQOWJEvTmsczOJ8Z4HL6dC9qWaYaHLL92syaJ7PSRz_Hkk3-bFpqptXLwQd7B2D1IAPefA5gDRQUN1n6NvC_Nt8owlVN62cDEzTbew_oDJD1db4eKXQeGHP5I2s4tkReRlSQt9UvXp5CvLAQI5s-Mffz8E8yMC4TkbMV-PjpagBpvDmTLh5LuiSTsbUi3iQ5" />
              </div>
            </aside>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="h-screen flex items-center px-6">
          <div className="max-w-7xl mx-auto w-full">
            <div className="bg-surface-container-high rounded-lg py-10 px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                {[
                  { icon: "public", title: "Global Shipping", desc: "Seamless logistics to over 140 countries with duty-inclusive delivery." },
                  { icon: "workspace_premium", title: "Quality Guarantee", desc: "Rigorous Swiss-standard quality audits before dispatch." },
                  { icon: "shield_with_heart", title: "Secure B2B Transactions", desc: "End-to-end encrypted financial workflows." },
                ].map((item) => (
                  <div key={item.title} className="space-y-3">
                    <span className="material-symbols-outlined text-3xl text-primary">{item.icon}</span>
                    <h5 className="font-bold uppercase tracking-widest text-xs">{item.title}</h5>
                    <p className="text-on-surface-variant text-sm px-4">{item.desc}</p>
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
