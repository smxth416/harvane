import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5]">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-serif-display text-[#004AAD]">{t("notFound.heading")}</h1>
        <p className="mb-4 text-xl text-gray-600 font-light">{t("notFound.message")}</p>
        <Link to="/" className="text-[#06DB9A] font-bold uppercase tracking-widest text-xs hover:text-[#05c589] transition-colors">
          {t("notFound.returnHome")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
