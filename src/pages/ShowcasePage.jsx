import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import ShowcaseStoneCard from "../components/showcase/ShowcaseStoneCard";
import { gradeLevelColors, gradeLevelStyles } from "../components/showcase/grades";
import {
  showcaseProducts,
  showcaseGradeCategories,
  showcaseGradeLevels,
  formatShowcaseGrade,
} from "../data/showcaseProducts";

const types = [...new Set(showcaseProducts.map((item) => item.type))];
const regions = [...new Set(showcaseProducts.map((item) => item.region))];

const normalize = (value) =>
  String(value).trim().replace(/ي/g, "ی").replace(/ك/g, "ک").toLocaleLowerCase("fa-IR");

const fieldClasses =
  "h-12 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-4 text-sm text-sang-text outline-none transition hover:border-stone-300 focus:border-sang-gold focus:bg-white focus:ring-2 focus:ring-sang-gold/20";

function ShowcasePage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [gradeCategory, setGradeCategory] = useState("");
  const [gradeLevel, setGradeLevel] = useState("");
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState("default");

  const filtered = useMemo(() => {
    const normalizedQuery = normalize(query);
    const result = showcaseProducts.filter((stone) => {
      const matchesQuery =
        !normalizedQuery ||
        [stone.name, stone.type, stone.region, formatShowcaseGrade(stone)].some((value) =>
          normalize(value).includes(normalizedQuery)
        );
      return (
        matchesQuery &&
        (!type || stone.type === type) &&
        (!gradeCategory || stone.gradeCategory === gradeCategory) &&
        (!gradeLevel || stone.gradeLevel === Number(gradeLevel)) &&
        (!region || stone.region === region)
      );
    });

    if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name, "fa"));
    if (sort === "price-asc") result.sort((a, b) => a.demoPrice - b.demoPrice);
    if (sort === "price-desc") result.sort((a, b) => b.demoPrice - a.demoPrice);
    return result;
  }, [query, type, gradeCategory, gradeLevel, region, sort]);

  const hasFilters = Boolean(query || type || gradeCategory || gradeLevel || region || sort !== "default");
  const clearFilters = () => {
    setQuery("");
    setType("");
    setGradeCategory("");
    setGradeLevel("");
    setRegion("");
    setSort("default");
  };

  return (
    <main dir="rtl" className="min-h-[65vh] bg-sang-cream">
      <section className="relative overflow-hidden bg-sang-dark px-5 py-12 md:py-16 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-40 h-80 w-80 rounded-full border border-white/5" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 -bottom-48 h-96 w-96 rounded-full bg-sang-gold/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-stone-300 transition hover:text-sang-gold-light">
              <ArrowRight size={17} />
              صفحه اصلی
            </Link>
            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-9 bg-sang-gold-light/75" aria-hidden="true" />
              <p className="text-xs font-bold tracking-[0.17em] text-sang-gold-light sm:text-sm">STONE SHOWCASE</p>
            </div>
            <h1 className="mt-4 text-3xl font-black leading-snug text-white md:text-5xl md:leading-tight">ویترین سنگ‌های ساختمانی</h1>
            <p className="mt-5 max-w-2xl text-sm leading-9 text-stone-300 md:text-base">
              نمونه‌های معرفی‌شده در ویترین آزمایشی را بر اساس خانواده سنگ، رده کیفیت، زیر‌درجه و منطقه بررسی کنید.
              اطلاعات محصولات فعلاً نمونه‌ای است و در آینده از سامانه مدیریت دریافت خواهد شد.
            </p>
          </div>

          {/* تصاویر موجود محصولات؛ صرفاً برای زیبایی هیرو، بدون تصویر اضافه یا قیمت ساختگی */}
          <div className="relative h-52 overflow-hidden rounded-[1.65rem] border border-white/15 bg-white/10 p-2 shadow-2xl sm:h-64 lg:h-80" aria-label="نمونه بافت سه خانواده سنگ ساختمانی">
            <div className="grid h-full grid-cols-5 gap-2">
              <div className="relative col-span-3 overflow-hidden rounded-[1.2rem]">
                <img src={showcaseProducts[0].image} alt={showcaseProducts[0].imageAlt} className="h-full w-full object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
              </div>
              <div className="col-span-2 grid min-h-0 grid-rows-2 gap-2">
                <div className="overflow-hidden rounded-[1.2rem]">
                  <img src={showcaseProducts[3].image} alt={showcaseProducts[3].imageAlt} className="h-full w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-[1.2rem]">
                  <img src={showcaseProducts[4].image} alt={showcaseProducts[4].imageAlt} className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
            <span className="pointer-events-none absolute bottom-5 right-5 rounded-full border border-white/20 bg-sang-dark/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              تنوع رنگ و بافت سنگ‌های ساختمانی
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-10 md:py-14">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-8 text-amber-950">
          <strong>توجه:</strong> قیمت‌ها و درجه‌بندی‌های این صفحه صرفاً نمایشی‌اند و به معنی قیمت روز، درجه کارشناسی‌شده، موجودی یا پیشنهاد فروش نیستند.
        </div>

        <section aria-label="جست‌وجو و فیلتر محصولات" className="mt-8 rounded-2xl border border-stone-200 bg-white px-5 py-6 shadow-sm md:px-7 md:py-7">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sang-green">
              <SlidersHorizontal size={19} aria-hidden="true" />
              <h2 className="text-lg font-extrabold">جست‌وجو و فیلتر سنگ‌ها</h2>
            </div>
            <p className="text-xs leading-6 text-stone-500">برای پیدا کردن سنگ مناسب، چند فیلتر را هم‌زمان انتخاب کنید.</p>
          </div>

          <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2 lg:grid-cols-12">
            <label className="block min-w-0 md:col-span-2 lg:col-span-6">
              <span className="mb-2 block text-xs font-semibold text-stone-600">جست‌وجوی نام یا منطقه</span>
              <span className="relative block">
                <Search size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="مثلاً تراورتن یا دهبید"
                  className={`${fieldClasses} pr-11`}
                />
              </span>
            </label>

            <label className="block min-w-0 lg:col-span-3">
              <span className="mb-2 block text-xs font-semibold text-stone-600">خانواده سنگ</span>
              <span className="relative block">
                <select value={type} onChange={(event) => setType(event.target.value)} className={`${fieldClasses} appearance-none pl-12`}>
                  <option value="">همه خانواده‌ها</option>
                  {types.map((value) => <option key={value} value={value}>{value}</option>)}
                </select>
                <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
              </span>
            </label>

            <label className="block min-w-0 lg:col-span-3">
              <span className="mb-2 block text-xs font-semibold text-stone-600">رده کیفیت</span>
              <span className="relative block">
                <select value={gradeCategory} onChange={(event) => setGradeCategory(event.target.value)} className={`${fieldClasses} appearance-none pl-12`}>
                  <option value="">همه رده‌ها</option>
                  {showcaseGradeCategories.map((value) => <option key={value} value={value}>{value}</option>)}
                </select>
                <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
              </span>
            </label>

            <fieldset className="min-w-0 md:col-span-2 lg:col-span-4">
              <legend className="mb-2 text-xs font-semibold text-stone-600">زیر‌درجه (۱ تا ۳)</legend>
              <div className="flex h-12 items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 p-1">
                <button
                  type="button"
                  aria-pressed={gradeLevel === ""}
                  onClick={() => setGradeLevel("")}
                  className={`h-10 flex-1 rounded-lg px-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sang-green ${gradeLevel === "" ? "bg-white text-sang-green shadow-sm ring-1 ring-sang-green/40" : "text-stone-500 hover:bg-white"}`}
                >
                  همه
                </button>
                {showcaseGradeLevels.map((value) => {
                  const selected = gradeLevel === String(value);
                  const numberFa = value.toLocaleString("fa-IR");
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-label={`فیلتر زیر‌درجه ${numberFa}`}
                      title={`درجه ${numberFa} — نشان ${gradeLevelColors[value]}`}
                      aria-pressed={selected}
                      onClick={() => setGradeLevel(selected ? "" : String(value))}
                      className={`flex h-10 flex-1 items-center justify-center rounded-lg transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sang-green ${selected ? "bg-white shadow-sm ring-2 ring-sang-green" : "hover:bg-white"}`}
                    >
                      <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-black ring-1 ring-inset ${gradeLevelStyles[value]}`}>
                        {numberFa}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="block min-w-0 lg:col-span-4">
              <span className="mb-2 block text-xs font-semibold text-stone-600">منطقه</span>
              <span className="relative block">
                <select value={region} onChange={(event) => setRegion(event.target.value)} className={`${fieldClasses} appearance-none pl-12`}>
                  <option value="">همه مناطق</option>
                  {regions.map((value) => <option key={value} value={value}>{value}</option>)}
                </select>
                <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
              </span>
            </label>

            <label className="block min-w-0 lg:col-span-4">
              <span className="mb-2 block text-xs font-semibold text-stone-600">مرتب‌سازی</span>
              <span className="relative block">
                <select value={sort} onChange={(event) => setSort(event.target.value)} className={`${fieldClasses} appearance-none pl-12`}>
                  <option value="default">پیش‌فرض</option>
                  <option value="name">نام سنگ</option>
                  <option value="price-asc">قیمت نمونه: کم به زیاد</option>
                  <option value="price-desc">قیمت نمونه: زیاد به کم</option>
                </select>
                <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
              </span>
            </label>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p aria-live="polite" className="text-sm font-bold text-sang-green">
            {filtered.length.toLocaleString("fa-IR")} نمونه سنگ یافت شد
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 px-4 py-2 text-sm font-bold text-stone-600 transition hover:border-sang-green hover:text-sang-green"
            >
              <X size={16} />
              پاک‌کردن فیلترها
            </button>
          )}
        </div>

        {filtered.length ? (
          <div className="mt-6 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((stone) => <ShowcaseStoneCard key={stone.id} stone={stone} />)}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
            <h2 className="text-lg font-extrabold text-sang-green">سنگی با این مشخصات پیدا نشد</h2>
            <p className="mt-3 text-sm text-stone-600">عبارت جست‌وجو یا فیلترها را تغییر دهید.</p>
            <button type="button" onClick={clearFilters} className="mt-6 rounded-xl bg-sang-green px-5 py-3 text-sm font-bold text-white transition hover:bg-sang-dark">
              نمایش همه سنگ‌ها
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default ShowcasePage;
