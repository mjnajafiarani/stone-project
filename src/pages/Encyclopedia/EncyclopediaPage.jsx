import { useEffect } from "react";
import {
  ArrowLeft,
  BookOpen,
  Layers3,
  Hammer,
  MoveLeft,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import encyclopediaFacade from "../../assets/images/encyclopedia-facade.webp";
import travertineTexture from "../../assets/images/stones/travertine.webp";
import marbleImage from "../../assets/images/stones/marble/marble-light-01.jpg";
import crystalImage from "../../assets/images/stones/crystal/crystal-01.webp";
import onyxImage from "../../assets/images/stones/onyx/onyx-01.webp";
import graniteImage from "../../assets/images/stones/granite.webp";
import "./EncyclopediaPage.css";

const stoneFamilies = [
  {
    slug: "travertine",
    name: "تراورتن",
    englishName: "TRAVERTINE",
    number: "۰۱",
    description:
      "آشنایی با بافت متخلخل، ویژگی‌های ظاهری و نکات مهم در فرآوری سنگ تراورتن.",
    image: travertineTexture,
    imageAlt: "نمونه سنگ تراورتن با بافت طبیعی",
    visualClass: "travertine",
  },
  {
    slug: "marble",
    name: "مرمریت",
    englishName: "MARBLE",
    number: "۰۲",
    description:
      "شناخت ویژگی‌های ظاهری، ساب‌پذیری و عواملی که بر کیفیت فرآوری مرمریت اثر می‌گذارند.",
    image: marbleImage,
    imageAlt: "اسلب روشن سنگ مرمریت با رگه‌های طبیعی",
    visualClass: "marble",
  },
  {
    slug: "crystal",
    name: "چینی و کریستال",
    englishName: "CRYSTAL",
    number: "۰۳",
    description:
      "بررسی ساختار کریستالی، روش‌های برش و نکات مهم در شناخت این خانواده از سنگ‌ها.",
    image: crystalImage,
    imageAlt: "سنگ چینی و کریستال با زمینه روشن و رگه‌های تیره",
    visualClass: "crystal",
  },
  {
    slug: "onyx",
    name: "مرمر",
    englishName: "ONYX",
    number: "۰۴",
    description:
      "آشنایی با جلوه‌های ظاهری، ویژگی‌های ساختاری و کاربردهای سنگ مرمر در ساختمان.",
    image: onyxImage,
    imageAlt: "سنگ مرمر با زمینه سبز و رگه‌های روشن",
    visualClass: "onyx",
  },
  {
    slug: "granite",
    name: "گرانیت",
    englishName: "GRANITE",
    number: "۰۵",
    description:
      "شناخت ساختار، ویژگی‌های فنی و نکاتی که هنگام انتخاب و استفاده از گرانیت اهمیت دارند.",
    image: graniteImage,
    imageAlt: "سنگ گرانیت با بافت دانه‌ای",
    visualClass: "granite",
  },
];

const learningTopics = [
  {
    icon: Layers3,
    title: "ساختار و ویژگی‌ها",
    description:
      "با ظاهر، بافت و ویژگی‌های شاخص هر خانواده از سنگ‌های ساختمانی آشنا شوید.",
  },
  {
    icon: Hammer,
    title: "فرآوری و پرداخت",
    description:
      "درباره برش، ساب، رزین و پرداخت‌های رایج سنگ اطلاعات کاربردی بخوانید.",
  },
  {
    icon: BookOpen,
    title: "کاربرد در ساختمان",
    description:
      "کاربردهای متداول سنگ‌ها را در بخش‌های مختلف ساختمان بهتر بشناسید.",
  },
];

function EncyclopediaPage() {
  useEffect(() => {
    const previousTitle = document.title;
    let description = document.querySelector('meta[name="description"]');
    const createdDescription = !description;

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    const previousDescription = description.content;
    document.title = "دانشنامه سنگ‌های ساختمانی | همیار سنگ";
    description.content =
      "در دانشنامه همیار سنگ با خانواده‌های سنگ ساختمانی، ویژگی‌های ظاهری و ساختاری، روش‌های فرآوری و کاربردهای آن‌ها آشنا شوید.";

    return () => {
      document.title = previousTitle;
      if (createdDescription) {
        description.remove();
      } else {
        description.content = previousDescription;
      }
    };
  }, []);

  return (
    <main className="encyclopedia-page">
      <div className="mx-auto max-w-7xl px-5 pt-5 md:pt-7">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-2 text-xs text-stone-500 md:text-sm">
          <Link to="/" className="transition hover:text-sang-green">
            صفحه اصلی
          </Link>
          <span aria-hidden="true" className="text-stone-300">/</span>
          <span className="font-semibold text-sang-green">دانشنامه سنگ</span>
        </nav>
      </div>

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-5 md:pb-16 md:pt-7">
        <div className="encyclopedia-hero relative isolate overflow-hidden rounded-[1.6rem] bg-sang-green text-white shadow-xl md:rounded-[2rem]">
          <div className="pointer-events-none absolute -left-28 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-full border border-sang-gold/25" />

          <div className="relative grid items-center gap-8 p-6 sm:p-8 md:gap-10 md:p-12 lg:grid-cols-[1fr_0.92fr] lg:p-14">
            <div className="relative z-10">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-sang-gold-light" />
                <p className="text-xs font-bold tracking-wide text-sang-gold-light sm:text-sm">
                  دانشنامه تخصصی همیار سنگ
                </p>
              </div>

              <h1 className="max-w-2xl text-3xl font-black leading-[1.65] sm:text-4xl md:text-[2.8rem]">
                سنگ را بهتر بشناسید؛
                <span className="block text-sang-gold-light">آگاهانه‌تر انتخاب کنید.</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-8 text-white/75 md:text-base md:leading-9">
                در دانشنامه همیار سنگ، خانواده‌های اصلی سنگ ساختمانی را از نظر
                ساختار، ویژگی‌های ظاهری، روش‌های فرآوری و کاربردها بررسی می‌کنیم
                تا شناخت دقیق‌تری از سنگ داشته باشید.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#stone-families"
                  className="inline-flex items-center gap-2 rounded-lg bg-sang-gold px-5 py-3 text-sm font-bold text-sang-dark transition hover:bg-sang-gold-light"
                >
                  مشاهده خانواده‌های سنگ
                  <ArrowLeft size={17} />
                </a>
                <Link
                  to="/stone-prices"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
                >
                  ورود به ویترین سنگ
                  <MoveLeft size={17} />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-xs text-white/65 sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <BookOpen size={15} className="text-sang-gold-light" />
                  شناخت خانواده‌های سنگ
                </span>
                <span className="inline-flex items-center gap-2">
                  <Layers3 size={15} className="text-sang-gold-light" />
                  ویژگی‌ها و فرآوری
                </span>
              </div>
            </div>

            <div className="relative min-h-[230px] overflow-hidden rounded-2xl border border-white/15 bg-sang-dark sm:min-h-[300px] lg:min-h-[390px]">
              <img
                src={encyclopediaFacade}
                alt="نمای ساختمان با پوشش سنگ تراورتن"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sang-dark/65 via-transparent to-sang-dark/5" />
              <div className="absolute bottom-4 right-4 left-4 flex items-end justify-between gap-3 sm:bottom-5 sm:right-5 sm:left-5">
                <div>
                  <p className="text-[10px] font-semibold text-sang-gold-light sm:text-xs">
                    شناخت در کنار کاربرد
                  </p>
                  <p className="mt-1 text-sm font-bold text-white sm:text-base">
                    سنگ، بخشی از هویت معماری
                  </p>
                </div>
                <span className="rounded-full border border-white/25 bg-black/20 px-3 py-1.5 text-[10px] text-white/90 backdrop-blur-sm sm:text-xs">
                  همیار سنگ
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="stone-families" className="scroll-mt-28 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-9 flex flex-col gap-4 md:mb-11 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold tracking-wide text-sang-gold sm:text-sm">
                دسته‌بندی دانشنامه
              </p>
              <h2 className="text-2xl font-black text-sang-green sm:text-3xl">
                خانواده‌های سنگ ساختمانی
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-8 text-stone-500">
              هر خانواده را انتخاب کنید تا با ویژگی‌ها، روش‌های فرآوری و نکات
              شناخت آن بیشتر آشنا شوید.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stoneFamilies.map((stone) => (
              <Link
                key={stone.slug}
                to={`/encyclopedia/${stone.slug}`}
                className="encyclopedia-stone-card group overflow-hidden rounded-2xl border border-stone-200 bg-sang-cream transition duration-300 hover:-translate-y-1 hover:border-sang-gold/50 hover:shadow-xl"
              >
                <div className={`encyclopedia-stone-card__visual encyclopedia-stone-card__visual--${stone.visualClass}`}>
                  {stone.image ? (
                    <img
                      src={stone.image}
                      alt={stone.imageAlt}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div aria-hidden="true" className="encyclopedia-stone-card__texture" />
                  )}
                  <span className="absolute right-4 top-4 rounded-full border border-white/60 bg-white/85 px-3 py-1 text-[10px] font-bold text-sang-green backdrop-blur-sm">
                    {stone.number}
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-full bg-sang-dark/75 px-3 py-1.5 text-[9px] font-semibold tracking-[0.16em] text-white/90 backdrop-blur-sm" dir="ltr">
                    {stone.englishName}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-black text-sang-green transition group-hover:text-sang-gold">
                    سنگ {stone.name}
                  </h3>
                  <p className="mt-3 min-h-[3.5rem] text-sm leading-7 text-stone-500">
                    {stone.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-stone-200/80 pt-4 text-sm font-bold text-sang-green">
                    <span>مطالعه و شناخت بیشتر</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sang-green transition group-hover:bg-sang-green group-hover:text-white">
                      <ArrowLeft size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-xs font-bold tracking-wide text-sang-gold sm:text-sm">
            مسیر آشنایی با سنگ
          </p>
          <h2 className="text-2xl font-black text-sang-green sm:text-3xl">
            در دانشنامه چه چیزهایی می‌خوانید؟
          </h2>
          <p className="mt-3 text-sm leading-8 text-stone-500">
            مطالب دانشنامه با هدف شناخت بهتر سنگ و آشنایی با نکات مؤثر در انتخاب
            و استفاده از آن تنظیم می‌شوند.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {learningTopics.map((topic, index) => {
            const Icon = topic.icon;
            return (
              <article
                key={topic.title}
                className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-sang-gold/50 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sang-cream text-sang-green">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <span className="text-sm font-bold tracking-widest text-sang-gold">
                    {["۰۱", "۰۲", "۰۳"][index]}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-extrabold text-sang-green">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-stone-500">
                  {topic.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-sang-dark px-6 py-8 text-white md:px-10 md:py-10">
          <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-sang-gold-light">
                <Sparkles size={17} />
                <span className="text-xs font-bold">گام بعدی برای انتخاب</span>
              </div>
              <h2 className="text-xl font-black leading-8 md:text-2xl">
                نمونه‌های سنگ و بازه‌های قیمت را در ویترین ببینید.
              </h2>
              <p className="mt-2 text-sm leading-7 text-white/65">
                دانشنامه برای شناخت و آموزش است؛ برای مشاهده نمونه‌ها و اطلاعات
                قیمتی، به بخش ویترین سنگ مراجعه کنید.
              </p>
            </div>
            <Link
              to="/stone-prices"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-sang-gold px-6 py-3.5 text-sm font-bold text-sang-dark transition hover:bg-sang-gold-light"
            >
              مشاهده ویترین سنگ
              <ArrowLeft size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default EncyclopediaPage;
