import { useState } from "react";
import { iranProvinces } from "../data/iranLocations";
import AdvisorResults from "./AdvisorResults";

const initialData = {
  province: "",
  city: "",
  climate: "",
  projectType: "",
  application: "",
  applicationDetail: "",
  budgetMin: "",
  budgetMax: "",
  budgetUnit: "",
};

const steps = ["موقعیت جغرافیایی", "نوع پروژه", "محل اجرا", "بودجه"];
// تبدیل اعداد فارسی و عربی به انگلیسی
const normalizeAmount = (value) => {
  return value
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    .replace(/\D/g, "");
};

// نمایش سه‌رقمی مبلغ با اعداد فارسی
const formatAmount = (amount) => {
  if (!amount) return "";

  return new Intl.NumberFormat("fa-IR").format(BigInt(amount));
};
function AdvisorForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(initialData);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState("");

  const selectedProvince = iranProvinces.find(
    (province) => province.name === formData.province
  );
  const availableCities = selectedProvince?.cities ?? [];

  const handleChange = (event) => {
    const { name, value } = event.target;

    const updatedValue =
      name === "budgetMin" || name === "budgetMax"
        ? normalizeAmount(value).slice(0, 16)
        : value;

    setFormData((previous) => ({
      ...previous,
      [name]: updatedValue,
      // با تغییر استان، شهر قبلی دیگر معتبر نیست.
      ...(name === "province" ? { city: "" } : {}),
      // با تغییر بخش اصلی پروژه، انتخاب جزئیات قبلی پاک می‌شود.
      ...(name === "application" ? { applicationDetail: "" } : {}),
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (step === 2) {
      if (!formData.application) {
        setError("لطفاً بخش موردنظر پروژه را انتخاب کنید.");
        return;
      }

      if (
        formData.application === "نمای داخلی ساختمان" &&
        !formData.applicationDetail
      ) {
        setError("لطفاً محل دقیق استفاده از سنگ را مشخص کنید.");
        return;
      }
    }

    if (step === 3) {
      const { budgetMin, budgetMax, budgetUnit } = formData;

      if (budgetMin && budgetMax && BigInt(budgetMin) > BigInt(budgetMax)) {
        setError("حداقل بودجه نمی‌تواند بیشتر از حداکثر بودجه باشد.");
        return;
      }

      if ((budgetMin || budgetMax) && !budgetUnit) {
        setError("لطفاً مبنای بودجه را مشخص کنید.");
        return;
      }

      // تنها پیش‌نمایش فرانت‌اند باز می‌شود؛ در این مرحله هیچ API فراخوانی نمی‌شود.
      setShowResults(true);
      setError("");
      return;
    }

    setStep((previous) => previous + 1);
    setError("");
  };

  const handleBack = () => {
    setStep((previous) => Math.max(0, previous - 1));
    setError("");
  };

  const resetForm = () => {
    setFormData(initialData);
    setStep(0);
    setShowResults(false);
    setError("");
  };

  return (
    <section
      id="advisor-form"
      className="scroll-mt-24 bg-sang-cream px-5 py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold text-sang-gold">
            راهنمای انتخاب سنگ
          </span>

          <h2 className="mt-3 text-2xl font-black text-sang-green md:text-3xl">
            {showResults ? "نتیجه اولیه بررسی پروژه" : "مشخصات پروژه خود را وارد کنید"}
          </h2>

          <p className="mt-3 text-sm leading-7 text-stone-500">
            {showResults
              ? "خلاصه را مرور کنید و در صورت تمایل برای کارشناس بفرستید."
              : "با پاسخ به چند پرسش، شرایط پروژه خود را برای بررسی و پیشنهاد سنگ مناسب مشخص کنید."}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg md:p-10">
          {showResults ? (
            <AdvisorResults
              formData={formData}
              onEdit={() => {
                setShowResults(false);
                setStep(3);
                setError("");
              }}
              onReset={resetForm}
            />
          ) : (
            <>
              {/* Progress */}
              <div className="mb-10">
                <div className="mb-4 flex justify-between text-xs text-stone-500">
                  <span>مرحله {step + 1} از 4</span>
                  <span>{steps[step]}</span>
                </div>

                <div className="flex gap-2">
                  {steps.map((item, index) => (
                    <div
                      key={item}
                      className={`h-2 flex-1 rounded-full transition ${
                        index <= step ? "bg-sang-gold" : "bg-stone-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Step 1 */}
                {step === 0 && (
                  <div className="space-y-5">
                    <h3 className="text-lg font-bold text-sang-green">
                      پروژه شما در کجا قرار دارد؟
                    </h3>

                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-semibold">
                          استان
                        </label>

                        <select
                          name="province"
                          value={formData.province}
                          onChange={handleChange}
                          required
                          autoComplete="address-level1"
                          className="w-full rounded-lg border border-stone-200 bg-sang-cream px-4 py-3 outline-none focus:border-sang-gold"
                        >
                          <option value="">انتخاب استان</option>
                          {iranProvinces.map((province) => (
                            <option key={province.id} value={province.name}>
                              {province.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold">
                          شهر
                        </label>

                        <select
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                          disabled={!formData.province}
                          autoComplete="address-level2"
                          className="w-full rounded-lg border border-stone-200 bg-sang-cream px-4 py-3 outline-none transition focus:border-sang-gold disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <option value="">
                            {formData.province
                              ? "انتخاب شهر"
                              : "ابتدا استان را انتخاب کنید"}
                          </option>
                          {availableCities.map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        شرایط اقلیمی منطقه
                      </label>

                      <select
                        name="climate"
                        value={formData.climate}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-stone-200 bg-sang-cream px-4 py-3 outline-none focus:border-sang-gold"
                      >
                        <option value="">انتخاب شرایط اقلیمی</option>
                        <option value="گرم و خشک">گرم و خشک</option>
                        <option value="گرم و مرطوب">گرم و مرطوب</option>
                        <option value="سرد و خشک">سرد و خشک</option>
                        <option value="سرد و مرطوب">سرد و مرطوب</option>
                        <option value="معتدل">معتدل</option>
                        <option value="نامشخص">اطلاع ندارم</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 2 */}
                {step === 1 && (
                  <div className="space-y-5">
                    <h3 className="text-lg font-bold text-sang-green">
                      نوع پروژه شما چیست؟
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        "ساختمان مسکونی شهری",
                        "ویلای روستایی",
                        "پروژه تجاری",
                        "ساختمان اداری",
                        "هتل و مجموعه اقامتی",
                        "سایر پروژه‌ها",
                      ].map((item, index) => (
                        <label key={item} className="cursor-pointer">
                          <input
                            type="radio"
                            name="projectType"
                            value={item}
                            checked={formData.projectType === item}
                            onChange={handleChange}
                            required={index === 0}
                            className="peer sr-only"
                          />

                          <div className="peer-focus-visible:ring-2 rounded-xl border border-stone-200 p-4 text-sm transition peer-checked:border-sang-gold peer-checked:bg-sang-gold/10 peer-checked:font-bold">
                            {item}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3 */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-sang-green">
                        سنگ در کدام بخش پروژه استفاده می‌شود؟
                      </h3>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {[
                          "نمای خارجی ساختمان",
                          "نمای داخلی ساختمان",
                          "محوطه‌سازی",
                        ].map((item) => (
                          <label key={item} className="cursor-pointer">
                            <input
                              type="radio"
                              name="application"
                              value={item}
                              checked={formData.application === item}
                              onChange={handleChange}
                              className="peer sr-only"
                            />

                            <div className="peer-focus-visible:ring-2 rounded-xl border border-stone-200 p-4 text-sm transition peer-checked:border-sang-gold peer-checked:bg-sang-gold/10 peer-checked:font-bold">
                              {item}
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {formData.application === "نمای داخلی ساختمان" && (
                      <div className="space-y-4 border-t border-stone-100 pt-6">
                        <h4 className="font-bold text-sang-green">
                          سنگ در کدام قسمت فضای داخلی استفاده می‌شود؟
                        </h4>

                        <div className="grid gap-3 sm:grid-cols-2">
                          {["کف داخلی", "دیوار داخلی", "راه‌پله"].map(
                            (item) => (
                              <label key={item} className="cursor-pointer">
                                <input
                                  type="radio"
                                  name="applicationDetail"
                                  value={item}
                                  checked={formData.applicationDetail === item}
                                  onChange={handleChange}
                                  className="peer sr-only"
                                />

                                <div className="peer-focus-visible:ring-2 rounded-xl border border-stone-200 p-4 text-sm transition peer-checked:border-sang-gold peer-checked:bg-sang-gold/10 peer-checked:font-bold">
                                  {item}
                                </div>
                              </label>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 4 */}
                {step === 3 && (
                  <div className="space-y-5">
                    <h3 className="text-lg font-bold text-sang-green">
                      بودجه موردنظر شما چقدر است؟
                    </h3>

                    <p className="text-sm leading-7 text-stone-500">
                      محدوده بودجه را وارد کنید. اگر هنوز مشخص نشده، می‌توانید
                      این مرحله را بدون وارد کردن مبلغ ادامه دهید.
                    </p>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        مبنای بودجه
                      </label>

                      <select
                        name="budgetUnit"
                        value={formData.budgetUnit}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-stone-200 bg-sang-cream px-4 py-3 outline-none focus:border-sang-gold"
                      >
                        <option value="">انتخاب مبنا</option>
                        <option value="هر متر مربع">هر متر مربع</option>
                        <option value="کل پروژه">کل پروژه</option>
                      </select>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-semibold">
                          حداقل بودجه
                        </label>

                        <input
                          type="text"
                          inputMode="numeric"
                          name="budgetMin"
                          value={formatAmount(formData.budgetMin)}
                          onChange={handleChange}
                          placeholder="به تومان"
                          className="w-full rounded-lg border border-stone-200 bg-sang-cream px-4 py-3 outline-none focus:border-sang-gold"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold">
                          حداکثر بودجه
                        </label>

                        <input
                          type="text"
                          inputMode="numeric"
                          name="budgetMax"
                          value={formatAmount(formData.budgetMax)}
                          onChange={handleChange}
                          placeholder="مثلاً ۵۰۰٬۰۰۰٬۰۰۰"
                          className="w-full rounded-lg border border-stone-200 bg-sang-cream px-4 py-3 outline-none focus:border-sang-gold"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Error */}
                {error && <p role="alert" className="mt-5 text-sm text-red-600">{error}</p>}

                {/* Navigation */}
                <div className="mt-10 flex items-center justify-between border-t border-stone-100 pt-6">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={step === 0}
                    className="rounded-lg border border-stone-200 px-6 py-3 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    مرحله قبل
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-sang-green px-7 py-3 text-sm font-bold text-white transition hover:bg-sang-dark"
                  >
                    {step === 3 ? "مشاهده نتیجه اولیه" : "مرحله بعد"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdvisorForm;
