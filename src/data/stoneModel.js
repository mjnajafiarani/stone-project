
/**
 * Stone Data Model
 * مدل اولیه اطلاعات سنگ‌های همیار سنگ
 */

// انواع سنگ
export const STONE_TYPES = [
  { value: "travertine", label: "تراورتن" },
  { value: "marble", label: "مرمریت" },
  { value: "crystal", label: "چینی / کریستال" },
  { value: "onyx", label: "مرمر" },
  { value: "granite", label: "گرانیت" },
];

// درجات اصلی
export const STONE_GRADES = [1, 2, 3];

// کیفیت‌های زیرمجموعه
export const STONE_QUALITIES = [
  { value: "super", label: "سوپر" },
  { value: "excellent", label: "ممتاز" },
  { value: "weak", label: "ضعیف" },
];

/**
 * ساختار اطلاعات هر سنگ:
 *
 * {
 *   id: "stone-001",
 *   name: "تراورتن عباس‌آباد",
 *   type: "travertine",
 *
 *   origin: {
 *     province: "...",
 *     region: "..."
 *   },
 *
 *   classification: {
 *     grade: 1,
 *     quality: "super"
 *   },
 *
 *   technicalProperties: {
 *     waterAbsorption: null,
 *     compressiveStrength: null,
 *     frostResistance: null
 *   }
 * }
 */

// فعلاً اطلاعات واقعی وارد نمی‌کنیم.
export const stones = [];
