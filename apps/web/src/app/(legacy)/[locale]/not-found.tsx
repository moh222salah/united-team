import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-xl place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-7xl font-extrabold text-brand">404</p>
        <p className="mt-4 text-xl font-bold">Page not found · الصفحة غير موجودة</p>
        <Link href="/" className="btn btn-primary mt-8">Home · الرئيسية</Link>
      </div>
    </div>
  );
}
