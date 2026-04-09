import { useLocation } from "react-router-dom";
import { ReactNode } from "react";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="page-transition">
      {children}
    </div>
  );
};

export default PageWrapper;
