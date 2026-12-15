import { Layers3 } from "lucide-react";
import { Link } from "react-router-dom";

const navigationLinks = [
  { title: "صفحه اصلی", to: "/" },
  { title: "راهنمای انتخاب سنگ", to: "/#advisor-form" },
  { title: "دانشنامه سنگ", to: "/encyclopedia" },
  { title: "خدمات کارشناسی", to: "/#services" },
  { title: "مراحل کارشناسی", to: "/#inspection-process" },
];

const currentYear = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
}).format(new Date());

function Footer() {
  return (
    <footer id="contact" className="bg-sang-dark px-5 pt-16 text-white md:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="mb-6 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sang-green text-sang-gold-light">
                <Layers3 size={26} />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">همیار سنگ</h3>
                <p className="mt-1 text-xs text-stone-400">کارشناسی سنگ در محلات</p>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-8 text-stone-400">
              همراه شما در انتخاب آگاهانه سنگ ساختمانی؛ با بررسی تخصصی کیفیت و سلامت سنگ پیش از خرید.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-6 text-base font-bold text-white">دسترسی سریع</h3>
            <ul className="space-y-4">
              {navigationLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-stone-400 transition hover:text-sang-gold-light">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-6 text-base font-bold text-white">هماهنگی و پیگیری</h3>
            <div className="grid gap-4 text-sm">
              <Link to="/request">درخواست تماس کارشناس</Link>
              <Link to="/track">پیگیری با کد پرونده</Link>
              <Link to="/report">نمونه گزارش بازرسی</Link>
            </div>
          </div>
          <div className="lg:col-span-2 grid content-start gap-4 text-sm">
            <Link to="/trust">درباره تیم و منافع مالی</Link>
            <Link to="/compare">نقدی یا اقساطی؟</Link>
          </div>
        </div>
        <div className="flex items-center justify-center py-6">
          <p className="text-center text-xs text-stone-500">
            © {currentYear} همیار سنگ | تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
