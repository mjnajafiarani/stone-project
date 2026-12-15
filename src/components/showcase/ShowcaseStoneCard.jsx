import { ArrowLeft, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDemoPrice } from "../../data/showcaseProducts";
import ShowcaseGradeBadge from "./ShowcaseGradeBadge";

/** کارت مشترک محصول؛ در صفحه اصلی و صفحه مستقل ویترین استفاده می‌شود. */
function ShowcaseStoneCard({ stone, className = "" }) {
  return (
    <article
      data-stone-card
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${className}`}
    >
      <div className={`relative h-52 shrink-0 overflow-hidden ${stone.texture}`}>
        <img
          src={stone.image}
          alt={stone.imageAlt}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/5" />
        <div className="absolute right-4 top-4 flex max-w-[calc(100%-2rem)] items-center gap-1.5">
          <ShowcaseGradeBadge stone={stone} compact />
        </div>
        <span className="absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
          {stone.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <MapPin size={14} className="shrink-0 text-sang-gold" />
          <span>{stone.region}</span>
        </div>

        <h3 className="mt-3 text-lg font-extrabold text-sang-green">{stone.name}</h3>

        <div className="mt-auto pt-5">
          <div className="rounded-xl bg-sang-cream p-4">
            <span className="text-xs text-stone-500">قیمت نمایشی هر مترمربع</span>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-lg font-black text-sang-green">
                {formatDemoPrice(stone.demoPrice)}
              </span>
              <span className="text-xs text-stone-500">تومان</span>
            </div>
          </div>

          <Link
            to={`/stone-prices/${stone.slug}`}
            className="group/details mt-5 flex w-full items-center justify-between rounded-xl border border-sang-green/20 px-4 py-3 text-sm font-bold text-sang-green transition-colors duration-300 hover:border-sang-green hover:bg-sang-green hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sang-gold"
          >
            <span>مشاهده مشخصات سنگ</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg text-sang-green transition-colors group-hover/details:bg-sang-gold group-hover/details:text-sang-dark">
              <ArrowLeft size={17} />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ShowcaseStoneCard;
