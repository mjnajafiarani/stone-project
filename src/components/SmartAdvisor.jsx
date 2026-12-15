
function SmartAdvisor() {
  const features = [
    "بررسی شرایط اقلیمی و جغرافیایی پروژه",
    "تطبیق ویژگی‌های سنگ با محل اجرا",
    "توجه به بودجه و محدودیت‌های پروژه",
    "ارائه دلایل فنی و جمع‌بندی کارشناسی",
  ];

  return (
    <section
      id="smart-advisor"
      className="bg-white px-5 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid overflow-hidden rounded-3xl bg-sang-green shadow-xl lg:grid-cols-2">

          {/* Content */}
          <div className="flex flex-col justify-center p-7 md:p-12">

            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-sang-gold" />

              <span className="text-sm font-semibold text-sang-gold-light">
                دستیار هوشمند انتخاب سنگ
              </span>
            </div>

            <h2 className="text-2xl font-black leading-[1.8] text-white md:text-4xl">
              انتخاب سنگ مناسب،
              <span className="block text-sang-gold-light">
                متناسب با پروژه شما
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-stone-300 md:text-base">
              هر پروژه شرایط خاص خودش را دارد. با بررسی
              موقعیت جغرافیایی، نوع کاربری و بودجه،
              مناسب‌ترین گزینه‌های سنگ را شناسایی کنید.
            </p>

            {/* Features */}
            <ul className="mt-7 space-y-4">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 text-sm text-stone-200"
                >
                  <span className="text-sang-gold">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-9">
              <a
                href="#advisor-form"
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-sang-gold px-7 py-4 text-sm font-bold text-white transition hover:bg-sang-gold-light hover:text-sang-dark"
              >
                شروع راهنمای انتخاب سنگ
                <span>←</span>
              </a>

              <p className="mt-3 text-xs text-stone-400">
                با پاسخ به چند پرسش درباره پروژه خود شروع کنید.
              </p>
            </div>

          </div>

          {/* Visual Panel */}
          <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-sang-dark p-8 md:min-h-[450px]">

            {/* Decorative Circles */}
            <div className="absolute h-72 w-72 rounded-full border border-sang-gold/20" />
            <div className="absolute h-56 w-56 rounded-full border border-sang-gold/20" />

            {/* Analysis Card */}
            <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-sm">

              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm font-bold text-white">
                  تحلیل تناسب پروژه
                </span>

                <span className="rounded-full bg-sang-gold/20 px-3 py-1 text-xs text-sang-gold-light">
                  Stone Advisor
                </span>
              </div>

              <div className="space-y-5">

                {[
                  { label: "موقعیت جغرافیایی", icon: "01" },
                  { label: "نوع کاربری پروژه", icon: "02" },
                  { label: "محل اجرای سنگ", icon: "03" },
                  { label: "محدوده بودجه", icon: "04" },
                ].map((item) => (
                  <div
                    key={item.icon}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sang-gold/20 text-sm font-bold text-sang-gold-light">
                      {item.icon}
                    </span>

                    <span className="text-sm text-stone-200">
                      {item.label}
                    </span>
                  </div>
                ))}

              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-sang-gold-light">
                <span className="h-2 w-2 rounded-full bg-sang-gold" />
                تحلیل و بررسی تخصصی پروژه
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default SmartAdvisor;
