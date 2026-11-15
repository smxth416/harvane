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
        <Link to="/" className="text-[#C49A55] font-bold uppercase tracking-widest text-xs hover:text-[#A8813E] transition-colors">
          {t("notFound.returnHome") || "Return to Home"}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
