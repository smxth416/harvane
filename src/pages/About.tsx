import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ScrollTextEffect } from "@/components/ui/scroll-text-effect";
import {
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Package,
  Layers,
  Scale,
  Building2,
  Users,
} from "lucide-react";

const About = () => {
  const { t } = useTranslation();

  const values = [
    {
      num: "01",
      title: t("aboutPage.values.quality.title") || "Quality",
      description: t("aboutPage.values.quality.desc") || "Helping customers identify products suited to their intended use and expectations.",
      icon: <ShieldCheck className="w-7 h-7 text-[#C49A55]" />,
    },
    {
      num: "02",
      title: t("aboutPage.values.reliability.title") || "Reliability",
      description: t("aboutPage.values.reliability.desc") || "Clear communication throughout the enquiry and purchasing process.",
      icon: <CheckCircle2 className="w-7 h-7 text-[#C49A55]" />,
    },
    {
      num: "03",
      title: t("aboutPage.values.partnership.title") || "Partnership",
      description: t("aboutPage.values.partnership.desc") || "Understanding each customer's needs and working towards a suitable solution.",
      icon: <HeartHandshake className="w-7 h-7 text-[#C49A55]" />,
    },
    {
      num: "04",
      title: t("aboutPage.values.value.title") || "Value",
      description: t("aboutPage.values.value.desc") || "Taking product requirements and budget into account.",
      icon: <Scale className="w-7 h-7 text-[#C49A55]" />,
    },
  ];

  return (
    <div className="bg-white text-[#344252] overflow-x-hidden min-h-screen">
      <main>
        
        {/* ── 1. HERO BANNER ── */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#123B5D] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C49A55_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#C49A55]/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="site-container relative z-10 text-center max-w-4xl mx-auto space-y-5">
            <span className="inline-block px-4 py-1.5 rounded-md bg-white/10 text-[#C49A55] text-[11px] font-bold tracking-[0.25em] uppercase border border-white/10">
              {t("aboutPage.heading") || "About Harvane"}
            </span>

            <h1 className="font-roman font-medium text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              {t("aboutPage.mainHeadline") || "A Trusted Partner in Textile Supply"}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed font-light">
              {t("aboutPage.intro") || "Harvane Ltd is a UK-based wholesale supplier of home and hospitality textiles. We work with businesses across a range of sectors, helping them source textile products for their customers, guests, residents and teams."}
            </p>
          </div>
        </section>

        {/* ── 2. OUR APPROACH SECTION ── */}
        <section className="py-20 md:py-32 bg-white">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              
              <div className="space-y-6">
                <span className="text-[11px] font-bold text-[#C49A55] tracking-[0.25em] uppercase block">
                  Our Approach
                </span>
                <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl md:text-5xl text-[#123B5D] leading-tight">
                  {t("aboutPage.approachHeading") || "A Straightforward Approach"}
                </ScrollTextEffect>
                <p className="text-base sm:text-lg text-[#344252] leading-relaxed font-normal">
                  {t("aboutPage.approachText") || "We believe good supply starts with understanding the customer: the products required, the intended use, the quantities involved and the expectations that matter most. Our aim is to make sourcing textiles clear, professional and straightforward."}
                </p>

                <div className="pt-2 grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#F7F5F0] border border-gray-100">
                    <p className="font-roman font-medium text-lg text-[#123B5D]">Client Focused</p>
                    <p className="text-xs text-[#344252]/80 mt-1">Understanding your specific setting and operational rhythm.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F7F5F0] border border-gray-100">
                    <p className="font-roman font-medium text-lg text-[#123B5D]">Clear & Dependable</p>
                    <p className="text-xs text-[#344252]/80 mt-1">Transparent specifications, pricing and lead times.</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-xl overflow-hidden shadow-xl border border-gray-100 aspect-[4/3]">
                  <img
                    className="w-full h-full object-cover"
                    alt="Premium hospitality white cotton textiles"
                    src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=800&q=80"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 hidden sm:block p-4 rounded-lg bg-white shadow-lg border border-gray-100 max-w-[220px]">
                  <p className="text-xs font-bold text-[#123B5D]">Quality in every thread.</p>
                  <p className="text-[11px] text-[#344252]/70 mt-0.5">Reliable home & hospitality supply across the UK.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── 3. WHO WE WORK WITH SECTION ── */}
        <section className="py-20 md:py-28 bg-[#F7F5F0] border-y border-gray-200">
          <div className="site-container">
            <div className="max-w-3xl mx-auto text-center space-y-5 mb-14">
              <span className="text-[11px] font-bold text-[#C49A55] tracking-[0.25em] uppercase block">
                Partners in Every Setting
              </span>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl md:text-5xl text-[#123B5D]">
                {t("aboutPage.whoWeWorkWithHeading") || "Supporting Businesses of Different Sizes"}
              </ScrollTextEffect>
              <p className="text-base sm:text-lg text-[#344252] leading-relaxed font-normal">
                {t("aboutPage.whoWeWorkWithText") || "From independent operators to larger organisations, we welcome enquiries from businesses looking for a practical textile supply partner. Whether you are replenishing products or planning a larger purchase, we are ready to discuss your requirements."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <div className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm space-y-3 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#123B5D]/10 flex items-center justify-center mb-3">
                    <Users className="w-5 h-5 text-[#123B5D]" />
                  </div>
                  <h3 className="font-roman font-medium text-xl text-[#123B5D] min-h-[1.75rem] flex items-center mb-2">
                    Independent Operators
                  </h3>
                  <p className="text-sm text-[#344252] leading-relaxed font-normal min-h-[4.5rem]">
                    Boutique hotels, individual holiday rentals, local care homes and independent facilities requiring responsive, attentive service.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm space-y-3 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#123B5D]/10 flex items-center justify-center mb-3">
                    <Building2 className="w-5 h-5 text-[#123B5D]" />
                  </div>
                  <h3 className="font-roman font-medium text-xl text-[#123B5D] min-h-[1.75rem] flex items-center mb-2">
                    Multi-Site Portfolios
                  </h3>
                  <p className="text-sm text-[#344252] leading-relaxed font-normal min-h-[4.5rem]">
                    Management companies and operators overseeing multiple locations that need uniform product specifications and streamlined orders.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm space-y-3 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#123B5D]/10 flex items-center justify-center mb-3">
                    <Package className="w-5 h-5 text-[#123B5D]" />
                  </div>
                  <h3 className="font-roman font-medium text-xl text-[#123B5D] min-h-[1.75rem] flex items-center mb-2">
                    Wholesale & Trade
                  </h3>
                  <p className="text-sm text-[#344252] leading-relaxed font-normal min-h-[4.5rem]">
                    Retailers, trade buyers and volume purchasers seeking dependable wholesale textile sourcing with competitive commercial value.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. VALUES SECTION ("WHAT MATTERS TO US") ── */}
        <section className="py-20 md:py-28 bg-white">
          <div className="site-container">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <span className="text-[#C49A55] font-bold tracking-[0.25em] uppercase text-xs block">
                Our Core Principles
              </span>
              <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl md:text-5xl text-[#123B5D]">
                {t("aboutPage.valuesHeading") || "What Matters to Us"}
              </ScrollTextEffect>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="bg-[#F7F5F0] rounded-xl p-7 border border-gray-100 hover:border-[#C49A55]/30 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between group h-full"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-roman font-medium text-[#C49A55] opacity-50">
                        {v.num}
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0">
                        {v.icon}
                      </div>
                    </div>
                    <h3 className="font-roman font-medium text-xl text-[#123B5D] min-h-[1.75rem] flex items-center mb-2">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#344252] leading-relaxed font-normal min-h-[4.5rem]">
                      {v.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. CLOSING CTA ── */}
        <section className="py-24 bg-[#123B5D] text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#C49A55]/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="site-container relative z-10 text-center max-w-3xl mx-auto space-y-6">
            <span className="text-[#C49A55] font-bold tracking-[0.25em] uppercase text-xs block">
              Contact Harvane
            </span>

            <ScrollTextEffect per="word" preset="blur" as="h2" className="font-roman font-medium text-3xl sm:text-4xl md:text-5xl text-white">
              {t("aboutPage.closingHeading") || "Let's Work Together"}
            </ScrollTextEffect>

            <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-xl mx-auto leading-relaxed font-light">
              {t("aboutPage.closingText") || "Looking for a wholesale textile supplier? Get in touch to tell us about your business and the products you need."}
            </p>

            <div className="pt-2 flex justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#C49A55] hover:bg-[#d8b374] text-[#123B5D] px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm"
              >
                {t("aboutPage.closingButton") || "Discuss Your Requirements"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default About;
