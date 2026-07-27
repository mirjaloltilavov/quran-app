import { getSurahList } from "@/lib/quran";
import SurahListClient from "@/components/SurahListClient";

// Sahifani statik generatsiya qilamiz (kunlik yangilanadi)
export const revalidate = 86400;

export default async function HomePage() {
  const surahs = await getSurahList();

  return (
    <div>
      <section className="text-center py-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
          Qur&apos;onni transliteratsiya orqali o&apos;qing
        </h1>
        <p className="mt-2 text-slate-500 max-w-xl mx-auto">
          Arabcha o&apos;qishni bilmasangiz ham — har bir oyatning lotincha
          o&apos;qilishi hamda o&apos;zbekcha, ruscha va inglizcha tarjimasi bilan.
        </p>
      </section>

      <SurahListClient surahs={surahs} />
    </div>
  );
}
