
/**
 * Project Model
 * مدل اطلاعات پروژه‌های همیار سنگ
 */

// شرایط اقلیمی
export const PROJECT_CLIMATES = [
  { value: "warm_dry", label: "گرم و خشک" },
  { value: "warm_humid", label: "گرم و مرطوب" },
  { value: "cold_dry", label: "سرد و خشک" },
  { value: "cold_humid", label: "سرد و مرطوب" },
  { value: "temperate", label: "معتدل" },
  { value: "unknown", label: "نامشخص" },
];

// انواع پروژه
export const PROJECT_TYPES = [
  { value: "urban_residential", label: "ساختمان مسکونی شهری" },
  { value: "rural_villa", label: "ویلای روستایی" },
  { value: "commercial", label: "پروژه تجاری" },
  { value: "office", label: "ساختمان اداری" },
  { value: "hospitality", label: "هتل و مجموعه اقامتی" },
  { value: "other", label: "سایر پروژه‌ها" },
];

// محل اجرای سنگ
export const PROJECT_APPLICATIONS = [
  { value: "facade", label: "نمای ساختمان" },
  { value: "interior_floor", label: "کف داخلی" },
  { value: "interior_wall", label: "دیوار داخلی" },
  { value: "stairs", label: "راه‌پله" },
  { value: "ceiling", label: "سقف" },
  { value: "landscaping", label: "محوطه‌سازی" },
];

// مبنای بودجه
export const BUDGET_BASES = [
  { value: "per_square_meter", label: "هر متر مربع" },
  { value: "whole_project", label: "کل پروژه" },
];

/**
 * ساختار اطلاعات هر پروژه
 */

export function createProjectRequest(formData) {
  return {
    id: null,

    location: {
      province: formData.province,
      city: formData.city,
      climate: formData.climate,
    },

    projectType: formData.projectType,

    application: formData.application,

    budget: {
      min: formData.budgetMin || null,
      max: formData.budgetMax || null,
      currency: "TOMAN",
      basis: formData.budgetUnit || null,
    },

    createdAt: null,
  };
}
