import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

function MainLayout() {
  const location = useLocation();

  // Keep the shared header/footer on every page and support links to
  // sections that live on the home page (for example /#advisor-form).
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const frameId = window.requestAnimationFrame(() => {
        const target = document.getElementById(targetId);

        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top, behavior: "auto" });
        }
      });

      return () => window.cancelAnimationFrame(frameId);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  return (
    <div dir="rtl" className="min-h-screen bg-sang-cream font-vazirmatn">
      <Header />
      <Outlet />
      <Footer />
      {location.pathname === "/" && <BackToTop />}
    </div>
  );
}

export default MainLayout;
