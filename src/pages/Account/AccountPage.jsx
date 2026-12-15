import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ClipboardList, Home, LockKeyhole, Pencil, UserRound } from "lucide-react";
import AccountScenarioPicker from "../../components/account/AccountScenarioPicker";
import { accountScenarios, exampleProjects } from "../../components/account/accountPreviewData";

function AccountPage() {
  const [scenario, setScenario] = useState("guest");
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("tab") === "projects" ? "projects" : "profile";
  const [draftName, setDraftName] = useState("");
  const [namePreview, setNamePreview] = useState("");
  const [error, setError] = useState("");
  const account = accountScenarios[scenario];
  const profile = account.profile;
  const isComplete = scenario === "complete" || (scenario === "incomplete" && Boolean(namePreview));
  const displayName = scenario === "complete" ? profile.fullName : namePreview;

  const changeScenario = (newScenario) => {
    setScenario(newScenario);
    setSearchParams({ tab: "profile" });
    setDraftName("");
    setNamePreview("");
    setError("");
  };

  const previewProfileUpdate = (event) => {
    event.preventDefault();
    if (draftName.trim().length < 3) {
      setError("لطفاً نام و نام خانوادگی را کامل کنید.");
      return;
    }
    setNamePreview(draftName.trim());
    setError("");
  };

  return (
    <main dir="rtl" className="min-h-[65vh] bg-sang-cream px-5 py-12 md:py-20">
      <div className="mx-auto max-w-5xl space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-sang-gold">HAMYAR SANG ACCOUNT</p>
            <h1 className="mt-2 text-2xl font-black text-sang-green md:text-3xl">حساب کاربری و پروژه‌های من</h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-600">
              نمونه طراحی پنل مشتری: تکمیل فقط اطلاعات ناقص، مشاهده پروفایل و فهرست پروژه‌های هر حساب.
            </p>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-4 py-2.5 text-sm font-bold text-sang-green hover:border-sang-gold">
            <Home className="h-4 w-4" aria-hidden="true" />
            صفحه اصلی
          </Link>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900">
          <b>محیط نمایشی:</b> حساب‌های زیر واقعی نیستند. هیچ کد تأییدی ارسال نمی‌شود،
          داده‌ای به سرور یا حافظه دائمی مرورگر نمی‌رود، و پروژه‌ها صرفاً نمونه هستند.
        </div>

        <AccountScenarioPicker value={scenario} onChange={changeScenario} idPrefix="account-page" />

        <div className="rounded-2xl bg-white p-5 shadow-sm md:p-8">
          <div role="tablist" aria-label="بخش‌های حساب کاربری" className="mb-7 flex flex-wrap gap-2 border-b border-stone-100 pb-4">
            <button type="button" role="tab" aria-selected={tab === "profile"} aria-controls="profile-panel"
              onClick={() => setSearchParams({ tab: "profile" })}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${tab === "profile" ? "bg-sang-green text-white" : "text-stone-600 hover:bg-sang-cream"}`}>
              <UserRound className="h-4 w-4" aria-hidden="true" />
              پروفایل من
            </button>
            <button type="button" role="tab" aria-selected={tab === "projects"} aria-controls="projects-panel"
              onClick={() => setSearchParams({ tab: "projects" })}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${tab === "projects" ? "bg-sang-green text-white" : "text-stone-600 hover:bg-sang-cream"}`}>
              <ClipboardList className="h-4 w-4" aria-hidden="true" />
              پروژه‌های من
            </button>
          </div>

          {tab === "profile" && (
            <section id="profile-panel" role="tabpanel" aria-label="پروفایل من" className="space-y-5">
              {scenario === "guest" ? (
                <div className="rounded-xl bg-sang-cream p-5">
                  <LockKeyhole className="h-7 w-7 text-sang-green" aria-hidden="true" />
                  <h2 className="mt-3 text-lg font-bold text-sang-green">هنوز وارد حساب نشده‌اید</h2>
                  <p className="mt-2 text-sm leading-7 text-stone-600">
                    در نسخه واقعی، ورود یا ایجاد حساب با تأیید شماره موبایل انجام می‌شود.
                    صرف وارد کردن شماره به معنای ورود یا دسترسی به حساب نیست.
                  </p>
                  <p className="mt-3 text-xs font-semibold text-sang-green">ورود پیامکی در این پیش‌نمایش فعال نیست.</p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-sang-green">مشخصات فردی (داده آزمایشی)</h2>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${isComplete ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-800"}`}>
                      {isComplete ? "پروفایل کامل" : "نیازمند تکمیل نام"}
                    </span>
                  </div>
                  <dl className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-sang-cream p-4">
                      <dt className="text-xs font-semibold text-stone-500">نام و نام خانوادگی</dt>
                      <dd className="mt-2 text-sm font-bold text-sang-green">{displayName || "تکمیل نشده"}</dd>
                    </div>
                    <div className="rounded-lg bg-sang-cream p-4">
                      <dt className="text-xs font-semibold text-stone-500">شماره موبایل فرضی و تأییدشده</dt>
                      <dd dir="ltr" className="mt-2 text-right text-sm font-bold text-sang-green">{profile.mobileMasked}</dd>
                    </div>
                  </dl>
                  {scenario === "incomplete" && !namePreview && (
                    <form onSubmit={previewProfileUpdate} className="rounded-xl border border-stone-200 p-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-sang-green">
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                        فقط فیلد ناقص را تکمیل کنید
                      </div>
                      <label htmlFor="demo-profile-full-name" className="mt-4 mb-2 block text-sm font-semibold text-stone-700">نام و نام خانوادگی</label>
                      <input id="demo-profile-full-name" value={draftName} maxLength={100} required autoComplete="off"
                        onChange={(event) => { setDraftName(event.target.value); setError(""); }}
                        placeholder="مثلاً علی رضایی"
                        className="w-full max-w-md rounded-lg border border-stone-200 px-4 py-3 outline-none focus:border-sang-gold" />
                      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
                      <div className="mt-4">
                        <button type="submit" className="rounded-lg bg-sang-green px-5 py-3 text-sm font-bold text-white hover:bg-sang-dark">
                          تکمیل نمایشی پروفایل
                        </button>
                      </div>
                    </form>
                  )}
                  {scenario === "incomplete" && namePreview && (
                    <p role="status" className="rounded-lg bg-green-50 p-4 text-sm leading-7 text-green-800">
                      نام در همین صفحه برای نمایش تکمیل شد؛ در حساب واقعی ذخیره نشده است.
                    </p>
                  )}
                  {scenario === "complete" && (
                    <p className="text-sm leading-7 text-stone-600">مشخصات آزمایشی کامل هستند؛ فرم کارشناسی نباید دوباره نام یا شماره موبایل بخواهد.</p>
                  )}
                </>
              )}
            </section>
          )}

          {tab === "projects" && (
            <section id="projects-panel" role="tabpanel" aria-label="پروژه‌های من" className="space-y-4">
              <h2 className="text-lg font-bold text-sang-green">پروژه‌های من</h2>
              {scenario === "guest" ? (
                <div className="rounded-xl bg-sang-cream p-5 text-sm leading-7 text-stone-600">
                  برای دیدن پروژه‌های شخصی در نسخه واقعی ابتدا باید به حساب تأییدشده وارد شوید.
                  در این پیش‌نمایش هیچ داده اختصاصی وجود ندارد.
                </div>
              ) : (
                <>
                  <p className="text-sm leading-7 text-stone-600">
                    نمونه کارت‌های داشبورد. هیچ‌یک از این پروژه‌ها ثبت نشده‌اند و پروژه فعلی فرم هم هنوز ذخیره نمی‌شود.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {exampleProjects.map((project) => (
                      <article key={project.id} className="rounded-xl border border-stone-200 p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-bold text-sang-green">{project.title}</h3>
                          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">{project.status}</span>
                        </div>
                        <p className="mt-3 text-sm text-stone-600">موقعیت: {project.location}</p>
                        <p className="mt-1 text-sm text-stone-600">کاربرد: {project.application}</p>
                        <p className="mt-3 text-xs text-stone-400">شناسه نمایشی: {project.id}</p>
                      </article>
                    ))}
                  </div>
                </>
              )}
              <a href="/#advisor-form" className="inline-flex rounded-lg bg-sang-green px-5 py-3 text-sm font-bold text-white hover:bg-sang-dark">
                تکمیل فرم پروژه جدید در صفحه اصلی
              </a>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

export default AccountPage;
