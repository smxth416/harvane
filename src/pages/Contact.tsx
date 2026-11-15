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

  const [selectedRange, setSelectedRange] = useState("Bed Linen & Bedding");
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
            <span className="inline-block px-4 py-1.5 rounded-md bg-white/10 text-[#C49A55] text-[11px] font-bold tracking-[0.25em] uppercase border border-white/10">
              Wholesale Enquiries
            </span>

            <h1 className="font-roman font-medium text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              {t("contactPage.heading") || "How Can We Help?"}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed font-light">
              {t("contactPage.text") || "Get in touch with Harvane to discuss wholesale products, repeat supply or a larger purchasing requirement. Share a few details about your business and what you are looking for, and we will follow up."}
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
                      }}
                      className="inline-flex items-center gap-2 bg-[#123B5D] text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[#0D2A42] transition-all"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-roman font-medium text-2xl md:text-3xl text-[#123B5D]">
                        Request a Quote
                      </h2>
                      <p className="text-xs text-[#344252]/80 mt-1">
                        Fill in the details below and our team will get in touch with relevant product specifications.
                      </p>
                    </div>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                      
                      {/* Name & Company */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-[#123B5D] uppercase tracking-wider">
                            Full Name <span className="text-[#C49A55]">*</span>
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="e.g. Sarah Jenkins"
                            required
                            className="w-full px-4 py-3 bg-[#F7F5F0] border border-gray-200 rounded-lg text-sm text-[#344252] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/30 focus:border-[#123B5D] transition-all"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-[#123B5D] uppercase tracking-wider">
                            Company / Organisation <span className="text-[#C49A55]">*</span>
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="e.g. Apex Hospitality Group"
                            required
                            className="w-full px-4 py-3 bg-[#F7F5F0] border border-gray-200 rounded-lg text-sm text-[#344252] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/30 focus:border-[#123B5D] transition-all"
                          />
                        </div>
                      </div>

                      {/* Email & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-[#123B5D] uppercase tracking-wider">
                            Email Address <span className="text-[#C49A55]">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="sarah@example.co.uk"
                            required
                            className="w-full px-4 py-3 bg-[#F7F5F0] border border-gray-200 rounded-lg text-sm text-[#344252] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/30 focus:border-[#123B5D] transition-all"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-[#123B5D] uppercase tracking-wider">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="e.g. +44 20 1234 5678"
                            className="w-full px-4 py-3 bg-[#F7F5F0] border border-gray-200 rounded-lg text-sm text-[#344252] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/30 focus:border-[#123B5D] transition-all"
                          />
                        </div>
                      </div>

                      {/* Product Range Dropdown */}
                      <div className="space-y-1">
                        <label className="block text-[11px] font-bold text-[#123B5D] uppercase tracking-wider">
                          Product Range of Interest
                        </label>
                        <select
                          value={selectedRange}
                          onChange={(e) => setSelectedRange(e.target.value)}
                          className="w-full px-4 py-3 bg-[#F7F5F0] border border-gray-200 rounded-lg text-sm text-[#344252] focus:outline-none focus:ring-2 focus:ring-[#C49A55]/30 focus:border-[#123B5D] transition-all"
                        >
                          {productRanges.map((range) => (
                            <option key={range} value={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Message */}
                      <div className="space-y-1">
                        <label className="block text-[11px] font-bold text-[#123B5D] uppercase tracking-wider">
                          Enquiry Details / Quantities <span className="text-[#C49A55]">*</span>
                        </label>
                        <textarea
                          rows={4}
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder={t("contactPage.messagePlaceholder") || "Tell us about the products, specifications and quantities you need..."}
                          required
                          className="w-full px-4 py-3 bg-[#F7F5F0] border border-gray-200 rounded-lg text-sm text-[#344252] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C49A55]/30 focus:border-[#123B5D] transition-all resize-none"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white py-3.5 px-6 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm mt-2"
                      >
                        {t("contactPage.formButton") || "Send Enquiry"}
                        <Send className="w-4 h-4 text-[#C49A55]" />
                      </button>

                    </form>
                  </div>
                )}

              </div>

              {/* Right Column: Contact Information (5 cols) */}
              <div className="lg:col-span-5 bg-[#123B5D] text-white p-8 md:p-12 lg:p-14 flex flex-col justify-between space-y-8">
                
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-bold text-[#C49A55] tracking-[0.25em] uppercase block mb-2">
                      Harvane Ltd
                    </span>
                    <h3 className="font-roman font-medium text-2xl text-white">
                      Wholesale Textile Enquiries
                    </h3>
                    <p className="text-xs text-white/75 mt-2 leading-relaxed">
                      Supplying practical, quality home and hospitality textiles to businesses, operators and organisations across the UK.
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="flex items-start gap-3 text-xs text-white/80">
                      <MapPin className="w-5 h-5 text-[#C49A55] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-white">Distribution & Service</p>
                        <p>United Kingdom Nationwide Delivery</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-xs text-white/80">
                      <Building2 className="w-5 h-5 text-[#C49A55] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-white">Wholesale Focus</p>
                        <p>Hospitality, Care, Accommodation, Leisure & Retail</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 text-xs text-white/80">
                      <Package className="w-5 h-5 text-[#C49A55] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-white">Order Flexibility</p>
                        <p>From replenishment orders to large commercial project specifications</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* UK Map Preview Box */}
                <div className="rounded-lg overflow-hidden border border-white/10 bg-white/5 p-5 relative">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#C49A55] animate-pulse" />
                    <p className="text-[11px] font-bold text-white uppercase tracking-wider">United Kingdom Wholesale</p>
                  </div>
                  <p className="text-[11px] text-white/70 leading-relaxed font-light">
                    We welcome enquiries from independent operators, facilities managers and procurement teams across England, Scotland, Wales and Northern Ireland.
                  </p>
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
