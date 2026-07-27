import Link from "next/link";
import { notFound } from "next/navigation";
import { getSurah } from "@/lib/quran";
import Reader from "@/components/Reader";

export const revalidate = 86400;

// 114 surani oldindan statik generatsiya qilamiz (tez ochilishi uchun)
export async function generateStaticParams() {
  return Array.from({ length: 114 }, (_, i) => ({ id: String(i + 1) }));
}

export default async function SurahPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1 || id > 114) notFound();

  const surah = await getSurah(id);

  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        {id > 1 ? (
          <Link href={`/surah/${id - 1}`} className="text-brand hover:underline">
            ← Oldingi
          </Link>
        ) : (
          <span />
        )}
        {id < 114 ? (
          <Link href={`/surah/${id + 1}`} className="text-brand hover:underline">
            Keyingi →
          </Link>
        ) : (
          <span />
        )}
      </div>

      <header className="mt-3 rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-6 text-center text-white">
        <p className="arabic text-3xl">{surah.meta.name}</p>
        <h1 className="mt-1 text-xl font-bold">
          {surah.meta.number}. {surah.meta.englishName}
        </h1>
        <p className="mt-1 text-sm text-white/80">
          {surah.meta.englishNameTranslation} · {surah.meta.numberOfAyahs} oyat ·{" "}
          {surah.meta.revelationType === "Meccan" ? "Makka" : "Madina"}
        </p>
      </header>

      <Reader ayahs={surah.ayahs} />
    </div>
  );
}
