
import { useState } from "react";

function StoneSearch() {
  const [filters, setFilters] = useState({
    type: "",
    usage: "",
    grade: "",
  });

  const [submittedFilters, setSubmittedFilters] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmittedFilters(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedFilters({ ...filters });
  };

  return (
    <section
      id="stones"
      className="relative z-10 mx-auto -mt-10 max-w-7xl px-5 pb-16"
    >
      <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-stone-200/70 md:p-8">

        {/* Section Title */}
        <div className="mb-7">
          <h2 className="text-xl font-bold text-sang-green md:text-2xl">
            سنگ مناسب پروژه‌ات را پیدا کن
          </h2>

          <p className="mt-2 text-sm text-stone-500">
            بر اساس نوع سنگ، کاربرد و درجه کیفیت جستجو کن.
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {/* Stone Type */}
            <div>
              <label
                htmlFor="stone-type"
                className="mb-2 block text-sm font-semibold text-sang-text"
              >
                نوع سنگ
              </label>

              <select
                id="stone-type"
                name="type"
                value={filters.type}
                onChange={handleChange}
                className="w-full rounded-lg border border-stone-200 bg-sang-cream px-4 py-3 text-sm text-sang-text outline-none transition focus:border-sang-gold focus:ring-2 focus:ring-sang-gold/20"
              >
                <option value="">همه انواع سنگ‌ها</option>
                <option value="تراورتن">تراورتن</option>
                <option value="مرمریت">مرمریت</option>
                <option value="چینی">چینی / کریستال</option>
                <option value="مرمر">مرمر</option>
                <option value="گرانیت">گرانیت</option>
              </select>
            </div>

            {/* Usage */}
            <div>
              <label
                htmlFor="stone-usage"
                className="mb-2 block text-sm font-semibold text-sang-text"
              >
                کاربرد
              </label>

              <select
                id="stone-usage"
                name="usage"
                value={filters.usage}
                onChange={handleChange}
                className="w-full rounded-lg border border-stone-200 bg-sang-cream px-4 py-3 text-sm text-sang-text outline-none transition focus:border-sang-gold focus:ring-2 focus:ring-sang-gold/20"
              >
                <option value="">همه کاربردها</option>
                <option value="نمای ساختمان">نمای ساختمان</option>
                <option value="کف داخلی">کف داخلی</option>
                <option value="دیوار داخلی">دیوار داخلی</option>
                <option value="راه‌پله">راه‌پله</option>
                <option value="محوطه‌سازی">محوطه‌سازی</option>
              </select>
            </div>

            {/* Grade */}
            <div>
              <label
                htmlFor="stone-grade"
                className="mb-2 block text-sm font-semibold text-sang-text"
              >
                درجه کیفیت
              </label>

              <select
                id="stone-grade"
                name="grade"
                value={filters.grade}
                onChange={handleChange}
                className="w-full rounded-lg border border-stone-200 bg-sang-cream px-4 py-3 text-sm text-sang-text outline-none transition focus:border-sang-gold focus:ring-2 focus:ring-sang-gold/20"
              >
                <option value="">همه درجات</option>
                <option value="سوپر">سوپر</option>
                <option value="ممتاز">ممتاز</option>
                <option value="درجه یک">درجه یک</option>
                <option value="درجه دو">درجه دو</option>
                <option value="درجه سه">درجه سه</option>
              </select>
            </div>

          </div>

          {/* Submit Button */}
          <div className="mt-6 flex justify-start">

            <button
              type="submit"
              className="w-full rounded-lg bg-sang-green px-8 py-3 font-bold text-white transition hover:bg-sang-dark md:w-auto"
            >
              جستجوی سنگ
            </button>

          </div>

        </form>

        {/* Temporary Search Feedback */}
        {submittedFilters && (
          <div
            aria-live="polite"
            className="mt-5 rounded-lg bg-sang-cream p-4 text-sm text-sang-text"
          >
            <p className="font-bold text-sang-green">
              فیلترهای انتخابی شما ثبت شدند.
            </p>

            <p className="mt-2">
              {Object.entries(submittedFilters)
                .filter(([, value]) => value)
                .map(([, value]) => value)
                .join(" | ") || "همه سنگ‌ها"}
            </p>

            <p className="mt-2 text-xs text-stone-500">
              در مرحله پیاده‌سازی بانک سنگ، نتایج بر اساس این فیلترها نمایش داده خواهند شد.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}

export default StoneSearch;
