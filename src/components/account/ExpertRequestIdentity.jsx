import { useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardCheck, ShieldCheck, UserRoundCheck } from "lucide-react";
import AccountScenarioPicker from "./AccountScenarioPicker";
import { accountScenarios, maskMobile, validIranMobile } from "./accountPreviewData";

const emptyFields = { fullName: "", mobile: "" };

function ExpertRequestIdentity() {
  const [scenario, setScenario] = useState("guest");
  const [view, setView] = useState("closed");
  const [visitor, setVisitor] = useState(emptyFields);
  const [missingName, setMissingName] = useState("");
  const [otherContact, setOtherContact] = useState(false);
  const [other, setOther] = useState(emptyFields);
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");

  const profile = accountScenarios[scenario].profile;
  const isGuest = scenario === "guest";
  const shouldAskName = scenario === "incomplete";

  const closeRequest = () => {
    setView("closed");
    setVisitor(emptyFields);
    setMissingName("");
    setOtherContact(false);
    setOther(emptyFields);
    setNotes("");
    setConsent(false);
    setError("");
  };

  const changeScenario = (newScenario) => {
    setScenario(newScenario);
    setView("closed");
    setVisitor(emptyFields);
    setMissingName("");
    setOtherContact(false);
    setOther(emptyFields);
    setNotes("");
    setConsent(false);
    setError("");
  };

  const updatePair = (setter, field) => (event) => {
    setter((previous) => ({ ...previous, [field]: event.target.value }));
    setError("");
  };

  const startPreview = (event) => {
    event.preventDefault();
    if (isGuest && visitor.fullName.trim().length < 3) {
      setError("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }
    if (isGuest && !validIranMobile(visitor.mobile)) {
      setError("شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.");
      return;
    }
    if (shouldAskName && missingName.trim().length < 3) {
      setError("برای تکمیل پروفایل نمونه، نام و نام خانوادگی را وارد کنید.");
      return;
    }
    if (otherContact && other.fullName.trim().length < 3) {
      setError("نام مخاطب پروژه را وارد کنید.");
      return;
    }
    if (otherContact && !validIranMobile(other.mobile)) {
      setError("شماره مخاطب پروژه باید ۱۱ رقم و با ۰۹ شروع شود.");
      return;
    }
    if (!consent) {
      setError("برای مرور درخواست، موافقت با پیگیری تماس را مشخص کنید.");
      return;
    }
    setError("");
    setView("review");
  };

  const requestName = otherContact
    ? other.fullName.trim()
    : isGuest
      ? visitor.fullName.trim()
      : shouldAskName
        ? missingName.trim()
        : profile?.fullName;
  const requestMobile = otherContact
    ? maskMobile(other.mobile)
    : isGuest
      ? maskMobile(visitor.mobile)
      : profile?.mobileMasked;

  return (
    <section aria-labelledby="advisor-expert-title" className="rounded-2xl bg-sang-cream p-5 md:p-7">
      <div className="flex items-start gap-3">
        <UserRoundCheck className="mt-1 h-6 w-6 shrink-0 text-sang-green" aria-hidden="true" />
        <div>
          <h3 id="advisor-expert-title" className="text-lg font-black text-sang-green">
            درخواست بررسی تخصصی پروژه
          </h3>
          <p className="mt-2 text-sm leading-7 text-stone-600">
            این مسیر اختیاری است. در نسخه نهایی، مشخصات حساب تأییدشده
            دوباره پرسیده نمی‌شوند و فقط اطلاعات ناقص یا مخاطب متفاوت پروژه تکمیل خواهد شد.
          </p>
        </div>
      </div>

      <div className="mt-5">
        <AccountScenarioPicker value={scenario} onChange={changeScenario} idPrefix="advisor-account" />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Link to="/account" className="text-sm font-semibold text-sang-green underline underline-offset-4 hover:text-sang-gold">
          مشاهده پیش‌نمایش پروفایل و پروژه‌های من
        </Link>
        {view === "closed" && (
          <button
            type="button"
            onClick={() => setView("form")}
            className="rounded-xl bg-sang-green px-5 py-3 text-sm font-bold text-white transition hover:bg-sang-dark"
          >
            ادامه درخواست کارشناسی (نمایشی)
          </button>
        )}
      </div>

      {view === "form" && (
        <form onSubmit={startPreview} className="mt-5 space-y-5 rounded-xl bg-white p-4 md:p-6">
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-900">
            پیش‌نمایش فرانت‌اند: شماره‌ها تأیید نمی‌شوند؛ اطلاعات ثبت، ارسال یا ذخیره نمی‌شوند.
            در نسخه نهایی، ورود با کد پیامک پیش از ثبت کارشناسی ضروری خواهد بود.
          </div>

          {isGuest && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-sang-green">اطلاعات اولیه مهمان</h4>
              <p className="text-xs leading-6 text-stone-500">
                برای استفاده واقعی از حساب، پس از دریافت شماره باید احراز هویت پیامکی انجام شود.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="guest-full-name" className="mb-2 block text-sm font-semibold">نام و نام خانوادگی</label>
                  <input id="guest-full-name" name="guestName" autoComplete="name" maxLength={100} required
                    value={visitor.fullName} onChange={updatePair(setVisitor, "fullName")}
                    className="w-full rounded-lg border border-stone-200 px-3 py-3 outline-none focus:border-sang-gold" />
                </div>
                <div>
                  <label htmlFor="guest-mobile" className="mb-2 block text-sm font-semibold">شماره موبایل</label>
                  <input id="guest-mobile" name="guestMobile" type="tel" inputMode="tel" autoComplete="tel-national"
                    dir="ltr" maxLength={18} required placeholder="09123456789"
                    value={visitor.mobile} onChange={updatePair(setVisitor, "mobile")}
                    className="w-full rounded-lg border border-stone-200 px-3 py-3 text-right outline-none focus:border-sang-gold" />
                </div>
              </div>
            </div>
          )}

          {!isGuest && (
            <div className="rounded-lg border border-stone-200 bg-stone-50 p-4">
              <h4 className="text-sm font-bold text-sang-green">اطلاعات حساب فرضی</h4>
              <p className="mt-2 text-sm text-stone-700">
                شماره تأییدشده در سناریو: <b dir="ltr" className="inline-block">{profile.mobileMasked}</b>
              </p>
              {scenario === "complete" ? (
                <p className="mt-1 text-sm text-stone-700">نام: {profile.fullName} (نیازی به ورود مجدد نیست)</p>
              ) : (
                <div className="mt-4">
                  <label htmlFor="missing-full-name" className="mb-2 block text-sm font-semibold">
                    تکمیل نام و نام خانوادگی (تنها فیلد ناقص)
                  </label>
                  <input id="missing-full-name" name="missingName" value={missingName} required maxLength={100}
                    onChange={(event) => { setMissingName(event.target.value); setError(""); }}
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-3 outline-none focus:border-sang-gold" />
                </div>
              )}
            </div>
          )}

          {!isGuest && (
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-7 text-stone-700">
              <input type="checkbox" checked={otherContact} className="mt-1 h-4 w-4 accent-sang-green"
                onChange={(event) => { setOtherContact(event.target.checked); setError(""); }} />
              مخاطب این پروژه با صاحب حساب متفاوت است.
            </label>
          )}

          {otherContact && !isGuest && (
            <div className="grid gap-4 rounded-lg border border-stone-200 p-4 sm:grid-cols-2">
              <div>
                <label htmlFor="other-full-name" className="mb-2 block text-sm font-semibold">نام مخاطب پروژه</label>
                <input id="other-full-name" required maxLength={100} value={other.fullName}
                  onChange={updatePair(setOther, "fullName")}
                  className="w-full rounded-lg border border-stone-200 px-3 py-3 outline-none focus:border-sang-gold" />
              </div>
              <div>
                <label htmlFor="other-mobile" className="mb-2 block text-sm font-semibold">موبایل مخاطب پروژه</label>
                <input id="other-mobile" required type="tel" inputMode="tel" dir="ltr" maxLength={18}
                  placeholder="09123456789" value={other.mobile} onChange={updatePair(setOther, "mobile")}
                  className="w-full rounded-lg border border-stone-200 px-3 py-3 text-right outline-none focus:border-sang-gold" />
              </div>
              <p className="text-xs leading-6 text-stone-500 sm:col-span-2">
                در نسخه واقعی، اعتبار و رضایت مخاطب متفاوت نیز باید در فرایند تماس بررسی شود.
              </p>
            </div>
          )}

          <div>
            <label htmlFor="advisor-notes" className="mb-2 block text-sm font-semibold">توضیحات تکمیلی (اختیاری)</label>
            <textarea id="advisor-notes" rows={3} maxLength={1000} value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="جزئیات موردنظر برای بررسی تخصصی"
              className="w-full resize-y rounded-lg border border-stone-200 px-3 py-3 outline-none focus:border-sang-gold" />
          </div>
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-stone-200 p-4 text-sm leading-7 text-stone-700">
            <input type="checkbox" checked={consent} required className="mt-1 h-4 w-4 shrink-0 accent-sang-green"
              onChange={(event) => { setConsent(event.target.checked); setError(""); }} />
            <span>موافقم پس از فعال شدن سامانه واقعی، اطلاعات تماس صرفاً برای پیگیری درخواست کارشناسی استفاده شود. این نسخه فقط پیش‌نمایش است.</span>
          </label>
          {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
          <div className="flex flex-wrap gap-3">
            <button type="submit" className="rounded-lg bg-sang-green px-5 py-3 text-sm font-bold text-white hover:bg-sang-dark">
              مرور درخواست (بدون ارسال)
            </button>
            <button type="button" onClick={closeRequest}
              className="rounded-lg border border-stone-200 px-5 py-3 text-sm font-bold text-stone-600 hover:bg-stone-50">
              انصراف
            </button>
          </div>
        </form>
      )}

      {view === "review" && (
        <div role="status" className="mt-5 rounded-xl border border-sang-gold bg-white p-5">
          <div className="flex items-start gap-3">
            <ClipboardCheck className="h-6 w-6 shrink-0 text-sang-green" aria-hidden="true" />
            <div>
              <h4 className="font-bold text-sang-green">پیش‌نمایش آماده است؛ درخواست ثبت نشده</h4>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                هیچ پیامک، ثبت‌نام، ذخیره اطلاعات یا کد پیگیری انجام نشده است.
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-sm text-stone-700">
            <p>مخاطب پروژه: <b>{requestName}</b></p>
            <p>شماره تماس: <b dir="ltr" className="inline-block">{requestMobile}</b></p>
            {otherContact && <p>این مخاطب با صاحب حساب فرضی متفاوت است.</p>}
            {notes.trim() && <p className="break-words">توضیحات: {notes.trim()}</p>}
          </div>
          <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-stone-500">
            <ShieldCheck className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            در محصول نهایی، ارسال فقط پس از احراز هویت واقعی و اعتبارسنجی سمت سرور انجام می‌شود.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={() => setView("form")}
              className="rounded-lg border border-stone-200 px-5 py-2.5 text-sm font-semibold text-sang-green hover:bg-sang-cream">
              ویرایش پیش‌نمایش
            </button>
            <button type="button" onClick={closeRequest}
              className="rounded-lg border border-stone-200 px-5 py-2.5 text-sm font-semibold text-stone-600 hover:bg-stone-50">
              بستن
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ExpertRequestIdentity;
