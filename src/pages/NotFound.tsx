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
    <div className="flex min-h-screen items-center justify-center bg-[#F7F5F0]">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-roman font-medium text-[#123B5D]">{t("notFound.heading") || "404"}</h1>
        <p className="mb-4 text-xl text-[#344252] font-light">{t("notFound.message") || "Page not found"}</p>
        <Link to="/" className="inline-flex items-center gap-2 bg-[#123B5D] hover:bg-[#0D2A42] text-white px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-sm">
          {t("notFound.returnHome") || "Return to Home"}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
