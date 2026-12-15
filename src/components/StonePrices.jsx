import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ShowcaseStoneCard from "./showcase/ShowcaseStoneCard";
import { showcaseProducts } from "../data/showcaseProducts";

let rtlScrollType;

/** Detect the browser's RTL scrollLeft model once. */
function getRtlScrollType() {
  if (rtlScrollType) return rtlScrollType;
  if (typeof document === "undefined" || !document.body) return "negative";

  const outer = document.createElement("div");
  const inner = document.createElement("div");

  outer.dir = "rtl";
  outer.style.cssText =
    "position:absolute;top:-1000px;width:4px;height:1px;overflow:scroll;visibility:hidden;";
  inner.style.cssText = "width:8px;height:1px;";
  outer.appendChild(inner);
  document.body.appendChild(outer);

  if (outer.scrollLeft > 0) {
    rtlScrollType = "reverse";
  } else {
    outer.scrollLeft = 1;
    rtlScrollType = outer.scrollLeft === 0 ? "negative" : "default";
  }

  outer.remove();
  return rtlScrollType;
}

/** Return a consistent 0..max position, where 0 is the RTL start (right). */
function getLogicalScrollPosition(element) {
  const max = Math.max(0, element.scrollWidth - element.clientWidth);
  const type = getRtlScrollType();
  let position = element.scrollLeft;

  if (type === "negative") position = -position;
  else if (type === "reverse") position = max - position;

  return Math.min(max, Math.max(0, position));
}

/** Scroll using the same normalized RTL coordinate system in every browser. */
function setLogicalScrollPosition(element, position, behavior = "smooth") {
  const max = Math.max(0, element.scrollWidth - element.clientWidth);
  const target = Math.min(max, Math.max(0, position));
  const type = getRtlScrollType();

  let left = target;
  if (type === "negative") left = -target;
  else if (type === "reverse") left = max - target;

  element.scrollTo({ left, behavior });
}

/**
 * Build navigation stops from the actual visible layout.
 * Desktop can show several cards at once, so its dots represent pages;
 * mobile naturally gets nearly one stop per card.
 */
function getSlidePositions(slider) {
  const cards = Array.from(slider.querySelectorAll("[data-stone-card]"));
  const max = Math.max(0, slider.scrollWidth - slider.clientWidth);

  if (!cards.length || max <= 2) return [0];

  const firstRect = cards[0].getBoundingClientRect();
  const secondRect = cards[1]?.getBoundingClientRect();
  const measuredStep = secondRect
    ? Math.abs(firstRect.right - secondRect.right)
    : slider.clientWidth * 0.8;
  const step = measuredStep > 1 ? measuredStep : slider.clientWidth * 0.8;

  const positions = [];
  for (let position = 0; position < max - 1; position += step) {
    positions.push(position);
  }

  if (!positions.length) positions.push(0);

  const remainingDistance = max - positions[positions.length - 1];
  if (remainingDistance <= step * 0.4) {
    positions[positions.length - 1] = max;
  } else {
    positions.push(max);
  }

  return positions;
}

function findNearestPositionIndex(position, positions) {
  let closestIndex = 0;
  let closestDistance = Number.POSITIVE_INFINITY;

  positions.forEach((candidate, index) => {
    const distance = Math.abs(candidate - position);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  });

  return closestIndex;
}

function StonePrices() {
  const sliderRef = useRef(null);
  const activeSlideRef = useRef(0);

  const [isPaused, setIsPaused] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slidePositions, setSlidePositions] = useState([0]);

  const updateActiveSlide = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const positions = getSlidePositions(slider);
    setSlidePositions((current) => {
      if (
        current.length === positions.length &&
        current.every((value, index) => Math.abs(value - positions[index]) < 1)
      ) {
        return current;
      }
      return positions;
    });

    const currentPosition = getLogicalScrollPosition(slider);
    const closestIndex = findNearestPositionIndex(currentPosition, positions);

    if (activeSlideRef.current !== closestIndex) {
      activeSlideRef.current = closestIndex;
      setActiveSlide(closestIndex);
    }
  }, []);

  const goToSlide = useCallback((index) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const positions = getSlidePositions(slider);
    setSlidePositions(positions);

    const targetIndex = Math.min(Math.max(index, 0), positions.length - 1);
    const targetPosition = positions[targetIndex] ?? 0;

    activeSlideRef.current = targetIndex;
    setActiveSlide(targetIndex);
    setLogicalScrollPosition(slider, targetPosition, "smooth");
  }, []);

  const scrollSlider = useCallback(
    (direction) => {
      const slider = sliderRef.current;
      if (!slider) return;

      const positions = getSlidePositions(slider);
      setSlidePositions((current) =>
        current.length === positions.length &&
        current.every((value, index) => Math.abs(value - positions[index]) < 1)
          ? current
          : positions
      );

      const currentIndex = Math.min(
        Math.max(activeSlideRef.current, 0),
        positions.length - 1
      );
      const nextIndex =
        direction === "next"
          ? (currentIndex + 1) % positions.length
          : (currentIndex - 1 + positions.length) % positions.length;

      goToSlide(nextIndex);
    },
    [goToSlide]
  );

  useEffect(() => {
    updateActiveSlide();

    const handleResize = () => updateActiveSlide();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [updateActiveSlide]);

  // Automatic movement pauses while the user hovers, touches, or uses controls.
  useEffect(() => {
    if (isPaused || showcaseProducts.length < 2) return undefined;

    const interval = window.setInterval(() => {
      scrollSlider("next");
    }, 4000);

    return () => window.clearInterval(interval);
  }, [isPaused, scrollSlider]);

  return (
    <section
      id="stone-prices"
      dir="rtl"
      className="overflow-hidden bg-sang-dark px-5 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 text-center md:flex-row md:items-end md:text-right">
          <div className="w-full md:w-auto">
            <span className="text-sm font-bold text-sang-gold-light">
              STONE PRICE COLLECTION
            </span>

            <h2 className="mt-4 text-2xl font-black text-white md:text-4xl">
              ویترین قیمت سنگ‌های منتخب
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-stone-300 md:mx-0">
              مشاهده نمونه‌ای از سنگ‌های ساختمانی منتخب
              همراه با مشخصات و قیمت نمایشی هر محصول.
            </p>
          </div>

          {/* View All Button */}
          <Link
            to="/stone-prices"
            className="group mx-auto inline-flex w-fit shrink-0 items-center gap-3 rounded-xl border border-sang-gold/50 bg-transparent py-2 pl-2 pr-5 text-sm font-bold text-sang-gold-light transition-all duration-300 hover:border-sang-green hover:bg-sang-green hover:text-white md:mx-0"
          >
            <span>مشاهده همه سنگ‌ها</span>

            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sang-gold-light transition-colors duration-300 group-hover:bg-sang-gold group-hover:text-sang-dark">
              <ArrowLeft size={19} />
            </span>
          </Link>
        </div>

        {/* Responsive slider */}
        <div
          className="mt-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onPointerDown={() => setIsPaused(true)}
          onPointerUp={() => setIsPaused(false)}
          onPointerCancel={() => setIsPaused(false)}
        >
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-5">
            {/* Previous: right side in RTL (desktop only) */}
            <button
              type="button"
              onClick={() => scrollSlider("prev")}
              aria-label="صفحه قبلی ویترین"
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-sang-dark text-white transition hover:border-sang-gold hover:bg-sang-gold hover:text-sang-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sang-gold md:flex"
            >
              <ChevronRight size={22} />
            </button>

            <div
              ref={sliderRef}
              dir="rtl"
              onScroll={updateActiveSlide}
              className="flex min-w-0 snap-x snap-mandatory touch-auto select-none gap-5 overflow-x-auto scroll-smooth px-[7.5%] pb-5 sm:px-0 [&::-webkit-scrollbar]:hidden"
              style={{
                scrollbarWidth: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {showcaseProducts.map((stone) => (
                <ShowcaseStoneCard
                  key={stone.id}
                  stone={stone}
                  className="min-w-[85%] shrink-0 snap-start sm:min-w-[47%] lg:min-w-[31.5%]"
                />
              ))}
            </div>

            {/* Next: left side in RTL (desktop only) */}
            <button
              type="button"
              onClick={() => scrollSlider("next")}
              aria-label="صفحه بعدی ویترین"
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-sang-dark text-white transition hover:border-sang-gold hover:bg-sang-gold hover:text-sang-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sang-gold md:flex"
            >
              <ChevronLeft size={22} />
            </button>
          </div>

          {/* Page indicators: responsive to the number of cards visible. */}
          <div
            className="mt-4 flex items-center justify-center gap-2"
            aria-label="موقعیت صفحات ویترین"
          >
            {slidePositions.map((_, index) => (
              <button
                key={`showcase-page-${index}`}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`نمایش صفحه ${index + 1} ویترین`}
                aria-pressed={activeSlide === index}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sang-gold ${
                  activeSlide === index
                    ? "w-6 bg-sang-gold"
                    : "w-2 bg-white/35 hover:bg-white/65"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-5 text-center text-xs leading-7 text-stone-400">
          قیمت‌های نمایش داده شده صرفاً نمونه و جهت معرفی قابلیت سامانه هستند
          و بیانگر قیمت قطعی بازار نیستند.
        </p>
      </div>
    </section>
  );
}

export default StonePrices;
