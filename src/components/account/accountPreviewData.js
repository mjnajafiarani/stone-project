// داده‌های مصنوعی برای طراحی و تست فرانت‌اند؛ هیچ حساب واقعی وجود ندارد.
export const accountScenarios = {
  guest: {
    title: "مهمان",
    description: "حسابی شناسایی نشده؛ برای درخواست کارشناسی اطلاعات تماس وارد می‌شود.",
    isAuthenticated: false,
    profile: null,
  },
  complete: {
    title: "حساب با مشخصات کامل",
    description: "نام و شماره تأییدشده فرضی از پروفایل نمایش داده می‌شوند.",
    isAuthenticated: true,
    profile: {
      fullName: "کاربر نمونه",
      mobileMasked: "۰۹۱۲••••۵۶۷۸",
      mobileVerified: true,
    },
  },
  incomplete: {
    title: "حساب با مشخصات ناقص",
    description: "شماره فرضی قبلاً تأیید شده؛ فقط نام و نام خانوادگی تکمیل می‌شود.",
    isAuthenticated: true,
    profile: {
      fullName: "",
      mobileMasked: "۰۹۱۲••••۵۶۷۸",
      mobileVerified: true,
    },
  },
};

// این پروژه‌ها صرفاً نمونه تصویری هستند؛ در دیتابیس وجود ندارند.
export const exampleProjects = [
  {
    id: "demo-01",
    title: "ویلای نمونه",
    location: "گیلان، رشت",
    application: "نمای خارجی ساختمان",
    status: "نمونه بدون ثبت",
  },
  {
    id: "demo-02",
    title: "ساختمان مسکونی نمونه",
    location: "تهران، تهران",
    application: "کف داخلی",
    status: "نمونه بدون ثبت",
  },
];

export const normalizeMobile = (value) =>
  value
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    .replace(/[\s-]/g, "");

export const validIranMobile = (value) => /^09\d{9}$/.test(normalizeMobile(value));

export const maskMobile = (value) => {
  const normalized = normalizeMobile(value);
  return validIranMobile(normalized) ? `${normalized.slice(0, 4)}••••${normalized.slice(-4)}` : "نمایش داده نمی‌شود";
};
