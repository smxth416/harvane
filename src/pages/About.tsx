import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import {
  Building2,
  Sparkles,
  Award,
  Globe,
  Heart,
  Shield,
  Leaf,
  TrendingUp,
  Users,
  Mail,
  Calendar,
  Rocket,
  Target,
} from "lucide-react";

// WhatsApp SVG icon
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const About = () => {
  const timelineData = [
    {
      year: "1984",
      title: "Foundation",
      description: "Hotel Center was established in Lisbon, Portugal, with a vision to revolutionize hospitality textiles across Europe.",
      icon: <Building2 className="w-6 h-6" />,
      color: "#06DB9A",
    },
    {
      year: "1995",
      title: "European Expansion",
      description: "Expanded operations to serve luxury hotels across Spain, France, and Italy, establishing our reputation for quality.",
      icon: <Globe className="w-6 h-6" />,
      color: "#06DB9A",
    },
    {
      year: "2005",
      title: "Innovation Award",
      description: "Received the European Textile Innovation Award for our sustainable manufacturing processes and eco-friendly materials.",
      icon: <Award className="w-6 h-6" />,
      color: "#06DB9A",
    },
    {
      year: "2012",
      title: "Global Network",
      description: "Launched our global logistics hub, enabling 24-48 hour delivery across Europe and partnerships with 500+ properties.",
      icon: <Rocket className="w-6 h-6" />,
      color: "#06DB9A",
    },
    {
      year: "2018",
      title: "Premium Collections",
      description: "Introduced our three-tier product range: Economy, Intermediate, and Premium, catering to every hospitality segment.",
      icon: <Sparkles className="w-6 h-6" />,
      color: "#06DB9A",
    },
    {
      year: "2024",
      title: "Future Forward",
      description: "Committed to 100% sustainable sourcing and carbon-neutral operations, leading the industry into a greener future.",
      icon: <Target className="w-6 h-6" />,
      color: "#06DB9A",
    },
  ];

  return (
    <div className="bg-[#004AAD] text-white">
      <main>
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col items-center justify-center text-center bg-[#004AAD] relative overflow-hidden py-20">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          
          <div className="site-container relative z-10">
            <ScrollTextEffect per="char" preset="fade" as="span" className="text-white/60 font-bold tracking-widest uppercase text-xs mb-6 block">
              About Hotel Center
            </ScrollTextEffect>
            <ScrollTextEffect per="word" preset="blur" as="h1" className="font-serif-display text-5xl md:text-7xl text-white tracking-tight leading-[1.1] mb-6">
              Heritage in Every Thread
            </ScrollTextEffect>
            <ScrollTextEffect per="word" preset="slide" delay={0.3} as="p" className="text-white/70 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed">
              Defining the atmosphere of the world's most prestigious interiors through bespoke textile engineering and timeless European craftsmanship.
            </ScrollTextEffect>
          </div>
        </section>

        {/* Company Story Section */}
        <section className="min-h-[85vh] flex items-center bg-[#004AAD] py-20">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <ScrollTextEffect per="char" preset="fade" as="span" className="uppercase tracking-widest text-white/60 font-bold text-xs block">
                  Our Story
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-5xl text-white leading-tight">
                  European Craftsmanship, Global Standard
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="text-white/70 leading-relaxed text-base">
                  Rooted in the rich tradition of textile weaving, Hotel Center represents the pinnacle of hospitality soft goods. Each collection is a dialogue between heritage techniques and the rigorous demands of modern global logistics.
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="slide" delay={0.3} as="p" className="text-white/70 leading-relaxed text-base">
                  We don't just supply linens; we curate the tactile environment that stays with your guests long after they check out.
                </ScrollTextEffect>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-4 bg-[#06DB9A]/10 rounded-2xl blur-2xl group-hover:bg-[#06DB9A]/20 transition-all duration-700" />
                <div className="relative h-[450px] overflow-hidden rounded-2xl border border-white/10">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    alt="Premium white cotton fabric" 
                    src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80" 
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Journey Section */}
        <section className="min-h-[95vh] flex items-center bg-[#004AAD] py-20 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          
          <div className="site-container relative z-10">
            <div className="text-center mb-16">
              <ScrollTextEffect per="char" preset="fade" as="span" className="text-white/60 font-bold tracking-widest uppercase text-xs mb-4 block">
                Our Journey
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-5xl text-white mb-4">
                40 Years of Excellence
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="text-white/60 text-base max-w-2xl mx-auto">
                From a small Lisbon workshop to a global leader in hospitality textiles
              </ScrollTextEffect>
            </div>

            <div className="relative max-w-5xl mx-auto">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-white/10 hidden lg:block" />
              
              <div className="space-y-12">
                {timelineData.map((item, index) => (
                  <div
                    key={item.year}
                    className={`relative flex items-center gap-8 ${
                      index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    } flex-col`}
                  >
                    {/* Content Card */}
                    <div className={`w-full lg:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} text-center`}>
                      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-500 hover:border-[#06DB9A]/30 group">
                        <div className="flex items-center gap-3 mb-3 justify-center lg:justify-start" style={{ flexDirection: index % 2 === 0 ? 'row-reverse' : 'row' }}>
                          <div className="w-10 h-10 rounded-full bg-[#06DB9A]/20 flex items-center justify-center text-[#06DB9A] group-hover:bg-[#06DB9A]/30 transition-all">
                            {item.icon}
                          </div>
                          <span className="font-serif-display text-2xl text-white">{item.year}</span>
                        </div>
                        <h3 className="font-serif-display text-xl text-white mb-2">{item.title}</h3>
                        <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>

                    {/* Center dot */}
                    <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-[#06DB9A] border-4 border-[#004AAD] z-10 shadow-lg shadow-[#06DB9A]/50" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="min-h-[85vh] flex items-center bg-[#004AAD] py-20">
          <div className="site-container">
            <div className="text-center mb-16">
              <ScrollTextEffect per="char" preset="fade" as="span" className="text-white/60 font-bold tracking-widest uppercase text-xs mb-4 block">
                Our Values
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-5xl text-white">
                What Drives Us
              </ScrollTextEffect>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Heart className="w-8 h-8" />,
                  title: "Guest-Centric Quality",
                  description: "Every thread is woven with the end user in mind, ensuring unparalleled comfort and lasting impressions.",
                },
                {
                  icon: <Shield className="w-8 h-8" />,
                  title: "Reliability & Trust",
                  description: "Four decades of consistent excellence, on-time delivery, and unwavering commitment to our partners.",
                },
                {
                  icon: <Leaf className="w-8 h-8" />,
                  title: "Sustainable Future",
                  description: "Leading the industry with eco-friendly materials and carbon-neutral operations for a better tomorrow.",
                },
              ].map((value, index) => (
                <div
                  key={value.title}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:border-[#06DB9A]/30 hover:-translate-y-2 group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#06DB9A]/10 flex items-center justify-center text-[#06DB9A] mb-6 group-hover:bg-[#06DB9A]/20 transition-all">
                    {value.icon}
                  </div>
                  <ScrollTextEffect per="char" preset="fade" delay={index * 0.1} as="h3" className="font-serif-display text-xl text-white mb-3">
                    {value.title}
                  </ScrollTextEffect>
                  <ScrollTextEffect per="word" preset="blur" delay={index * 0.1 + 0.2} as="p" className="text-white/60 text-sm leading-relaxed">
                    {value.description}
                  </ScrollTextEffect>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Metrics Section */}
        <section className="min-h-[85vh] flex items-center bg-[#004AAD] py-20">
          <div className="site-container">
            <div className="text-center mb-16">
              <ScrollTextEffect per="char" preset="fade" as="span" className="text-white/60 font-bold tracking-widest uppercase text-xs mb-4 block">
                By The Numbers
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-5xl text-white">
                Our Impact
              </ScrollTextEffect>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Calendar className="w-7 h-7" />,
                  number: "40+",
                  label: "Years of Excellence",
                  bg: "bg-white/10",
                  textColor: "text-white",
                },
                {
                  icon: <Users className="w-7 h-7" />,
                  number: "500+",
                  label: "Luxury Partnerships",
                  bg: "bg-[#06DB9A]",
                  textColor: "text-[#004AAD]",
                },
                {
                  icon: <Globe className="w-7 h-7" />,
                  number: "25+",
                  label: "Countries Served",
                  bg: "bg-[#06DB9A]/10",
                  textColor: "text-white",
                },
                {
                  icon: <TrendingUp className="w-7 h-7" />,
                  number: "100%",
                  label: "Sustainable Sourcing",
                  bg: "bg-white/5",
                  textColor: "text-white",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`${stat.bg} p-8 rounded-2xl flex flex-col justify-between h-56 hover:scale-105 transition-transform duration-500 border border-white/5`}
                >
                  <div className={`${stat.textColor} opacity-60`}>{stat.icon}</div>
                  <div>
                    <div className={`${stat.textColor} font-serif-display text-4xl mb-2`}>{stat.number}</div>
                    <p className={`${stat.textColor} opacity-70 font-medium text-xs uppercase tracking-wider`}>
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="min-h-[85vh] flex items-center bg-gradient-to-br from-[#004AAD] via-[#004AAD] to-[#06DB9A]/20 py-20 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-20 right-20 w-64 h-64 bg-[#06DB9A]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          
          <div className="site-container relative z-10">
            <div className="text-center max-w-3xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-12 md:p-16">
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-4xl md:text-5xl mb-6 text-white">
                Let's Elevate Your Brand
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="text-white/70 text-base md:text-lg mb-10 leading-relaxed">
                Partner with Hotel Center to redefine luxury through textiles. Experience the difference that 40 years of expertise can make.
              </ScrollTextEffect>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/351210000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#06DB9A] text-[#004AAD] font-bold text-sm uppercase tracking-wider hover:bg-[#05c589] transition-all duration-300 hover:scale-105"
                >
                  <WhatsAppIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  WhatsApp Concierge
                </a>
                <Link
                  to="/contact"
                  className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-[#004AAD] font-bold text-sm uppercase tracking-wider hover:bg-white/90 transition-all duration-300 hover:scale-105"
                >
                  <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Email Our Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
