import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[55vh] max-w-7xl flex-col items-center justify-center px-5 py-16 text-center">
      <p className="text-sm font-semibold text-sang-gold">خطای ۴۰۴</p>
      <h1 className="mt-3 text-3xl font-black text-sang-green">صفحه موردنظر پیدا نشد.</h1>
      <p className="mt-4 text-sm text-stone-500">ممکن است آدرس را اشتباه وارد کرده باشید.</p>
      <Link to="/" className="mt-7 rounded-lg bg-sang-green px-6 py-3 text-sm font-bold text-white transition hover:bg-sang-dark">
        بازگشت به صفحه اصلی
      </Link>
    </main>
  );
}

export default NotFoundPage;
