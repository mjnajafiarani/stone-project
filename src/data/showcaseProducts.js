// داده‌های نمایشی ویترین؛ در آینده این ساختار از API دریافت می‌شود.
// قیمت‌ها از نمونه‌های فعلی صفحه اصلی گرفته شده‌اند و قیمت واقعی بازار نیستند.
import travertineCreamImage from "../assets/images/travertine/travertine-real-cream-slabs.webp";
import travertineSilverImage from "../assets/images/travertine/travertine-real-silver.webp";
import marbleImage from "../assets/images/stones/marble/marble-light-01.jpg";
import crystalImage from "../assets/images/stones/crystal/crystal-02.webp";
import graniteImage from "../assets/images/stones/granite.webp";

export const showcaseProducts = [
  {
    id: 1,
    slug: "travertine-abbasabad",
    name: "تراورتن عباس‌آباد",
    type: "تراورتن",
    region: "محلات، عباس‌آباد",
    gradeCategory: "سوپر",
    gradeLevel: 1,
    demoPrice: 2800000,
    image: travertineCreamImage,
    imageAlt: "تراورتن کرم در قالب اسلب و تایل‌های فرآوری‌شده",
    texture: "bg-gradient-to-br from-stone-200 via-stone-100 to-stone-300",
  },
  {
    id: 2,
    slug: "travertine-darreh-bokhari",
    name: "تراورتن دره‌بخاری",
    type: "تراورتن",
    region: "محلات، دره‌بخاری",
    gradeCategory: "ممتاز",
    gradeLevel: 2,
    demoPrice: 2300000,
    image: travertineSilverImage,
    imageAlt: "سنگ تراورتن سیلور با رگه‌های طبیعی",
    texture: "bg-gradient-to-br from-amber-100 via-stone-200 to-amber-200",
  },
  {
    id: 3,
    slug: "marble-dehbid",
    name: "مرمریت دهبید",
    type: "مرمریت",
    region: "فارس، دهبید",
    gradeCategory: "سوپر",
    gradeLevel: 2,
    demoPrice: 3200000,
    image: marbleImage,
    imageAlt: "اسلب روشن سنگ مرمریت با رگه‌های ظریف",
    texture: "bg-gradient-to-br from-stone-100 via-zinc-200 to-stone-300",
  },
  {
    id: 4,
    slug: "crystal-azna",
    name: "چینی ازنا",
    type: "چینی / کریستال",
    region: "لرستان، ازنا",
    gradeCategory: "ممتاز",
    gradeLevel: 1,
    demoPrice: 2500000,
    image: crystalImage,
    imageAlt: "سنگ چینی و کریستال سفید با رگه‌های طبیعی",
    texture: "bg-gradient-to-br from-white via-slate-200 to-slate-300",
  },
  {
    id: 5,
    slug: "granite-natanz",
    name: "گرانیت نطنز",
    type: "گرانیت",
    region: "اصفهان، نطنز",
    gradeCategory: "ضعیف",
    gradeLevel: 3,
    demoPrice: 1900000,
    image: graniteImage,
    imageAlt: "سنگ گرانیت با بافت دانه‌ای",
    texture: "bg-gradient-to-br from-neutral-500 via-neutral-700 to-neutral-800",
  },
];

// رده و زیر‌درجه دو فیلد مجزا هستند تا بعداً در API و دیتابیس به‌درستی ذخیره شوند.
// همه رده‌ها و زیر‌درجه‌های این داده‌های آزمایشی صرفاً نمونه‌اند و تأیید کارشناسی ندارند.
export const showcaseGradeCategories = ["سوپر", "ممتاز", "ضعیف"];
export const showcaseGradeLevels = [1, 2, 3];

export const formatShowcaseGrade = (stone) => {
  if (
    !showcaseGradeCategories.includes(stone?.gradeCategory) ||
    !showcaseGradeLevels.includes(stone?.gradeLevel)
  ) {
    return "درجه ثبت نشده";
  }
  return `${stone.gradeCategory} ${stone.gradeLevel.toLocaleString("fa-IR")}`;
};

export const formatDemoPrice = (price) => new Intl.NumberFormat("fa-IR").format(price);

export const getShowcaseProduct = (slug) =>
  showcaseProducts.find((product) => product.slug === slug);

export const stoneFamilySlugs = {
  "تراورتن": "travertine",
  "مرمریت": "marble",
  "چینی / کریستال": "crystal",
  "مرمر": "onyx",
  "گرانیت": "granite",
};
