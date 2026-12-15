import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  CircleHelp,
  Droplets,
  Layers3,
  ScanLine,
  Sparkles,
  Waves,
  Wrench,
} from "lucide-react";

const icons = {
  check: Check,
  droplets: Droplets,
  layers: Layers3,
  scan: ScanLine,
  sparkles: Sparkles,
  waves: Waves,
  wrench: Wrench,
};

function getIcon(name) {
  return icons[name] ?? Sparkles;
}

function ParagraphBlock({ items = [] }) {
  return (
    <div className="mt-5 space-y-4 text-sm leading-8 text-stone-600 md:text-base md:leading-9">
      {items.map((text, index) => (
        <p key={`${index}-${text.slice(0, 20)}`}>{text}</p>
      ))}
    </div>
  );
}

function ContentBlock({ block }) {
  switch (block.type) {
    case "paragraphs":
      return <ParagraphBlock items={block.items} />;

    case "mineGrid":
      return (
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((item) => (
            <div key={item.name} className="rounded-xl bg-sang-cream px-4 py-4">
              <p className="font-bold text-sang-green">{item.name}</p>
              {item.region && (
                <p className="mt-1 text-xs font-semibold text-sang-gold">{item.region}</p>
              )}
              {item.note && (
                <p className="mt-2 text-xs leading-6 text-stone-500">{item.note}</p>
              )}
            </div>
          ))}
        </div>
      );

    case "gallery":
      return (
        <>
          {block.description && (
            <p className="mt-4 text-sm leading-8 text-stone-600 md:text-base md:leading-9">
              {block.description}
            </p>
          )}
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {block.items.map((image) => (
              <figure
                key={image.src}
                className="overflow-hidden rounded-2xl border border-stone-200 bg-sang-cream"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-56 w-full object-cover sm:h-64"
                />
                <figcaption className="px-4 py-3 text-xs leading-6 text-stone-600">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </>
      );

    case "callout": {
      const Icon = icons[block.icon] ?? Sparkles;
      return (
        <div className="mt-6 rounded-2xl bg-sang-cream p-5 md:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-sang-gold">
              <Icon size={20} />
            </span>
            <div>
              <h3 className="font-extrabold text-sang-green">{block.title}</h3>
              <p className="mt-1 text-sm leading-7 text-stone-600">{block.text}</p>
            </div>
          </div>
        </div>
      );
    }

    case "steps":
      return (
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {block.items.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <div
                key={item.number}
                className="rounded-2xl border border-stone-200 bg-sang-cream/70 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest text-sang-gold">
                    {item.number}
                  </span>
                  <Icon size={20} className="text-sang-green" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 font-extrabold text-sang-green">{item.title}</h3>
                <p className="mt-2 text-xs leading-7 text-stone-500">{item.description}</p>
              </div>
            );
          })}
        </div>
      );

    case "iconCards":
      return (
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {block.items.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <div key={item.title} className="flex items-start gap-3 rounded-xl bg-sang-cream p-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sang-green">
                  <Icon size={18} />
                </span>
                <div>
                  <h3 className="font-bold text-sang-green">{item.title}</h3>
                  <p className="mt-1 text-xs leading-6 text-stone-500">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      );

    case "simpleCards":
      return (
        <div className={`mt-7 grid gap-3 ${block.columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {block.items.map((item) => {
            const Icon = item.icon ? getIcon(item.icon) : null;
            return (
              <div key={item.title} className="rounded-xl bg-sang-cream p-4">
                {Icon && <Icon size={19} className="text-sang-gold" />}
                <h3 className={`${Icon ? "mt-3" : ""} font-bold text-sang-green`}>{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-stone-500">{item.description}</p>
              </div>
            );
          })}
        </div>
      );

    case "checklist":
      return (
        <>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {block.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl bg-sang-cream px-4 py-3 text-sm leading-7 text-sang-green"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sang-gold">
                  <Check size={16} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          {block.note && (
            <p className="mt-5 text-xs leading-7 text-stone-500">{block.note}</p>
          )}
        </>
      );

    case "faq":
      return (
        <div className="divide-y divide-stone-200">
          {block.items.map((item, index) => (
            <details key={item.question} className="group py-4" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-sang-green">
                {item.question}
                <ChevronLeft size={18} className="shrink-0 text-sang-gold transition group-open:-rotate-90" />
              </summary>
              <p className="mt-3 text-sm leading-8 text-stone-600">{item.answer}</p>
            </details>
          ))}
        </div>
      );

    case "note":
      return (
        <div className="mt-6 rounded-xl border border-sang-gold/30 bg-sang-cream p-4 text-xs leading-7 text-stone-600">
          {block.title && <strong className="text-sang-green">{block.title} </strong>}
          {block.text}
        </div>
      );

    default:
      return null;
  }
}

function StoneSection({ section }) {
  const isFaq = section.kind === "faq";

  return (
    <section
      id={section.id}
      className="scroll-mt-28 rounded-2xl border border-stone-200 bg-white p-6 md:rounded-3xl md:p-9"
    >
      {isFaq ? (
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sang-cream text-sang-green">
            <CircleHelp size={21} />
          </span>
          <div>
            <p className="text-xs font-bold text-sang-gold">پرسش و پاسخ</p>
            <h2 className="mt-1 text-xl font-black text-sang-green md:text-2xl">{section.title}</h2>
          </div>
        </div>
      ) : (
        <>
          {section.eyebrow && (
            <p className="mb-3 text-xs font-bold tracking-wide text-sang-gold">{section.eyebrow}</p>
          )}
          <h2 className="text-2xl font-black text-sang-green md:text-3xl">{section.title}</h2>
        </>
      )}

      {section.blocks?.map((block, index) => (
        <ContentBlock key={`${section.id}-${block.type}-${index}`} block={block} />
      ))}
    </section>
  );
}

export default function StoneDetailTemplate({ stone }) {
  const firstSection = stone.sections?.[0];

  return (
    <main className="min-h-screen bg-sang-cream pb-16">
      <div className="mx-auto max-w-7xl px-5 pt-5 md:pt-7">
        <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-xs text-stone-500 md:text-sm">
          <Link to="/" className="transition hover:text-sang-green">صفحه اصلی</Link>
          <ChevronLeft size={14} aria-hidden="true" className="text-stone-300" />
          <Link to="/encyclopedia" className="transition hover:text-sang-green">دانشنامه سنگ</Link>
          <ChevronLeft size={14} aria-hidden="true" className="text-stone-300" />
          <span className="font-bold text-sang-green">{stone.name}</span>
        </nav>
      </div>

      <section className="mx-auto max-w-7xl px-5 pb-8 pt-5 md:pb-12 md:pt-7">
        <div className="relative isolate overflow-hidden rounded-[1.6rem] bg-sang-green text-white shadow-xl md:rounded-[2rem]">
          <div className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-8 -top-12 h-52 w-52 rounded-full border border-sang-gold/25" />

          <div className="relative grid items-center gap-7 p-5 sm:p-8 md:gap-10 md:p-12 lg:grid-cols-[1fr_0.9fr] lg:p-14">
            <div className="relative z-10">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-sang-gold-light" />
                <p className="text-xs font-bold tracking-wide text-sang-gold-light sm:text-sm">
                  دانشنامه تخصصی همیار سنگ
                </p>
              </div>

              <h1 className="max-w-2xl text-3xl font-black leading-[1.65] sm:text-4xl md:text-[2.8rem]">
                {stone.hero.title}
                <span className="block text-sang-gold-light">{stone.hero.subtitle}</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-8 text-white/75 md:text-base md:leading-9">
                {stone.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {firstSection && (
                  <a
                    href={`#${firstSection.id}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-sang-gold px-5 py-3 text-sm font-bold text-sang-dark transition hover:bg-sang-gold-light"
                  >
                    شروع مطالعه <ArrowLeft size={17} />
                  </a>
                )}
                <Link
                  to="/encyclopedia"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
                >
                  بازگشت به دانشنامه <BookOpen size={16} />
                </Link>
              </div>

              {stone.hero.tags?.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-xs text-white/65 sm:text-sm">
                  {stone.hero.tags.map((tag) => {
                    const Icon = getIcon(tag.icon);
                    return (
                      <span key={tag.label} className="inline-flex items-center gap-2">
                        <Icon size={15} className="text-sang-gold-light" />
                        {tag.label}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            {stone.hero.image && (
              <figure className="relative min-h-[250px] overflow-hidden rounded-2xl border border-white/15 bg-sang-dark sm:min-h-[330px] lg:min-h-[420px]">
                <img
                  src={stone.hero.image}
                  alt={stone.hero.imageAlt || stone.name}
                  className="absolute inset-0 h-full w-full object-cover"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sang-dark/55 via-transparent to-sang-dark/5" />
                <figcaption className="absolute bottom-4 right-4 left-4 flex items-end justify-between gap-3 sm:bottom-5 sm:right-5 sm:left-5">
                  <span className="text-xs font-semibold text-white/90 sm:text-sm">
                    {stone.hero.imageCaption || stone.name}
                  </span>
                  <span className="rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[10px] text-white backdrop-blur-sm">
                    {stone.englishName}
                  </span>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {stone.highlights?.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-10 md:pb-14">
          <div className="grid gap-3 sm:grid-cols-3">
            {stone.highlights.map((item) => {
              const Icon = getIcon(item.icon);
              return (
                <article key={item.title} className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sang-cream text-sang-green">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h2 className="font-extrabold text-sang-green">{item.title}</h2>
                    <p className="mt-1 text-xs leading-6 text-stone-500">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {stone.status === "placeholder" && (
        <section className="mx-auto max-w-7xl px-5 pb-6">
          <div className="rounded-2xl border border-sang-gold/30 bg-white p-5 text-sm leading-8 text-stone-600">
            <strong className="text-sang-green">نسخه اولیه:</strong> اطلاعات تخصصی این خانواده هنوز تکمیل نشده است.
            در این نسخه فقط اطلاعات و تصاویر موجود نمایش داده می‌شود و جزئیات فنی پس از تأیید منابع به صفحه اضافه خواهد شد.
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5">
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-10">
          <article className="min-w-0 space-y-6">
            {stone.sections?.map((section) => (
              <StoneSection key={section.id} section={section} />
            ))}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28">
            {stone.sections?.length > 0 && (
              <nav aria-label="فهرست مطالب" className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                  <BookOpen size={18} className="text-sang-gold" />
                  <h2 className="font-black text-sang-green">فهرست مطالب</h2>
                </div>
                <ol className="space-y-1">
                  {stone.sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs leading-6 text-stone-600 transition hover:bg-sang-cream hover:text-sang-green"
                      >
                        <span className="text-[10px] font-black text-sang-gold">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {section.tocLabel || section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="rounded-2xl bg-sang-dark p-5 text-white">
              <div className="flex items-center gap-2 text-sang-gold-light">
                <Sparkles size={17} />
                <span className="text-xs font-bold">گام بعدی</span>
              </div>
              <h2 className="mt-3 text-lg font-black leading-8">
                نمونه‌های {stone.name} را در ویترین ببینید.
              </h2>
              <p className="mt-2 text-xs leading-7 text-white/65">
                برای مشاهده نمونه‌ها و بازه‌های قیمت به بخش ویترین مراجعه کنید؛ اطلاعات قیمت در این دانشنامه نمایش داده نمی‌شود.
              </p>
              <Link
                to="/stone-prices"
                className="mt-5 inline-flex w-full items-center justify-between rounded-xl bg-sang-gold px-4 py-3 text-sm font-bold text-sang-dark transition hover:bg-sang-gold-light"
              >
                مشاهده ویترین سنگ <ArrowLeft size={17} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-10 md:pt-14">
        <div className="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between md:rounded-3xl md:p-8">
          <div>
            <p className="text-xs font-bold text-sang-gold">ادامه مسیر شناخت سنگ</p>
            <h2 className="mt-2 text-xl font-black text-sang-green">
              به دانشنامه برگردید و خانواده‌های دیگر سنگ را بشناسید.
            </h2>
          </div>
          <Link
            to="/encyclopedia"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-sang-green/20 px-5 py-3 text-sm font-bold text-sang-green transition hover:border-sang-green hover:bg-sang-green hover:text-white"
          >
            بازگشت به دانشنامه <ArrowLeft size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
