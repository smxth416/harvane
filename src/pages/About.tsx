import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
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
  Wind,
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
  const { t } = useTranslation();

  const timelineYears = ["1984", "1995", "2005", "2012", "2018", "2024"] as const;
  const timelineIcons: Record<string, JSX.Element> = {
    "1984": <Building2 className="w-6 h-6" />,
    "1995": <Globe className="w-6 h-6" />,
    "2005": <Award className="w-6 h-6" />,
    "2012": <Rocket className="w-6 h-6" />,
    "2018": <Sparkles className="w-6 h-6" />,
    "2024": <Target className="w-6 h-6" />,
  };

  const timelineData = timelineYears.map((year) => ({
    year,
    title: t(`about.timeline.${year}.title`),
    description: t(`about.timeline.${year}.desc`),
    icon: timelineIcons[year],
    color: "#06DB9A",
  }));

  return (
    <div className="bg-[#004AAD] text-white">
      <main>
        {/* Hero Section — "Our Why" (Minimalist & Centered) */}
        <section className="h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-[#004AAD] relative px-6 text-center">
          <div className="relative z-10 max-w-3xl w-full flex flex-col items-center gap-6 md:gap-8">
            {/* Unique Illustrative Icon — Wind to symbolize softness/fabric */}
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#06DB9A]/5 flex items-center justify-center border border-[#06DB9A]/15 mb-2 md:mb-4 relative group">
              <div className="absolute inset-0 rounded-full bg-[#06DB9A]/5 animate-ping opacity-20" />
              <Wind className="w-6 h-6 md:w-8 md:h-8 text-[#06DB9A] relative z-10" />
            </div>

            <div className="space-y-3 md:space-y-4">
              <span className="text-[#06DB9A] font-bold tracking-[0.4em] uppercase text-[9px] md:text-[10px] block">
                {t("about.label")}
              </span>
              <h1 className="font-serif-display text-[2.5rem] md:text-[5rem] xl:text-[6rem] leading-[1.1] md:leading-[1] tracking-tight text-white uppercase italic">
                Our Why
              </h1>
            </div>

            <div className="w-12 md:w-16 h-[1px] bg-white/20 mx-auto" />
            
            <p className="text-[15px] md:text-[21px] text-white/90 leading-relaxed font-light font-sans max-w-2xl px-2 md:px-4">
              {t("about.heroDesc")}
            </p>
          </div>
        </section>

        {/* Company Story Section */}
        <section className="min-h-screen lg:min-h-[85vh] flex items-center bg-white py-20 md:py-32 whitespace-normal">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6 text-center lg:text-left">
                <ScrollTextEffect per="char" preset="fade" as="span" className="uppercase tracking-widest text-[#06DB9A] font-bold text-[10px] md:text-xs block">
                  {t("about.storyLabel")}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-3xl md:text-5xl text-[#004AAD] leading-tight">
                  {t("about.storyHeading")}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="text-gray-600 leading-relaxed text-[15px] md:text-base max-w-xl mx-auto lg:mx-0">
                  {t("about.storyP1")}
                </ScrollTextEffect>
                <ScrollTextEffect per="word" preset="slide" delay={0.3} as="p" className="text-gray-600 leading-relaxed text-[15px] md:text-base max-w-xl mx-auto lg:mx-0">
                  {t("about.storyP2")}
                </ScrollTextEffect>
              </div>

              <div className="relative group max-w-md mx-auto lg:max-w-none w-full">
                <div className="relative aspect-[4/3] lg:h-[450px] overflow-hidden rounded-2xl border border-gray-100">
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
        <section className="min-h-screen flex items-center bg-[#F5F5F5] py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #004AAD 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

          <div className="site-container relative z-10">
            <div className="text-center mb-12 md:mb-20 px-4">
              <ScrollTextEffect per="char" preset="fade" as="span" className="text-[#06DB9A] font-bold tracking-widest uppercase text-[10px] md:text-xs mb-4 block">
                {t("about.journeyLabel")}
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-3xl md:text-5xl text-[#004AAD] mb-4">
                {t("about.journeyHeading")}
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto font-light">
                {t("about.journeyDesc")}
              </ScrollTextEffect>
            </div>

            <div className="relative max-w-5xl mx-auto px-4 md:px-0">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-[#004AAD]/10 hidden lg:block" />

              <div className="space-y-8 md:space-y-16">
                {timelineData.map((item, index) => (
                  <div
                    key={item.year}
                    className={`relative flex items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                      } flex-col`}
                  >
                    <div className={`w-full lg:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'lg:text-right text-center' : 'lg:text-left text-center'}`}>
                      <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-all duration-500 hover:border-[#06DB9A]/30 group">
                        <div className={`flex items-center gap-4 mb-4 justify-center ${index % 2 === 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#06DB9A]/10 flex items-center justify-center text-[#06DB9A] group-hover:bg-[#06DB9A]/20 transition-all border border-[#06DB9A]/20">
                            {item.icon}
                          </div>
                          <span className="font-serif-display text-2xl md:text-3xl text-[#004AAD]">{item.year}</span>
                        </div>
                        <h3 className="font-serif-display text-xl md:text-2xl text-[#004AAD] mb-3 tracking-tight">{item.title}</h3>
                        <p className="text-gray-600 text-[13px] md:text-sm leading-relaxed font-light">{item.description}</p>
                      </div>
                    </div>
                    <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-[#06DB9A] border-4 border-white z-10" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="min-h-screen lg:min-h-[85vh] flex items-center bg-white py-20 px-4">
          <div className="site-container">
            <div className="text-center mb-12 md:mb-16">
              <span className="text-[#06DB9A] font-bold tracking-widest uppercase text-[10px] md:text-xs mb-4 block">
                {t("about.valuesLabel")}
              </span>
              <h2 className="font-serif-display text-3xl md:text-5xl text-[#004AAD]">
                {t("about.valuesHeading")}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                { icon: <Heart className="w-6 h-6 md:w-8 md:h-8" />, title: t("about.guestCentric"), description: t("about.guestCentricDesc") },
                { icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />, title: t("about.reliability"), description: t("about.reliabilityDesc") },
                { icon: <Leaf className="w-6 h-6 md:w-8 md:h-8" />, title: t("about.sustainable"), description: t("about.sustainableDesc") },
              ].map((value) => (
                <div key={value.title} className="bg-[#F5F5F5] border border-transparent hover:border-gray-200 rounded-2xl p-8 hover:bg-white hover:shadow-lg transition-all duration-500 hover:border-[#06DB9A]/30 flex flex-col items-center text-center group">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#06DB9A]/10 flex items-center justify-center text-[#06DB9A] mb-6 group-hover:bg-[#06DB9A]/20 transition-all border border-[#06DB9A]/10">
                    {value.icon}
                  </div>
                  <h3 className="font-serif-display text-lg md:text-xl text-[#004AAD] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-light">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Metrics Section */}
        <section className="min-h-screen lg:min-h-[85vh] flex items-center bg-[#F5F5F5] py-20 px-4">
          <div className="site-container">
            <div className="text-center mb-12 md:mb-16">
              <ScrollTextEffect per="char" preset="fade" as="span" className="text-[#06DB9A] font-bold tracking-widest uppercase text-[10px] md:text-xs mb-4 block">
                {t("about.metricsLabel")}
              </ScrollTextEffect>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-3xl md:text-5xl text-[#004AAD]">
                {t("about.metricsHeading")}
              </ScrollTextEffect>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                { icon: <Calendar className="w-6 h-6" />, number: "40+", label: t("about.yearsExcellence"), bg: "bg-white", textColor: "text-[#004AAD]" },
                { icon: <Users className="w-6 h-6" />, number: "500+", label: t("about.luxuryPartnerships"), bg: "bg-[#06DB9A]", textColor: "text-[#004AAD]" },
                { icon: <Globe className="w-6 h-6" />, number: "25+", label: t("about.countriesServed"), bg: "bg-white", textColor: "text-[#004AAD]" },
                { icon: <TrendingUp className="w-6 h-6" />, number: "100%", label: t("about.sustainableSourcing"), bg: "bg-white", textColor: "text-[#004AAD]" },
              ].map((stat, i) => (
                <div key={stat.label} className={`${stat.bg} p-6 md:p-8 rounded-2xl flex flex-col justify-between h-44 md:h-56 hover:shadow-md transition-all duration-500 border ${stat.bg === 'bg-white' ? 'border-gray-100' : 'border-transparent'} group`}>
                  <div className={`${stat.textColor} ${stat.bg === 'bg-white' ? 'opacity-40' : 'opacity-60'} group-hover:opacity-100 transition-opacity`}>{stat.icon}</div>
                  <div>
                    <div className={`${stat.textColor} font-serif-display text-2xl md:text-4xl mb-1 md:mb-2`}>{stat.number}</div>
                    <p className={`${stat.textColor} ${stat.bg === 'bg-white' ? 'opacity-60' : 'opacity-80'} font-medium text-[9px] md:text-[10px] uppercase tracking-wider leading-tight`}>
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="min-h-screen lg:min-h-[85vh] flex items-center bg-white py-20 relative overflow-hidden px-4 md:px-6">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#06DB9A]/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#004AAD]/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="site-container relative z-10 w-full">
            <div className="text-center max-w-3xl mx-auto bg-[#F5F5F5] border border-gray-100 rounded-[2.5rem] p-8 md:p-16 shadow-lg">
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-serif-display text-3xl md:text-5xl mb-2 text-[#004AAD] leading-tight">
                {t("about.ctaHeading")}
              </ScrollTextEffect>
              <a href="mailto:vendas@hotelcenter.pt" className="text-[#004AAD] font-bold hover:text-[#06DB9A] transition-colors duration-300 text-sm md:text-base tracking-wide mb-8 inline-block opacity-80 hover:opacity-100">
                vendas@hotelcenter.pt
              </a>
              <ScrollTextEffect per="word" preset="slide" delay={0.2} as="p" className="text-gray-600 text-[15px] md:text-lg mb-10 leading-relaxed font-light">
                {t("about.ctaDesc")}
              </ScrollTextEffect>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://wa.me/351926679237?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20as%20vossas%20solu%C3%A7%C3%B5es%20de%20t%C3%AAxteis%20para%20hotelaria." target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#06DB9A] text-[#004AAD] font-bold text-[11px] md:text-xs uppercase tracking-widest hover:bg-[#05c589] transition-all duration-300 hover:scale-105 shadow-xl">
                  <WhatsAppIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  {t("about.whatsappConcierge")}
                </a>
                <Link to="/contact" className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#004AAD] text-white font-bold text-[11px] md:text-xs uppercase tracking-widest hover:bg-[#004AAD]/90 transition-all duration-300 hover:scale-105 shadow-xl">
                  <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  {t("about.emailTeam")}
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
