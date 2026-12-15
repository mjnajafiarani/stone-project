
import {
  ClipboardList,
  CalendarDays,
  Search,
  FileCheck,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "ثبت درخواست",
    description:
      "مشخصات محموله سنگ، نوع سنگ و محل موردنظر برای کارشناسی را ثبت کنید.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "هماهنگی بازدید",
    description:
      "پیش از بازدید، وابستگی کارشناس، هزینه و زمان را با شما هماهنگ می‌کنیم.",
    icon: CalendarDays,
  },
  {
    number: "03",
    title: "بررسی تخصصی",
    description:
      "کارشناس سلامت فیزیکی، کیفیت فرآوری، ابعاد و یکنواختی سورت سنگ را ارزیابی می‌کند.",
    icon: Search,
  },
  {
    number: "04",
    title: "دریافت گزارش",
    description:
      "گزارش مشاهدات و محدودیت‌های بازرسی برای تصمیم‌گیری آگاهانه ارائه می‌شود.",
    icon: FileCheck,
  },
];

function InspectionProcess() {
  return (
    <section
      id="inspection-process"
      className="bg-white px-5 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16 text-center">

          <span className="text-sm font-bold text-sang-gold">
            از درخواست تا گزارش
          </span>

          <h2 className="mt-4 text-2xl font-black text-sang-green md:text-4xl">
            مسیر کارشناسی در همیار سنگ
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-stone-500">
            از ثبت درخواست تا دریافت گزارش تخصصی،
            در تمام مراحل کارشناسی همراه شما هستیم.
          </p>

        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Desktop Line */}
          <div className="absolute right-[12.5%] left-[12.5%] top-7 hidden h-px bg-sang-gold/40 md:block" />

          {/* Mobile Line */}
          <div className="absolute bottom-7 right-7 top-7 w-px bg-sang-gold/40 md:hidden" />

          <div className="grid gap-9 md:grid-cols-4 md:gap-5">

            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="group relative flex items-start gap-5 md:flex-col md:items-center md:text-center"
                >

                  {/* Icon */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-sang-cream bg-sang-green text-sang-gold shadow-md transition duration-300 group-hover:scale-110 group-hover:bg-sang-gold group-hover:text-white">

                    <Icon size={23} strokeWidth={1.8} />

                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2 md:pt-4">

                    <span className="text-xs font-bold text-sang-gold">
                      مرحله {index + 1}
                    </span>

                    <h3 className="mt-2 text-lg font-extrabold text-sang-green">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-8 text-stone-500">
                      {step.description}
                    </p>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-sang-green px-7 py-9 text-center md:px-12">

          <h3 className="text-xl font-black text-white md:text-2xl">
            آماده بررسی محموله سنگ خود هستید؟
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-stone-300">
            محل بازدید و زمان تقریبی بارگیری را به ما بگویید.
          </p>

          <a
            href="/request?type=visit"
            className="mt-7 inline-flex rounded-lg bg-sang-gold px-8 py-4 text-sm font-bold text-white transition hover:bg-sang-gold-light hover:text-sang-dark"
          >
            درخواست کارشناسی در محل
          </a>

        </div>

      </div>
    </section>
  );
}

export default InspectionProcess;
