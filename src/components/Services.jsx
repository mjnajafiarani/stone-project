
const services = [
  {
    number: "01",
    label: "سلامت فیزیکی",
    title: "بررسی ظاهری سنگ",
    description:
      "بررسی سطح قطعات در دسترس و ثبت نشانه‌های قابل مشاهده. عیوب پنهان نیازمند بررسی تکمیلی‌اند.",
    features: [
      "شناسایی شال و ترک‌های مویی",
      "بررسی غده و رگه‌های سست",
      "ارزیابی شکستگی و آسیب‌های فیزیکی",
    ],
  },
  {
    number: "02",
    label: "کیفیت فرآوری",
    title: "کنترل کیفیت فرآوری",
    description:
      "ارزیابی کیفیت عملیات انجام‌شده روی سنگ در کارخانه و بررسی مواد مصرفی.",
    features: [
      "بررسی کیفیت ساب و درخشندگی",
      "کنترل رزین و اپوکسی",
      "بررسی توری پشت سنگ",
    ],
  },
  {
    number: "03",
    label: "دقت ابعاد",
    title: "اندازه‌گیری و کنترل ابعاد",
    description:
      "بررسی دقت ابعادی سنگ‌ها برای اطمینان از کیفیت و سهولت اجرای آن‌ها.",
    features: [
      "اندازه‌گیری ضخامت",
      "بررسی گونیا بودن لبه‌ها",
      "کنترل لب‌پریدگی و شکستگی",
    ],
  },
  {
    number: "04",
    label: "یکنواختی سورت",
    title: "ارزیابی کیفیت سورت",
    description:
      "بررسی هماهنگی ظاهری قطعات سنگ و میزان اختلاف رنگ و طرح در یک پالت.",
    features: [
      "بررسی بازی رنگ",
      "ارزیابی تخلخل سطحی",
      "کنترل یکنواختی طرح و بافت",
    ],
  },
];

function Services() {
  return (
    <section
      id="services"
      className="bg-white px-5 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-sang-gold" />

            <span className="text-sm font-bold text-sang-gold">
              دامنه بازدید
            </span>

            <span className="h-[2px] w-8 bg-sang-gold" />
          </div>

          <h2 className="text-2xl font-black text-sang-green md:text-4xl">
            در کارشناسی سنگ چه چیزهایی بررسی می‌شود؟
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-stone-500 md:text-base">
            نمونه‌های در دسترس پیش از بارگیری، از نظر سلامت فیزیکی،
            کیفیت فرآوری، دقت ابعاد و یکنواختی سورت بررسی می‌شود.
          </p>

        </div>

        {/* Services Cards */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {services.map((service) => (
            <article
              key={service.number}
              className="group rounded-2xl border border-stone-200 bg-sang-cream p-6 transition duration-300 hover:-translate-y-1 hover:border-sang-gold/60 hover:shadow-xl"
            >

              {/* Card Header */}
              <div className="mb-7 flex items-center justify-between">

                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sang-green text-lg font-black text-sang-gold-light">
                  {service.number}
                </span>

                <span className="rounded-full bg-sang-gold/10 px-3 py-2 text-xs font-semibold text-sang-gold">
                  {service.label}
                </span>

              </div>

              {/* Card Content */}
              <h3 className="text-lg font-extrabold leading-8 text-sang-green">
                {service.title}
              </h3>

              <p className="mt-3 min-h-20 text-sm leading-7 text-stone-500">
                {service.description}
              </p>

              {/* Features */}
              <div className="mt-6 border-t border-stone-200 pt-5">

                <ul className="space-y-4">

                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-xs leading-6 text-stone-600"
                    >
                      <span className="mt-1 text-sang-gold">
                        ✓
                      </span>

                      {feature}
                    </li>
                  ))}

                </ul>

              </div>

            </article>
          ))}

        </div>

        {/* Bottom Banner */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-sang-green p-7 md:flex-row md:px-10">

          <div>
            <h3 className="text-xl font-bold text-white">
              محموله با نمونه انتخابی شما چقدر تطابق دارد؟
            </h3>

            <p className="mt-3 text-sm leading-7 text-stone-300">
              کارشناسی تخصصی بار سنگ، پیش از بارگیری در کارخانه.
            </p>
          </div>

          <a
            href="/request?type=visit"
            className="shrink-0 rounded-lg bg-sang-gold px-7 py-4 text-sm font-bold text-white transition hover:bg-sang-gold-light hover:text-sang-dark"
          >
            ثبت درخواست کارشناسی
          </a>

        </div>

      </div>
    </section>
  );
}

export default Services;
