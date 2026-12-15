import { ArrowLeft, BookOpen, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    title: "شناخت سنگ‌ها",
    description:
      "با ویژگی‌ها، کاربردها و محدودیت‌های انواع سنگ ساختمانی آشنا شوید.",
    linkLabel: "مطالعه دانشنامه",
    linkTo: "/encyclopedia",
    icon: BookOpen,
  },
  {
    title: "انتخاب متناسب با پروژه",
    description:
      "محل استفاده، شرایط پروژه و بودجه را بررسی کنید تا انتخاب آگاهانه‌تری داشته باشید.",
    linkLabel: "شروع راهنمای انتخاب",
    linkTo: "/#advisor-form",
    icon: SlidersHorizontal,
  },
  {
    title: "کارشناسی پیش از خرید",
    description:
      "سلامت سنگ، کیفیت فرآوری، دقت ابعاد و یکنواختی سورت را تخصصی ارزیابی کنید.",
    linkLabel: "آشنایی با خدمات کارشناسی",
    linkTo: "/#services",
    icon: ShieldCheck,
  },
];

function WhatWeDo() {
  return (
    <section
      id="about-hamyar-sang"
      aria-labelledby="about-hamyar-sang-title"
      className="relative overflow-hidden bg-sang-cream px-5 py-14 md:py-20"
    >
      <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-sang-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl text-right">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-sang-gold" aria-hidden="true" />
            <span className="text-xs font-bold text-sang-green md:text-sm">
              همیار سنگ در یک نگاه
            </span>
          </div>

          <h2
            id="about-hamyar-sang-title"
            className="text-2xl font-black leading-[1.7] text-sang-green md:text-3xl"
          >
            همیار سنگ چه کمکی به شما می‌کند؟
          </h2>

          <p className="mt-4 text-sm leading-8 text-stone-600 md:text-base md:leading-9">
            همیار سنگ بستری تخصصی برای شناخت و انتخاب آگاهانه سنگ‌های ساختمانی
            است. ما کمک می‌کنیم پیش از خرید، گزینه‌های متناسب با پروژه را بررسی
            کنید و در صورت نیاز، کیفیت و سلامت سنگ را با کارشناسی تخصصی بسنجید.
          </p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {features.map(({ title, description, linkLabel, linkTo, icon: Icon }) => (
            <article
              key={title}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sang-gold/60 hover:shadow-lg md:p-7"
            >
              <span
                className="absolute inset-x-0 top-0 h-1 bg-sang-gold/70"
                aria-hidden="true"
              />

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sang-green/10 text-sang-green">
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <h3 className="text-lg font-extrabold text-sang-green">
                {title}
              </h3>

              <p className="mt-3 mb-6 flex-1 text-sm leading-8 text-stone-600">
                {description}
              </p>

              <Link
                to={linkTo}
                className="inline-flex w-fit items-center gap-2 rounded-md text-sm font-bold text-sang-green transition hover:text-sang-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sang-gold"
              >
                {linkLabel}
                <ArrowLeft size={17} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatWeDo;
