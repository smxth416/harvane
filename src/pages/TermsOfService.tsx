import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";

const TermsOfService = () => {
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === "pt" ? "pt-PT" : "en-US";
  const formattedDate = new Date().toLocaleDateString(dateLocale, { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="bg-[#004AAD] text-white">
      <Navbar />
      
      <main className="pt-32 pb-20 bg-white">
        <div className="site-container max-w-4xl">
          <div className="bg-[#F5F5F5] border border-gray-100 shadow-sm rounded-3xl p-8 md:p-12">
            <h1 className="font-serif-display text-4xl md:text-5xl text-[#004AAD] mb-4">
              {t("terms.title")}
            </h1>
            <p className="text-gray-500 text-sm mb-8">
              {t("terms.lastUpdated", { date: formattedDate })}
            </p>

            <div className="space-y-8 text-gray-600 leading-relaxed">
              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s1Title")}</h2>
                <p>{t("terms.s1Text")}</p>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s2Title")}</h2>
                <p className="mb-3">{t("terms.s2Intro")}</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  {(t("terms.s2Items", { returnObjects: true }) as string[]).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s3Title")}</h2>
                <p className="mb-3">{t("terms.s3Intro")}</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  {(t("terms.s3Items", { returnObjects: true }) as string[]).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s4Title")}</h2>
                <p>{t("terms.s4Text")}</p>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s5Title")}</h2>
                <p>{t("terms.s5Text")}</p>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s6Title")}</h2>
                <p>{t("terms.s6Text")}</p>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s7Title")}</h2>
                <p>{t("terms.s7Text")}</p>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s8Title")}</h2>
                <p>{t("terms.s8Text")}</p>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s9Title")}</h2>
                <p>{t("terms.s9Text")}</p>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s10Title")}</h2>
                <p>{t("terms.s10Text")}</p>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s11Title")}</h2>
                <p>{t("terms.s11Text")}</p>
              </section>

              <section>
                <h2 className="font-serif-display text-2xl text-[#004AAD] mb-4">{t("terms.s12Title")}</h2>
                <p className="mb-3">{t("terms.s12Intro")}</p>
                <div className="bg-white border border-gray-100 p-4 rounded-xl space-y-2">
                  <p><strong>Email:</strong> vendas@hotelcenter.pt</p>
                  <p><strong>{t("common.phone")}:</strong> +351 926 679 237</p>
                  <p><strong>{t("common.address")}:</strong> Avenida Almirante Reis Nº136A, 1150-023 Lisboa, Portugal</p>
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
