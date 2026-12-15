import travertineImage from "../assets/images/stones/travertine.webp";
import marbleImage from "../assets/images/stones/marble/marble-light-01.jpg";
import crystalImage from "../assets/images/stones/crystal/crystal-01.webp";
import onyxImage from "../assets/images/stones/onyx/onyx-01.webp";
import graniteImage from "../assets/images/stones/granite.webp";
import { Link } from "react-router-dom";

const stoneCategories = [
  {
    id: 1,
    name: "تراورتن",
    slug: "travertine",
    englishName: "Travertine",
    image: travertineImage,
    imageAlt: "نمونه سنگ تراورتن با بافت طبیعی",
    description:
      "سنگی رسوبی با بافت متخلخل و رگه‌های طبیعی، پرکاربرد در نمای ساختمان.",
    applications: ["نمای ساختمان", "محوطه"],
  },
  {
    id: 2,
    name: "مرمریت",
    slug: "marble",
    englishName: "Marble",
    image: marbleImage,
    imageAlt: "اسلب روشن سنگ مرمریت با رگه‌های طبیعی",
    description:
      "سنگی با بافت متراکم و قابلیت ساب‌پذیری بالا، مناسب فضاهای داخلی.",
    applications: ["کف داخلی", "دیوار داخلی"],
  },
  {
    id: 3,
    name: "چینی / کریستال",
    slug: "crystal",
    englishName: "Crystal",
    image: crystalImage,
    imageAlt: "سنگ چینی و کریستال با زمینه روشن و رگه‌های تیره",
    description:
      "سنگی با ساختار بلوری و زمینه روشن، دارای جلوه‌ای خاص و طبیعی.",
    applications: ["کف", "دیوار", "نما"],
  },
  {
    id: 4,
    name: "مرمر",
    slug: "onyx",
    englishName: "Onyx",
    image: onyxImage,
    imageAlt: "نمونه سنگ مرمر با زمینه سبز و رگه‌های روشن",
    description:
      "سنگی لوکس با رگه‌های چشم‌نواز و قابلیت عبور نور در برخی انواع.",
    applications: ["دکوراسیون داخلی", "لابی"],
  },
  {
    id: 5,
    name: "گرانیت",
    slug: "granite",
    englishName: "Granite",
    image: graniteImage,
    imageAlt: "نمونه سنگ گرانیت با بافت دانه‌ای",
    description:
      "سنگی آذرین با سختی و تراکم بالا، مناسب کاربردهای متنوع ساختمانی.",
    applications: ["کف", "پله", "محوطه"],
  },
];

function StoneShowcase() {
  return (
    <section
      id="stones"
      className="bg-sang-cream px-5 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12 text-center">

          <span className="text-sm font-bold text-sang-gold">
            STONE COLLECTION
          </span>

          <h2 className="mt-4 text-2xl font-black text-sang-green md:text-4xl">
            دنیای سنگ‌های ساختمانی
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-stone-500">
            از تراورتن و مرمریت تا گرانیت و مرمر؛
            با انواع سنگ‌های طبیعی، ویژگی‌ها و کاربردهای آن‌ها آشنا شوید.
          </p>

        </div>

        {/* Cards */}
        <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {stoneCategories.map((stone) => (
            <Link
              key={stone.id}
              to={`/encyclopedia/${stone.slug}`}
              className="group flex h-full flex-col cursor-pointer overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* Stone Visual */}
              <div className="relative h-52 shrink-0 overflow-hidden bg-stone-200">
                <img
                  src={stone.image}
                  alt={stone.imageAlt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/5" />

                <span className="absolute bottom-4 right-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-sang-green shadow-sm">
                  {stone.englishName}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">

                <h3 className="text-xl font-black text-sang-green">
                  {stone.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-stone-500">
                  {stone.description}
                </p>

                {/* Applications */}
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {stone.applications.map((application) => (
                    <span
                      key={application}
                      className="rounded-md bg-sang-cream px-3 py-2 text-xs text-stone-600"
                    >
                      {application}
                    </span>
                  ))}
                </div>

              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

export default StoneShowcase;
