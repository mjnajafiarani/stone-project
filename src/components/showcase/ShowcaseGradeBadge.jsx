import { showcaseGradeCategories, showcaseGradeLevels } from "../../data/showcaseProducts";

import {gradeLevelColors, gradeLevelStyles} from "./grades";
/** نشان درجه، مشترک بین کارت ویترین و صفحه جزئیات محصول. */
function ShowcaseGradeBadge({ stone, compact = false }) {
  const category = stone?.gradeCategory;
  const level = stone?.gradeLevel;
  const valid = showcaseGradeCategories.includes(category) && showcaseGradeLevels.includes(level);

  if (!valid) {
    return (
      <span className="inline-flex rounded-full border border-stone-200 bg-white px-3 py-2 text-xs font-bold text-stone-500">
        درجه ثبت نشده
      </span>
    );
  }

  const numberFa = level.toLocaleString("fa-IR");

  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded-full border border-white/80 bg-white/95 py-1 pl-1 pr-3 shadow-sm backdrop-blur-sm ${compact ? "text-xs" : "text-sm"}`}
      aria-label={`رده ${category}، زیر‌درجه ${numberFa}؛ نمونه نمایشی`}
    >
      <span className="font-extrabold text-sang-green">{category}</span>
      <span className="text-[10px] font-semibold text-stone-500">درجه</span>
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full font-black ring-1 ring-inset ${compact ? "h-7 w-7 text-xs" : "h-9 w-9 text-sm"} ${gradeLevelStyles[level]}`}
        title={`درجه ${numberFa} — نشان ${gradeLevelColors[level]}`}
      >
        {numberFa}
      </span>
    </span>
  );
}

export default ShowcaseGradeBadge;
