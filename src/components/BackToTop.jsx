
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");

    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      {
        threshold: 0,
      }
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      title="بازگشت به بالای صفحه"
      aria-label="بازگشت به بالای صفحه"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`
        fixed bottom-6 left-6 z-50 cursor-pointer
        flex h-12 w-12 items-center justify-center
        rounded-full bg-sang-gold text-sang-dark
        shadow-lg
        transition-all duration-300 ease-in-out
        hover:-translate-y-1 hover:bg-sang-gold-light hover:shadow-xl
        ${
          isVisible
            ? "translate-y-0 scale-100 opacity-100 pointer-events-auto"
            : "translate-y-5 scale-75 opacity-0 pointer-events-none"
        }
      `}
    >
      <ArrowUp size={23} strokeWidth={2} />
    </button>
  );
}

export default BackToTop;
