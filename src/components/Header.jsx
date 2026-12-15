import { useState } from "react";
import { Menu, ClipboardList, X } from "lucide-react";
import { Link } from "react-router-dom";

const navItems = [
  {title:"نمونه گزارش", to:"/report"},
  { title: "دانشنامه سنگ", to: "/encyclopedia" },
  { title: "راهنمای انتخاب", to: "/#advisor-form" },
  { title: "خدمات کارشناسی", to: "/#services" },
  { title: "مقایسه هزینه", to: "/compare" },
  { title: "تعرفه و بی‌طرفی", to: "/trust" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white" dir="rtl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4">
        <Link to="/" onClick={closeMenu} className="flex shrink-0 items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sang-green text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
              <path d="m12 3 9 5-9 5-9-5 9-5Z" />
              <path d="m3 12 9 5 9-5" />
              <path d="m3 16 9 5 9-5" />
            </svg>
          </div>
          <div>
            <div className="text-xl font-black text-sang-green">همیار سنگ</div>
            <p className="text-[10px] text-stone-500">کارشناسی سنگ در محلات</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="ناوبری اصلی">
          {navItems.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              onClick={closeMenu}
              className="whitespace-nowrap text-sm text-stone-600 transition hover:text-sang-gold focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sang-gold"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <Link
            to="/track"
            onClick={closeMenu}
            aria-label="پیگیری درخواست"
            title="پیگیری درخواست"
            className="inline-flex h-10 px-2 gap-1 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-sang-cream text-sang-green transition hover:border-sang-gold hover:bg-sang-green hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sang-gold"
          >
            <ClipboardList className="h-5 w-5" aria-hidden="true" /><span className="text-xs">پیگیری</span>
          </Link>

          <Link
            to="/request"
            onClick={closeMenu}
            className="hidden whitespace-nowrap rounded-lg bg-sang-gold px-4 py-3 text-sm font-bold text-sang-dark transition hover:bg-sang-green hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sang-green md:inline-flex"
          >
            ثبت درخواست کارشناسی
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "بستن منوی سایت" : "باز کردن منوی سایت"}
            aria-expanded={menuOpen}
            aria-controls="header-mobile-menu"
            className="rounded-lg border border-stone-200 p-2 text-sang-green hover:bg-sang-cream focus-visible:outline-2 focus-visible:outline-sang-gold xl:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="header-mobile-menu" aria-label="ناوبری موبایل" className="border-t border-stone-200 bg-white px-5 py-4 xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm text-stone-700 hover:bg-sang-cream hover:text-sang-green"
              >
                {item.title}
              </Link>
            ))}
            <Link
              to="/request"
              onClick={closeMenu}
              className="mt-2 rounded-lg bg-sang-gold px-4 py-3 text-center text-sm font-bold text-sang-dark hover:bg-sang-green hover:text-white"
            >
              ثبت درخواست کارشناسی
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
