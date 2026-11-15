import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";

const PrivacyPolicy = () => {
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === "pt" ? "pt-PT" : "en-US";
  const formattedDate = new Date().toLocaleDateString(dateLocale, { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="bg-white text-[#344252] min-h-screen">
      <main className="pt-32 pb-20 bg-white">
        <div className="site-container max-w-4xl">
          <div className="bg-[#F7F5F0] border border-gray-200 shadow-sm rounded-xl p-8 md:p-12">
            <h1 className="font-roman font-medium text-4xl md:text-5xl text-[#123B5D] mb-4">
              Privacy Policy
            </h1>
            <p className="text-[#344252]/60 text-sm mb-8">
              Last updated: {formattedDate}
            </p>

            <div className="space-y-8 text-[#344252] leading-relaxed">
              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">1. Introduction</h2>
                <p>Harvane Ltd ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or enquire about our wholesale textile products.</p>
              </section>

              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">2. Information We Collect</h2>
                <p className="mb-3">We collect information that you provide directly to us when making wholesale enquiries, including:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                  <li>Name and contact details (email address, phone number)</li>
                  <li>Company or organisation name and location</li>
                  <li>Wholesale purchasing requirements and product specifications</li>
                  <li>Communication records and enquiry notes</li>
                </ul>
              </section>

              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">3. How We Use Your Information</h2>
                <p className="mb-3">We use the collected information solely for business purposes:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                  <li>Responding to your product and quote enquiries</li>
                  <li>Discussing specifications, quantities and delivery logistics</li>
                  <li>Managing ongoing trade relationships and customer service</li>
                  <li>Complying with applicable UK legal and accounting requirements</li>
                </ul>
              </section>

              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">4. Information Sharing & Security</h2>
                <p>We do not sell, trade, or rent your personal or business information to third parties. We take appropriate measures to secure your information against unauthorized access, alteration, or disclosure.</p>
              </section>

              <section>
                <h2 className="font-roman font-medium text-2xl text-[#123B5D] mb-4">5. Contact Harvane</h2>
                <p className="mb-3">If you have any questions about this Privacy Policy, please contact us:</p>
                <div className="bg-white border border-gray-200 p-5 rounded-lg space-y-2 text-sm">
                  <p><strong>Company:</strong> Harvane Ltd</p>
                  <p><strong>Wholesale Supply:</strong> United Kingdom</p>
                  <p><strong>Enquiries:</strong> Please use our online contact form to reach our trade team.</p>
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

export default PrivacyPolicy;
