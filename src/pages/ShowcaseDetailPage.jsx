import { ArrowRight, MapPin, Layers3, Award } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { formatDemoPrice, getShowcaseProduct, stoneFamilySlugs } from "../data/showcaseProducts";
import ShowcaseGradeBadge from "../components/showcase/ShowcaseGradeBadge";

function ShowcaseDetailPage() {
  const { slug } = useParams();
  const stone = getShowcaseProduct(slug);

  if (!stone) {
    return (
      <main className="mx-auto min-h-[55vh] max-w-7xl px-5 py-20 text-center" dir="rtl">
        <h1 className="text-3xl font-black text-sang-green">این نمونه سنگ پیدا نشد</h1>
        <p className="mt-4 text-sm text-stone-600">ممکن است آدرس نمونه تغییر کرده باشد.</p>
        <Link to="/stone-prices" className="mt-7 inline-flex rounded-xl bg-sang-green px-6 py-3 text-sm font-bold text-white">
          بازگشت به ویترین
        </Link>
      </main>
    );
  }

  const familySlug = stoneFamilySlugs[stone.type];

  return (
    <main dir="rtl" className="min-h-[65vh] bg-sang-cream px-5 py-12 md:py-20">
      <div className="mx-auto max-w-7xl">
        <Link to="/stone-prices" className="inline-flex items-center gap-2 text-sm font-semibold text-sang-green transition hover:text-sang-gold">
          <ArrowRight size={18} />
          بازگشت به ویترین سنگ
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className={`overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm ${stone.texture}`}>
            <img src={stone.image} alt={stone.imageAlt} className="aspect-[4/3] w-full object-cover" />
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:p-9">
            <p className="text-xs font-bold text-sang-gold">مشخصات نمونه ویترین</p>
            <h1 className="mt-3 text-3xl font-black leading-relaxed text-sang-green md:text-4xl">{stone.name}</h1>
            <p className="mt-3 text-sm text-stone-500">تصویر، درجه‌بندی و قیمت نمونه؛ بدون تأیید کارشناسی یا موجودی بازار</p>

            <dl className="mt-8 divide-y divide-stone-100 rounded-2xl border border-stone-200 px-5">
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="inline-flex items-center gap-2 text-sm text-stone-500"><Layers3 size={17} className="text-sang-gold" /> خانواده سنگ</dt>
                <dd className="text-sm font-bold text-sang-green">{stone.type}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="inline-flex items-center gap-2 text-sm text-stone-500"><MapPin size={17} className="text-sang-gold" /> منطقه</dt>
                <dd className="text-sm font-bold text-sang-green">{stone.region}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="inline-flex items-center gap-2 text-sm text-stone-500"><Award size={17} className="text-sang-gold" /> رده و زیر‌درجه نمونه</dt>
                <dd><ShowcaseGradeBadge stone={stone} /></dd>
              </div>
            </dl>

            <div className="mt-6 rounded-2xl bg-sang-cream p-5">
              <p className="text-sm text-stone-600">قیمت صرفاً نمایشی هر مترمربع</p>
              <p className="mt-2 text-2xl font-black text-sang-green">
                {formatDemoPrice(stone.demoPrice)} <span className="text-sm font-medium">تومان</span>
              </p>
              <p className="mt-3 text-xs leading-7 text-stone-500">این مبلغ قیمت روز یا قیمت قابل استناد برای خرید نیست.</p>
            </div>

            <Link to="/request?type=price" state={{notes: "موضوع بررسی: " + stone.name}} className="mt-5 block rounded-xl bg-sang-green p-4 text-center text-white">بررسی پیش‌فاکتور این نوع سنگ</Link>
            {familySlug && (
              <Link to={`/encyclopedia/${familySlug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sang-green underline underline-offset-4 transition hover:text-sang-gold">
                آشنایی با خانواده {stone.type} در دانشنامه
              </Link>
            )}
          </div>
        </div>

        <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
          <h2 className="text-xl font-black text-sang-green">اطلاعات فنی و فرآوری</h2>
          <p className="mt-3 text-sm leading-9 text-stone-600">
            نوع برش، ابعاد، ضخامت، نوع فرآوری، تصاویر بیشتر و موجودی این نمونه هنوز به‌صورت تأییدشده ثبت نشده‌اند.
            بعد از راه‌اندازی مدیریت محصولات، این قسمت برای همه سنگ‌ها از اطلاعات همان محصول تکمیل می‌شود.
          </p>
        </section>
      </div>
    </main>
  );
}

export default ShowcaseDetailPage;
