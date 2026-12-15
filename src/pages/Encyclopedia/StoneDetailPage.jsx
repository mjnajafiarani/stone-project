import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import StoneDetailTemplate from "./StoneDetailTemplate";
import { stoneDataBySlug } from "../../data/stones";

export default function StoneDetailPage() {
  const { slug } = useParams();
  const stone = Object.hasOwn(stoneDataBySlug,slug) ? stoneDataBySlug[slug] : null;

  useEffect(() => {
    const previousTitle = document.title;
    let description = document.querySelector('meta[name="description"]');
    const createdDescription = !description;
    const previousDescription = description?.content;

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    document.title = stone?.title ?? "صفحه پیدا نشد | همیار سنگ";
    description.content =
      stone?.description ?? "صفحه موردنظر در دانشنامه همیار سنگ پیدا نشد.";

    return () => {
      document.title = previousTitle;

      if (createdDescription) {
        description.remove();
      } else {
        description.content = previousDescription ?? "";
      }
    };
  }, [slug, stone]);

  if (!stone) {
    return (
      <main className="mx-auto max-w-7xl px-5 py-20 text-center">
        <h1 className="text-2xl font-black text-sang-green">
          این دسته‌بندی پیدا نشد.
        </h1>
        <Link
          to="/encyclopedia"
          className="mt-6 inline-block font-bold text-sang-gold"
        >
          بازگشت به دانشنامه سنگ
        </Link>
      </main>
    );
  }

  return <StoneDetailTemplate stone={stone} />;
}
