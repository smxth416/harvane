import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import {
  ChevronDown,
  Send,
} from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-[#004AAD] text-white">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="min-h-[90vh] flex flex-col items-center justify-center text-center bg-[#004AAD] py-20">
          <div className="site-container">
            <ScrollTextEffect per="char" preset="fade" as="span" className="text-white/60 font-bold tracking-widest uppercase text-xs mb-6 block">
              Get in Touch
            </ScrollTextEffect>
            <ScrollTextEffect per="word" preset="blur" as="h1" className="text-5xl md:text-7xl font-serif-display text-white mb-6 tracking-tight">
              Contact Our Concierge
            </ScrollTextEffect>
            <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="max-w-2xl mx-auto text-base md:text-lg text-white/70 font-light leading-relaxed">
              Experience bespoke textile solutions tailored for the world's most discerning hospitality projects.
            </ScrollTextEffect>
            <div className="mt-10 animate-bounce">
              <ChevronDown className="w-8 h-8 text-white/60 mx-auto" />
            </div>
          </div>
        </section>

        {/* Contact Form Section - 50/50 Split with White Background */}
        <section className="h-screen flex items-center py-12 bg-[#004AAD]">
          <div className="site-container h-full flex items-center">
            {/* White Container with Rounded Corners */}
            <div className="bg-white rounded-[20px] overflow-hidden shadow-2xl w-full max-h-[85vh]">
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                
                {/* Left Side - Image Area (50%) */}
                <div className="relative h-[300px] lg:h-full">
                  <img 
                    src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80" 
                    alt="Premium hospitality textiles" 
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#004AAD]/10 to-transparent" />
                </div>

                {/* Right Side - Contact Form (50%) */}
                <div className="flex items-center justify-center p-8 lg:p-12 overflow-y-auto">
                  <div className="w-full max-w-lg">
                    <div className="mb-6">
                      <h2 className="font-serif-display text-2xl md:text-3xl text-[#004AAD] mb-2">
                        Let's Start a Conversation
                      </h2>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Share your project details and we'll get back to you within 24 hours.
                      </p>
                    </div>

                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">
                          Full Name
                        </label>
                        <input 
                          type="text" 
                          placeholder="Julian Vellum"
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">
                          Email Address
                        </label>
                        <input 
                          type="email" 
                          placeholder="concierge@hotelcenter.pt"
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                        />
                      </div>

                      {/* Company & Location */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700">
                            Company
                          </label>
                          <input 
                            type="text" 
                            placeholder="Grand Atelier"
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700">
                            Location
                          </label>
                          <input 
                            type="text" 
                            placeholder="Lisbon, PT"
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                          />
                        </div>
                      </div>

                      {/* Business Type */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">
                          Business Type
                        </label>
                        <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm cursor-pointer">
                          <option>Hotel / Resort</option>
                          <option>Boutique Property</option>
                          <option>Interior Designer</option>
                          <option>Property Developer</option>
                          <option>Spa / Wellness</option>
                          <option>Other</option>
                        </select>
                      </div>

                      {/* Message */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">
                          Project Details
                        </label>
                        <textarea 
                          rows={3}
                          placeholder="Tell us about your project vision and requirements..."
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all resize-none text-sm"
                        ></textarea>
                      </div>

                      {/* Submit Button */}
                      <button 
                        type="submit"
                        className="group w-full bg-[#004AAD] text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#003a8c] transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl mt-6"
                      >
                        Send Inquiry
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
