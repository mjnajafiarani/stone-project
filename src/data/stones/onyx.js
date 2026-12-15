import onyxOliveImage from "../../assets/images/stones/onyx/onyx-01.webp";
import onyxGreyGoldImage from "../../assets/images/stones/onyx/onyx-02.webp";

const onyx = {
  slug: "onyx",
  name: "مرمر",
  englishName: "ONYX",
  title: "سنگ مرمر | دانشنامه همیار سنگ",
  description: "صفحه معرفی و نمونه‌های سنگ مرمر در دانشنامه همیار سنگ.",
  status: "placeholder",
  hero: {
    title: "سنگ مرمر؛",
    subtitle: "نمونه‌ها و جلوه‌های طبیعی",
    description: "این صفحه در حال حاضر نسخه اولیه است. اطلاعات تخصصی مرمر پس از تکمیل و بررسی منابع معتبر به همین ساختار مشترک اضافه خواهد شد.",
    image: onyxOliveImage,
    imageAlt: "نمونه مرمر با زمینه سبز و کرم",
    imageCaption: "نمونه‌ای از سنگ مرمر",
    tags: [],
  },
  highlights: [],
  sections: [
    {
      id: "onyx-intro",
      eyebrow: "۰۱ / معرفی",
      title: "آشنایی با سنگ مرمر",
      blocks: [
        {
          type: "paragraphs",
          items: [
            "محتوای تخصصی این خانواده هنوز تکمیل نشده است. در این نسخه، تصاویر موجود نگهداری شده‌اند و اطلاعات مربوط به ویژگی‌ها، معادن، کاربردها و فرآوری پس از دریافت و بررسی داده‌های معتبر به صفحه اضافه می‌شود.",
          ],
        },
      ],
    },
    {
      id: "onyx-gallery",
      eyebrow: "۰۲ / گالری تصاویر",
      title: "نمونه‌هایی از سنگ مرمر",
      blocks: [
        {
          type: "gallery",
          items: [
            { src: onyxOliveImage, alt: "نمونه مرمر با زمینه سبز و کرم", caption: "مرمر با زمینه سبز و کرم" },
            { src: onyxGreyGoldImage, alt: "نمونه مرمر با زمینه خاکستری و رگه‌های طلایی", caption: "مرمر با زمینه خاکستری و رگه‌های طلایی" },
          ],
        },
      ],
    },
  ],
};

export default onyx;
