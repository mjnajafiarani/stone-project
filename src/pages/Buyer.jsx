import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { services, payments, validRequest, digits } from "../data/intake";
import "./buyer.css";

const titles = {
  received: "در انتظار تماس",
  review: "در حال بررسی",
  conflict: "توقف برای تغییر کارشناس",
  done: "بررسی تمام شده است",
};
async function post(path, data) {
  const response = await fetch("/api/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok)
    throw Error(
      response.status === 404
        ? "کد پیدا نشد. کد را دوباره بررسی کنید."
        : response.status === 429
          ? "یک دقیقه بعد دوباره امتحان کنید."
          : "درخواست انجام نشد. دوباره تلاش کنید.",
    );
  return response.json();
}
function Sheet({ title, children }) {
  return (
    <main className="buyer">
      <Link to="/">همیار سنگ / محلات</Link>
      <h1>{title}</h1>
      {children}
    </main>
  );
}

export function RequestPage() {
  const [params] = useSearchParams();
  const { state } = useLocation();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [service, setService] = useState(
    Object.hasOwn(services, params.get("type")) ? params.get("type") : "choice",
  );
  async function send(e) {
    e.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    data.consent = data.consent === "on";
    data.area = data.area.trim().replace("٫", ".");
    if (!validRequest(data))
      return setError(
        "شهر، شماره همراه ۱۱ رقمی و متراژ مثبت با حداکثر دو رقم اعشار را بررسی کنید.",
      );
    setBusy(true);
    setError("");
    try {
      const result = await post("requests", data);
      if (!result.code) throw Error();
      setCode(result.code);
      window.scrollTo(0, 0);
    } catch {
      setError(
        "تأیید ثبت دریافت نشد. اتصال را بررسی کنید و یک دقیقه بعد دوباره تلاش کنید.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (code)
    return (
      <Sheet title="درخواست شما ثبت شد">
        <section role="status">
          کد محرمانه پیگیری را نگه دارید. برای مشاهده وضعیت به این کد نیاز
          دارید.<strong dir="ltr">{code}</strong>
          <Link className="action" to="/track" state={{ code }}>
            پیگیری پرونده
          </Link>
          <p>
            هماهنگ‌کننده برای بررسی جزئیات، هزینه و زمان با شما تماس می‌گیرد.
            هنوز بازدید رزرو نشده است.
          </p>
        </section>
      </Sheet>
    );
  return (
    <Sheet title="درخواست کارشناسی">
      <p>
        با ثبت فرم پرداختی انجام نمی‌شود. پیش از شروع کار، هزینه و زمان را با
        شما هماهنگ می‌کنیم.
      </p>
      {service === "price" && (
        <Link to="/compare">مقایسه هزینه نقد و اقساط پیش از ثبت</Link>
      )}
      <form onSubmit={send}>
        <label>
          خدمت مورد نیاز
          <select
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            {Object.entries(services).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <div className="pair">
          <label>
            شهر پروژه
            <input
              required
              name="city"
              minLength={2}
              maxLength={80}
              defaultValue={state?.city}
            />
          </label>
          <label>
            متراژ تقریبی (اختیاری)
            <input
              name="area"
              inputMode="decimal"
              maxLength={10}
              placeholder="مترمربع"
            />
          </label>
        </div>
        <label>
          شیوه خرید
          <select name="payment" defaultValue={payments[3]}>
            {payments.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          توضیحات (اختیاری)
          <textarea
            rows={4}
            maxLength={1200}
            name="notes"
            defaultValue={state?.notes}
            placeholder={
              {
                choice: "محل مصرف، رنگ و بودجه",
                price: "نوع سنگ، ابعاد، سورت، قیمت و تاریخ استعلام",
                visit: "نام کارخانه، شهر بارگیری، کد بار و زمان پیشنهادی",
              }[service]
            }
          />
        </label>
        <p>
          مدارک هویتی و اطلاعات بانکی وارد نکنید. برای ارائه پیش‌فاکتور، هنگام
          تماس هماهنگ کنید.
        </p>
        <label>
          شماره همراه
          <input
            type="tel"
            dir="ltr"
            autoComplete="tel"
            required
            name="phone"
            maxLength={20}
            placeholder="09…"
          />
        </label>
        <label>
          <input type="checkbox" required name="consent" /> با ذخیره مشخصات و
          تماس تیم برای این درخواست موافقم.{" "}
          <Link to="/trust" target="_blank">
            شرایط و منافع مالی
          </Link>
        </label>
        {error && <p role="alert">{error}</p>}
        <button disabled={busy}>
          {busy ? "در حال ثبت…" : "ثبت و دریافت کد پیگیری"}
        </button>
      </form>
    </Sheet>
  );
}

export function Tracking() {
  const { state } = useLocation();
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function check(e) {
    e.preventDefault();
    const code = digits(
      e.currentTarget.elements.code.value.trim().toUpperCase(),
    );
    setError("");
    setResult(null);
    setBusy(true);
    try {
      setResult(await post("status", { code }));
    } catch (err) {
      setError(
        err.message.includes("کد")
          ? err.message
          : "دریافت وضعیت ممکن نشد. کمی بعد تلاش کنید.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <Sheet title="پیگیری درخواست">
      <form onSubmit={check}>
        <label>
          کد محرمانه ۲۴ کاراکتری
          <input
            required
            readOnly={busy}
            onChange={() => {
              setResult(null);
              setError("");
            }}
            dir="ltr"
            name="code"
            defaultValue={state?.code}
            autoComplete="off"
          />
        </label>
        <button disabled={busy}>مشاهده وضعیت</button>
        {error && <p role="alert">{error}</p>}
        {result && (
          <div role="status">
            <h2>
              {services[result.service]} · {titles[result.state]}
            </h2>
            {result.history.map((item, i) => (
              <p key={i}>
                {titles[item.state]} — {item.disclosure}
              </p>
            ))}
            {!result.history.length && <p>هنوز کارشناس تعیین نشده است.</p>}
          </div>
        )}
      </form>
      <Link to="/trust">رویه رسیدگی به تعارض منافع</Link>
    </Sheet>
  );
}

export function Trust() {
  return (
    <Sheet title="چه کسی سنگ شما را بررسی می‌کند؟">
      <section>
        <h2>تیم محلات</h2>تیم ما تجربه معدن و فرآوری سنگ را با دانش عمران، تجربه
        ساخت‌وساز و مهندسی نرم‌افزار ترکیب می‌کند. برخی همکاران در معدن، سنگ‌بری
        یا شرکت ساختمانی فعالیت دارند.
      </section>
      <section>
        <h2>هزینه و منافع مالی</h2>
        <p>
          مبنای درآمد، حق کارشناسی خریدار است. در بعضی خریدهای نقدی یا اقساطی
          ممکن است کارخانه هم پورسانت بپردازد. پیش از تصمیم، نام پرداخت‌کننده،
          مبلغ یا فرمول آن و اثرش بر قیمت خریدار را بخواهید.
        </p>
        <p>
          اگر کارشناس در فروش سهم دارد یا با تأمین‌کننده رابطه کاری یا مالکیت
          دارد، بررسی او متوقف می‌شود. پرونده باید به فرد دیگری سپرده شود. تا
          تعیین فرد بدون تعارض، تأیید صادر نمی‌شود.
        </p>
        <p>
          می‌توانید پیشنهاد دارای پورسانت را رد کنید و ارزیابی مستقل بخواهید.
          اعلام منافع و تغییر کارشناس را با کد پیگیری ببینید.
        </p>
      </section>
      <section>
        <h2>تعرفه چگونه تعیین می‌شود؟</h2>برای بررسی قیمت، تعداد پیشنهادها و
        برای بازدید، محل، تعداد پالت و پوشش نمونه‌برداری مبنای برآورد است. هزینه
        رفت‌وآمد و گزارش را جداگانه و پیش از موافقت بپرسید. ثبت درخواست تعهد
        پرداخت ایجاد نمی‌کند.
      </section>
      <section>
        <h2>حریم خصوصی و پیگیری</h2>اطلاعات فرم برای تماس و هماهنگی روی سرور
        ذخیره می‌شود. کد را خصوصی نگه دارید. برای اصلاح، حذف اطلاعات یا اعتراض
        به گزارش، هنگام تماس با هماهنگ‌کننده درخواست خود را اعلام کنید. در
        یادداشت‌های قابل پیگیری اطلاعات شخصی درج نمی‌شود.
      </section>
      <Link className="action" to="/request">
        شروع درخواست
      </Link>{" "}
      <Link to="/report">نمونه گزارش</Link>
    </Sheet>
  );
}

export function Report() {
  return (
    <Sheet title="گزارش بازرسی پیش از بارگیری">
      <p>مثال آموزشی با اطلاعات فرضی · فاقد اعتبار کارشناسی</p>
      <section>
        <h2>تراورتن کرم · بار فرضی ۰۷</h2>
        <p>محلات · ۲۴۰ مترمربع · ۸ پالت · نمونه مورد توافق خریدار A</p>
        <p>
          دامنه بررسی — از هر پالت ۳ قطعه در دسترس، در مجموع ۲۴ قطعه. سطح زیرین
          پالت‌ها باز نشده است.
        </p>
        <p>
          مشاهده — دو قطعه در پالت ۶ نسبت به دامنه رنگ مورد توافق تیره‌تر بودند.
          در یک قطعه پالت ۳ لب‌پریدگی مشاهده شد.
        </p>
        <p>
          مستندات لازم در گزارش واقعی — تصویر نمونه و قطعه کنار هم در نور یکسان،
          شناسه پالت، ابعاد اندازه‌گیری‌شده و زمان بازدید.
        </p>
        <p>
          منافع مالی در این مثال — حق بازدید با خریدار است. وابستگی یا پورسانتی
          اعلام نشده است.
        </p>
        <h2>پیشنهاد به خریدار</h2>پیش از اجازه ارسال، بازچینی پالت ۶ و تعویض
        قطعه آسیب‌دیده را درخواست کنید. نتیجه فقط به قطعات بررسی‌شده مربوط است و
        عیوب پنهان یا مقاومت آزمایشگاهی را پوشش نمی‌دهد.
      </section>
      <button onClick={() => window.print()}>چاپ یا ذخیره PDF</button>{" "}
      <Link to="/request?type=visit">درخواست بازدید</Link>
    </Sheet>
  );
}

export function Compare() {
  const [values, setValues] = useState({});
  const labels = {
    cash: "قیمت کل نقدی",
    deposit: "پیش‌پرداخت",
    count: "تعداد اقساط مساوی",
    each: "مبلغ هر قسط",
    delivery: "حمل و هزینه مشترک",
    fee: "هزینه اضافه اقساط",
  };
  const ready =
    Object.keys(labels).every(
      (k) => values[k] !== undefined && values[k] !== "",
    ) &&
    +values.count > 0 &&
    +values.each > 0 &&
    +values.cash > 0;
  const cash = Number(values.cash) + Number(values.delivery);
  const total =
    Number(values.deposit) +
    Number(values.count) * Number(values.each) +
    Number(values.fee) +
    Number(values.delivery);
  const amount = (n) => n.toLocaleString("fa-IR") + " تومان";
  const notes = ready
    ? "جمع نقدی " +
      amount(cash) +
      "، جمع اقساطی " +
      amount(total) +
      "، تعداد اقساط " +
      values.count
    : "";
  return (
    <Sheet title="مقایسه خرید نقدی و اقساطی">
      <p>
        برای یک بار یکسان، مبالغ کل را به تومان وارد کنید. در موارد بدون هزینه
        صفر بگذارید. این محاسبه ارزش زمانی پول، ریسک و تفاوت کیفیت را در نظر
        نمی‌گیرد.
      </p>
      <section>
        <div className="pair">
          {Object.entries(labels).map(([k, v]) => (
            <label key={k}>
              {v}
              <input
                inputMode="numeric"
                dir="ltr"
                value={values[k] || ""}
                maxLength={k === "count" ? 2 : 13}
                onChange={(e) => {
                  const number = digits(e.target.value);
                  if (/^\d*$/.test(number))
                    setValues({ ...values, [k]: number });
                }}
              />
            </label>
          ))}
        </div>
        <div aria-live="polite">
          {ready ? (
            <>
              <p>{notes}</p>
              <h2>
                {cash === total
                  ? "مجموع پرداخت‌ها برابر است"
                  : amount(Math.abs(total - cash)) +
                    " پرداخت بیشتر در خرید " +
                    (total > cash ? "اقساطی" : "نقدی")}
              </h2>
            </>
          ) : (
            <p>برای نمایش نتیجه، همه مبالغ و تعداد اقساط را وارد کنید.</p>
          )}
        </div>
      </section>
      <Link className="action" to="/request?type=price" state={{ notes }}>
        درخواست بررسی پیش‌فاکتور
      </Link>
      <Link to="/trust">پورسانت و تعرفه</Link>
    </Sheet>
  );
}
