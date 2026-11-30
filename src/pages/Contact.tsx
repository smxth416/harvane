import { useState } from "react";
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Phone,
  Building2,
  Package,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Contact = () => {
  const { t } = useTranslation();

  const productRanges = [
    "Bed Linen & Bedding",
    "Towels & Bath Textiles",
    "Duvets & Pillows",
    "Mattress Protectors",
    "Curtains",
    "Additional Textiles",
    "Multiple Product Ranges",
    "General Wholesale Enquiry",
  ];

  const [selectedRange, setSelectedRange] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    sector: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white text-[#344252] overflow-x-hidden min-h-screen">
      <main>

        {/* ── HEADER BANNER ── */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#123B5D] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C49A55_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#C49A55]/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="site-container relative z-10 text-center max-w-4xl mx-auto space-y-4">
            <h1 className="font-roman font-medium text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              {t("contactPage.heading") || "Get in Touch"}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed font-light">
              {t("contactPage.text") || "Get in touch with Harvane to discuss wholesale products, repeat supply or a larger purchasing requirement."}
            </p>
          </div>
        </section>

        {/* ── CONTACT FORM & INFO SECTION ── */}
        <section className="py-20 md:py-28 bg-[#F7F5F0]">
          <div className="site-container">
            <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12">

              {/* Left Column: Form (7 cols) */}
              <div className="lg:col-span-7 p-8 md:p-12 lg:p-14">

                {isSubmitted ? (
                  <div className="py-12 px-6 text-center space-y-5 flex flex-col items-center justify-center h-full">
                    <div className="w-16 h-16 rounded-full bg-[#123B5D] flex items-center justify-center text-[#C49A55] shadow-lg">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="font-roman font-medium text-2xl md:text-3xl text-[#123B5D]">
                      Enquiry Received
                    </h3>
                    <p className="text-base text-[#344252] max-w-md mx-auto leading-relaxed">
                      {t("contactPage.successMessage") || "Thank you for contacting Harvane. Your enquiry has been received."}
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: "",
                          email: "",
                          phone: "",
                          company: "",
                          sector: "",
                          message: "",
                        });
                        setSelectedRange("");
                      }}
                      className="inline-flex items-center gap-2 bg-[#123B5D] text-white px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#0D2A42] transition-all"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div>
                      <h2 className="font-roman font-medium text-2xl md:text-3xl text-[#123B5D]">
                        Request a Quote
                      </h2>
                      <div className="w-8 h-px bg-[#C49A55] mt-3" />
                    </div>

                    <form className="space-y-3.5" onSubmit={handleSubmit}>

                      {/* Name & Company */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Full Name *"
                          required
                          className="w-full px-5 py-3.5 bg-[#F7F5F0] border border-transparent rounded-xl text-sm text-[#344252] placeholder:text-[#344252]/45 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/25 focus:border-[#C49A55]/40 transition-all font-normal"
                        />
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="Company / Organisation *"
                          required
                          className="w-full px-5 py-3.5 bg-[#F7F5F0] border border-transparent rounded-xl text-sm text-[#344252] placeholder:text-[#344252]/45 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/25 focus:border-[#C49A55]/40 transition-all font-normal"
                        />
                      </div>

                      {/* Email & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Email Address *"
                          required
                          className="w-full px-5 py-3.5 bg-[#F7F5F0] border border-transparent rounded-xl text-sm text-[#344252] placeholder:text-[#344252]/45 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/25 focus:border-[#C49A55]/40 transition-all font-normal"
                        />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Phone Number (optional)"
                          className="w-full px-5 py-3.5 bg-[#F7F5F0] border border-transparent rounded-xl text-sm text-[#344252] placeholder:text-[#344252]/45 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/25 focus:border-[#C49A55]/40 transition-all font-normal"
                        />
                      </div>

                      {/* Product Range — pill tag selector */}
                      <div>
                        <p className="text-xs text-[#344252]/50 mb-2.5 font-normal">Product Range of Interest</p>
                        <div className="flex flex-wrap gap-2">
                          {productRanges.map((range) => (
                            <button
                              key={range}
                              type="button"
                              onClick={() => setSelectedRange(selectedRange === range ? "" : range)}
                              className={`px-4 py-2 rounded-full text-xs font-normal transition-all duration-200 border ${
                                selectedRange === range
                                  ? "bg-[#123B5D] text-white border-[#123B5D]"
                                  : "bg-[#F7F5F0] text-[#344252]/70 border-transparent hover:border-[#123B5D]/30 hover:text-[#123B5D]"
                              }`}
                            >
                              {range}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Message */}
                      <textarea
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about the products, specifications and quantities you need..."
                        required
                        className="w-full px-5 py-3.5 bg-[#F7F5F0] border border-transparent rounded-xl text-sm text-[#344252] placeholder:text-[#344252]/45 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/25 focus:border-[#C49A55]/40 transition-all resize-none font-normal"
                      />

                      {/* Submit */}
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white py-4 px-6 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm"
                      >
                        {t("contactPage.formButton") || "Send Enquiry"}
                        <Send className="w-4 h-4 text-[#C49A55]" />
                      </button>

                    </form>
                  </div>
                )}

              </div>

              {/* Right Column: Info Panel (5 cols) */}
              <div className="lg:col-span-5 bg-[#123B5D] text-white p-8 md:p-12 lg:p-14 flex flex-col justify-between gap-10">

                {/* Top: Brand & intro */}
                <div className="space-y-6">
                  <div>
                    <p className="text-[11px] font-bold text-[#C49A55] tracking-[0.2em] uppercase mb-3">
                      Harvane Ltd
                    </p>
                    <h3 className="font-roman font-medium text-2xl md:text-3xl text-white leading-snug">
                      Wholesale Textile Enquiries
                    </h3>
                    <p className="text-sm text-white/70 mt-3 leading-relaxed font-normal max-w-xs">
                      Supplying practical, quality home and hospitality textiles to businesses, operators and organisations across the UK.
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-white/10" />

                  {/* Info Items */}
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4 text-[#C49A55]" />
                      </div>
                      <div>
                        <p className="text-sm font-roman font-medium text-white leading-tight">Distribution &amp; Service</p>
                        <p className="text-xs text-white/60 mt-0.5 font-normal">United Kingdom Nationwide Delivery</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Building2 className="w-4 h-4 text-[#C49A55]" />
                      </div>
                      <div>
                        <p className="text-sm font-roman font-medium text-white leading-tight">Wholesale Focus</p>
                        <p className="text-xs text-white/60 mt-0.5 font-normal">Hospitality, Care, Accommodation, Leisure &amp; Retail</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Package className="w-4 h-4 text-[#C49A55]" />
                      </div>
                      <div>
                        <p className="text-sm font-roman font-medium text-white leading-tight">Order Flexibility</p>
                        <p className="text-xs text-white/60 mt-0.5 font-normal">From replenishment orders to large commercial project specifications</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default Contact;
