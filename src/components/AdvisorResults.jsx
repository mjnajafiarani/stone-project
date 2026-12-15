import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  ClipboardList,
  Pencil,
  RotateCcw,
} from "lucide-react";


// فهرست مطالعه است، نه فهرست سنگ‌های توصیه‌شده برای پروژه.
const stoneFamilies = [
  { name: "تراورتن", slug: "travertine" },
  { name: "مرمریت", slug: "marble" },
  { name: "چینی و کریستال", slug: "crystal" },
  { name: "مرمر", slug: "onyx" },
  { name: "گرانیت", slug: "granite" },
];

function formatBudget(formData) {
  const { budgetMin, budgetMax, budgetUnit } = formData;
  if (!budgetMin && !budgetMax) return "مشخص نشده";
  const format = (value) => new Intl.NumberFormat("fa-IR").format(BigInt(value));
  const min = budgetMin ? format(budgetMin) : "بدون حداقل";
  const max = budgetMax ? format(budgetMax) : "بدون حداکثر";
  return `${min} تا ${max} تومان${budgetUnit ? ` (${budgetUnit})` : ""}`;
}

function AdvisorResults({ formData, onEdit, onReset }) {
  const projectSummary = [
    { label: "موقعیت پروژه", value: `${formData.province}، ${formData.city}` },
    { label: "شرایط اقلیمی", value: formData.climate },
    { label: "نوع پروژه", value: formData.projectType },
    { label: "محل استفاده", value: formData.application },
    ...(formData.applicationDetail
      ? [{ label: "جزئیات اجرا", value: formData.applicationDetail }]
      : []),
    { label: "بودجه", value: formatBudget(formData) },
  ];

  return (
    <div dir="rtl" className="space-y-8">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-right">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <h3 className="font-bold text-sang-green">پیش از انتخاب، این موارد را از فروشنده بخواهید</h3>
            <p className="mt-2 text-sm leading-7 text-stone-700">
              {formData.application === "نمای خارجی ساختمان" ? "برای نما، نمونه طیف رنگ کل بار و مدارک فنی مرتبط با اقلیم پروژه را درخواست کنید." :
                formData.application === "محوطه‌سازی" ? "برای محوطه، مشخصات پرداخت سطح، نمونه در حالت خیس و داده‌های آزمون لغزش را درخواست کنید." :
                formData.applicationDetail === "دیوار داخلی" ? "برای دیوار، تصویر چیدمان چند قطعه در نور مشابه فضای پروژه را بخواهید." : "برای کف و پله، مشخصات سایش و لغزش و جزئیات پرداخت را از فروشنده بگیرید."}
              {" "}این فهرست تأیید فنی نیست. تا ثبت نهایی، اطلاعات برای تیم ارسال نمی‌شود.
            </p>
          </div>
        </div>
      </div>

      <section aria-labelledby="advisor-summary-title">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-sang-green" aria-hidden="true" />
            <h3 id="advisor-summary-title" className="text-lg font-black text-sang-green">
              خلاصه پروژه شما
            </h3>
          </div>
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-200 px-4 py-2 text-sm font-bold text-sang-green transition hover:bg-sang-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sang-gold"
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
            ویرایش مشخصات
          </button>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2">
          {projectSummary.map(({ label, value }) => (
            <div key={label} className="min-w-0 rounded-xl bg-sang-cream p-4">
              <dt className="text-xs font-semibold text-stone-500">{label}</dt>
              <dd className="mt-1 break-words text-sm font-bold leading-7 text-sang-green">
                {value || "مشخص نشده"}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="advisor-families-title" className="border-t border-stone-100 pt-7">
        <div className="mb-4 flex items-start gap-2">
          <BookOpen className="mt-1 h-5 w-5 shrink-0 text-sang-gold" aria-hidden="true" />
          <div>
            <h3 id="advisor-families-title" className="text-lg font-black text-sang-green">
              آشنایی با خانواده‌های سنگ
            </h3>
            <p className="mt-1 text-sm leading-7 text-stone-500">
              این فهرست صرفاً برای مطالعه است؛ ترتیب آن رتبه‌بندی یا پیشنهاد برای پروژه شما نیست.
            </p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {stoneFamilies.map((family) => (
            <Link
              key={family.slug}
              to={`/encyclopedia/${family.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-stone-200 p-4 transition hover:border-sang-gold hover:bg-sang-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sang-gold"
            >
              <span className="text-sm font-bold text-sang-green">{family.name}</span>
              <span className="inline-flex items-center gap-1 text-xs text-stone-500 group-hover:text-sang-green">
                مطالعه در صفحه جدید
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Link className="block rounded-xl bg-sang-green p-4 text-center font-bold text-white" to="/request?type=choice" state={{city:formData.city,notes:projectSummary.map(row=>row.label+" — "+row.value).join("\n")}}>ادامه با این مشخصات و درخواست تماس</Link>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-6">
        <p className="max-w-lg text-xs leading-6 text-stone-500">
          توصیه نهایی درباره سنگ و فرآوری آن باید با اطلاعات فنی معتبر و بررسی کارشناس انجام شود.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-lg border border-stone-200 px-4 py-3 text-sm font-semibold text-stone-600 hover:bg-sang-cream"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          شروع پروژه جدید
        </button>
      </div>
    </div>
  );
}

export default AdvisorResults;
