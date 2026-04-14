import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";
import {
  ChevronDown,
  Send,
} from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Contact = () => {
  const { t } = useTranslation();

  const subjectKeys = [
    "enquiryProducts",
    "requestQuotation",
    "partnership",
    "bulkOrder",
    "productSamples",
    "general",
    "other",
  ];

  const [selectedSubjectKey, setSelectedSubjectKey] = useState("enquiryProducts");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    location: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedSubjectText = t(`contact.subjects.${selectedSubjectKey}`);

    // Format the message for WhatsApp
    const whatsappMessage = `
${t("contact.whatsappMessage.header")}

${t("contact.whatsappMessage.name")} ${formData.fullName}
${t("contact.whatsappMessage.email")} ${formData.email}
${t("contact.whatsappMessage.subject")} ${selectedSubjectText}
${t("contact.whatsappMessage.company")} ${formData.company}
${t("contact.whatsappMessage.location")} ${formData.location}

${t("contact.whatsappMessage.message")}
${formData.message}
    `.trim();

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/351926679237?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-[#004AAD] text-white">

      <main className="bg-[#F5F5F5]">
        {/* Contact Form Section */}
        <section className="pt-24 md:pt-32 lg:pt-20 lg:min-h-screen flex items-center bg-[#F5F5F5] pb-20 md:pb-32">
          <div className="site-container w-full h-full lg:max-h-[75vh] xl:max-h-[700px] flex items-center justify-center lg:mt-10">
            {/* White Container with Rounded Corners */}
            <div className="bg-white rounded-[32px] overflow-hidden shadow-2xl w-full max-w-5xl flex flex-col lg:flex-row h-full lg:h-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 w-full">

                {/* Left Side - Map Area (Stays on top in mobile, hidden or resized in tablet if needed, but here it stays) */}
                <div className="relative min-h-[300px] md:min-h-[400px] lg:min-h-full w-full grayscale-[50%] hover:grayscale-0 transition-all duration-700">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.0847847847847!2d-9.135!3d38.7333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19338f0e0e0e0e%3A0x0!2sAvenida%20Almirante%20Reis%20136A%2C%201150-023%20Lisboa%2C%20Portugal!5e0!3m2!1sen!2spt!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Hotel Center Location"
                    className="absolute inset-0 w-full h-full"
                  />
                </div>

                {/* Right Side - Contact Form */}
                <div className="flex items-center justify-center p-8 md:p-12 lg:p-16 bg-white overflow-y-auto lg:max-h-[min(90vh,900px)] custom-scrollbar shrink-0">
                  <div className="w-full max-w-lg">
                    <div className="mb-8">
                      <h2 className="font-serif-display text-3xl md:text-4xl text-[#004AAD] mb-3 tracking-tight">
                        {t("contact.heading")}
                      </h2>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                          {t("contact.fullName")} <span className="text-[#06DB9A]">{t("contact.required")}</span>
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Julian Vellum"
                          required
                          className="w-full px-4 py-3 bg-gray-50/50 border border-gray-100 rounded-2xl text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#06DB9A]/20 focus:border-[#06DB9A] transition-all text-sm"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                          {t("contact.email")} <span className="text-[#06DB9A]">{t("contact.required")}</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="concierge@hotelcenter.pt"
                          required
                          className="w-full px-4 py-3 bg-gray-50/50 border border-gray-100 rounded-2xl text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#06DB9A]/20 focus:border-[#06DB9A] transition-all text-sm"
                        />
                      </div>

                      {/* Subject */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                          {t("contact.subject")} <span className="text-[#06DB9A]">{t("contact.required")}</span>
                        </label>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              type="button"
                              className="w-full px-4 py-3 bg-gray-50/50 border border-gray-100 rounded-2xl text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#06DB9A]/20 focus:border-[#06DB9A] transition-all text-sm text-left flex items-center justify-between"
                            >
                              <span>{t(`contact.subjects.${selectedSubjectKey}`)}</span>
                              <ChevronDown className="w-4 h-4 text-gray-400 transition-transform duration-300 flex-shrink-0" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="start"
                            className="w-[var(--radix-dropdown-menu-trigger-width)] bg-white border border-gray-100 rounded-[24px] shadow-2xl p-2 z-[100] animate-in fade-in zoom-in-95 duration-200"
                          >
                            <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                              {subjectKeys.map((key) => (
                                <DropdownMenuItem
                                  key={key}
                                  onClick={() => setSelectedSubjectKey(key)}
                                  className={`px-5 py-3 rounded-[16px] text-sm transition-all cursor-pointer outline-none focus:bg-gray-50 mb-1 last:mb-0 data-[highlighted]:bg-gray-100 data-[highlighted]:text-[#004AAD] ${selectedSubjectKey === key
                                      ? 'bg-[#06DB9A]/10 text-[#004AAD] font-bold'
                                      : 'text-gray-600'
                                    }`}
                                >
                                  {t(`contact.subjects.${key}`)}
                                </DropdownMenuItem>
                              ))}
                            </div>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Company & Location */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="block text-xs font-bold text-gray-700">
                            {t("contact.company")}
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="Grand Atelier"
                            className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-xs font-bold text-gray-700">
                            {t("contact.location")}
                          </label>
                          <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleInputChange}
                            placeholder="Lisbon, PT"
                            className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-gray-700">
                          {t("contact.projectDetails")} <span className="text-red-500">{t("contact.required")}</span>
                        </label>
                        <textarea
                          rows={3}
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder={t("contact.messagePlaceholder")}
                          required
                          className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all resize-none text-sm"
                        ></textarea>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="group w-full bg-[#004AAD] text-white px-6 py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#003a8c] transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl mt-5"
                      >
                        {t("contact.sendInquiry")}
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </form>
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
