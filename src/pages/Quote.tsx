import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import {
  ChevronDown,
  Send,
} from "lucide-react";

const Quote = () => {
  return (
    <div className="bg-[#004AAD] text-white">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="min-h-[90vh] flex flex-col items-center justify-center text-center bg-[#004AAD] py-20">
          <div className="site-container">
            <ScrollTextEffect per="char" preset="fade" as="span" className="text-white/60 font-bold tracking-widest uppercase text-xs mb-6 block">
              Custom Proposal
            </ScrollTextEffect>
            <ScrollTextEffect per="word" preset="blur" as="h1" className="text-5xl md:text-7xl font-serif-display text-white mb-6 tracking-tight">
              Request a Custom Quote
            </ScrollTextEffect>
            <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="max-w-2xl mx-auto text-base md:text-lg text-white/70 font-light leading-relaxed">
              Elevate your guest experience with bespoke textile solutions. Our concierge team is ready to curate a premium selection tailored to your property's unique aesthetic.
            </ScrollTextEffect>
            <div className="mt-10 animate-bounce">
              <ChevronDown className="w-8 h-8 text-white/60 mx-auto" />
            </div>
          </div>
        </section>

        {/* Quote Form Section - 50/50 Split with White Background */}
        <section className="h-screen flex items-center py-12 bg-[#004AAD]">
          <div className="site-container h-full flex items-center">
            {/* White Container with Rounded Corners */}
            <div className="bg-white rounded-[20px] overflow-hidden shadow-2xl w-full max-h-[85vh]">
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                
                {/* Left Side - Image Area (50%) */}
                <div className="relative h-[300px] lg:h-full">
                  <img 
                    src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80" 
                    alt="Luxury hotel textiles" 
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#004AAD]/10 to-transparent" />
                </div>

                {/* Right Side - Quote Form (50%) */}
                <div className="flex items-center justify-center p-8 lg:p-12 overflow-y-auto">
                  <div className="w-full max-w-lg">
                    <div className="mb-6">
                      <h2 className="font-serif-display text-2xl md:text-3xl text-[#004AAD] mb-2">
                        Get Your Custom Proposal
                      </h2>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Share your requirements and receive a detailed quote within 24 hours.
                      </p>
                    </div>

                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                      {/* Name & Email */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700">
                            Full Name
                          </label>
                          <input 
                            type="text" 
                            placeholder="Julianne Moore"
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700">
                            Email
                          </label>
                          <input 
                            type="email" 
                            placeholder="your@email.com"
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                          />
                        </div>
                      </div>

                      {/* Organization & Project Type */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700">
                            Organization
                          </label>
                          <input 
                            type="text" 
                            placeholder="Grand Belvedere"
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700">
                            Project Type
                          </label>
                          <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm cursor-pointer">
                            <option>Luxury Hotel</option>
                            <option>Boutique Resort</option>
                            <option>Serviced Living</option>
                            <option>Private Villa</option>
                            <option>Cruise Liners</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>

                      {/* Expected Quantity */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">
                          Expected Quantity
                        </label>
                        <input 
                          type="text" 
                          placeholder="e.g., 500 sets for standard king suites"
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all text-sm"
                        />
                      </div>

                      {/* Message & Specifications */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700">
                          Message & Specifications
                        </label>
                        <textarea 
                          rows={3}
                          placeholder="Tell us about your thread count preferences, color palettes, or specific material requirements..."
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#06DB9A] focus:border-transparent transition-all resize-none text-sm"
                        ></textarea>
                      </div>

                      {/* Submit Button */}
                      <button 
                        type="submit"
                        className="group w-full bg-[#004AAD] text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#003a8c] transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl mt-6"
                      >
                        Submit Request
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

export default Quote;
