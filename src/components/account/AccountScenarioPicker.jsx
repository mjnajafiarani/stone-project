import { accountScenarios } from "./accountPreviewData";

function AccountScenarioPicker({ value, onChange, idPrefix = "scenario" }) {
  return (
    <div className="rounded-xl border border-dashed border-sang-gold bg-white p-4">
      <p className="text-sm font-bold text-sang-green">تست نمایشی وضعیت حساب کاربری</p>
      <p className="mt-1 text-xs leading-6 text-stone-500">
        این دکمه‌ها فقط حالت‌های رابط کاربری را شبیه‌سازی می‌کنند؛ ورود واقعی،
        پیامک و دسترسی به حساب دیگران انجام نمی‌شود.
      </p>
      <div role="group" aria-label="انتخاب سناریوی آزمایشی حساب" className="mt-3 flex flex-wrap gap-2">
        {Object.entries(accountScenarios).map(([key, scenario]) => (
          <button
            key={key}
            id={`${idPrefix}-${key}`}
            type="button"
            aria-pressed={value === key}
            onClick={() => onChange(key)}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sang-gold ${
              value === key
                ? "border-sang-green bg-sang-green text-white"
                : "border-stone-200 bg-white text-stone-700 hover:border-sang-gold"
            }`}
          >
            {scenario.title}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 text-xs leading-6 text-stone-600">
        {accountScenarios[value].description}
      </p>
    </div>
  );
}

export default AccountScenarioPicker;
