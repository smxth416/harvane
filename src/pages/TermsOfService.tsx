import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";

const TermsOfService = () => {
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === "pt" ? "pt-PT" : "en-US";
  const formattedDate = new Date().toLocaleDateString(dateLocale, { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="bg-white text-[#344252] min-h-screen">
      <main className="pt-32 pb-20 bg-white">
        <div className="site-container max-w-4xl">
          <div className="bg-[#F7F5F0] border border-gray-200 shadow-sm rounded-xl p-8 md:p-12">
            <h1 className="font-roman font-medium text-4xl md:text-5xl text-[#123B5D] mb-4">
              Terms of Service
            </h1>
            <p className="text-[#344252]/60 text-sm mb-8">
              Last updated: {formattedDate}
            </p>

            <div className="space-y-8 text-[#344252] leading-relaxed">
              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">1. Agreement to Terms</h2>
                <p>By accessing or using the Harvane Ltd website and wholesale services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please refrain from using our services.</p>
              </section>

              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">2. Wholesale Products & Enquiries</h2>
                <p>Harvane Ltd supplies home and hospitality textiles for business use. Product specifications, quantities, pricing and delivery schedules are agreed upon on a per-order basis via formal quotations.</p>
              </section>

              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">3. Quotations & Orders</h2>
                <p>All quotations are subject to product availability and confirmation of order quantities. We reserve the right to discuss suitable alternative specifications if specific lines are subject to seasonal or stock variations.</p>
              </section>

              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">4. Intellectual Property</h2>
                <p>All content on this website, including the Harvane Ltd logo, branding, text and imagery, is protected by copyright and intellectual property laws. Unauthorized reproduction is strictly prohibited.</p>
              </section>

              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">5. Contact Information</h2>
                <p className="mb-3">For questions regarding these Terms of Service or commercial orders:</p>
                <div className="bg-white border border-gray-200 p-5 rounded-lg space-y-2 text-sm">
                  <p><strong>Company:</strong> Harvane Ltd</p>
                  <p><strong>Wholesale Operations:</strong> United Kingdom</p>
                  <p><strong>Contact:</strong> Please use the contact form on our website to reach our trade team.</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;
