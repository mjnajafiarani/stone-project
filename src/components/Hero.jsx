import heroStone from "../assets/images/hero-stone.webp";

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-sang-dark"
    >
      {/* Background Image */}
      <img
        src={heroStone}
        alt="بافت طبیعی سنگ تراورتن"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-0 bg-linear-to-l from-sang-dark/95 via-sang-dark/80 to-sang-dark/75 md:to-sang-dark/35" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl items-center px-5 py-12 md:py-20">
        <div className="max-w-3xl text-right">
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-sang-gold" />

            <span className="text-sm font-medium text-sang-gold-light">
              همراه خریدار در بازار سنگ محلات
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-black leading-[1.7] text-white md:text-5xl">
            از انتخاب سنگ
            <br />
            <span className="text-sang-gold-light">
              تا بررسی بار در کارخانه
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-sm leading-8 text-stone-300 md:text-base">
            کاربرد و بودجه را مشخص کنید، پیشنهاد فروشنده را بسنجید یا پیش از
            ارسال، تطابق محموله با نمونه را در محل بررسی کنید.
          </p>

          {/* Buttons */}
          <div className="mt-9 grid gap-3 text-center md:flex md:flex-wrap">
            <a
              href="#advisor-form"
              className="rounded-lg bg-sang-gold px-7 py-4 text-sm font-bold text-sang-dark transition hover:bg-sang-gold-light hover:text-sang-dark"
            >
              هنوز سنگ انتخاب نکرده‌ام
            </a>

            <a
              href="/request?type=price"
              className="rounded-lg border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
            >
              پیش‌فاکتور دارم
            </a>

            <a
              className="rounded-lg border border-white/50 px-6 py-4 text-sm font-bold text-white hover:bg-white/10"
              href="/request?type=visit"
            >
              بازرسی پیش از بارگیری
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-xs text-stone-300">
            <a
              className="underline underline-offset-4 text-white"
              href="/compare"
            >
              مقایسه نقد و اقساط
            </a>
            <a
              className="underline underline-offset-4 text-white"
              href="/report"
            >
              نمونه گزارش بازرسی
            </a>
            <a
              className="underline underline-offset-4 text-white"
              href="/trust"
            >
              حق کارشناسی و پورسانت چگونه تعیین می‌شود؟
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
