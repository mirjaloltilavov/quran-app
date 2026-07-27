import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h2 className="text-xl font-bold text-slate-800">Sahifa topilmadi</h2>
      <p className="mt-2 text-slate-500">
        Bunday sura mavjud emas (faqat 1–114).
      </p>
      <Link
        href="/"
        className="mt-4 inline-block rounded-lg bg-brand px-4 py-2 text-sm text-white"
      >
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}
