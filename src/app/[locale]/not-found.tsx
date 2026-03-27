import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-slate-900">404</h1>
      <p className="mt-2 text-slate-600">Página não encontrada / Page not found</p>
      <Link href="/" className="mt-6 text-teal-800 underline">
        Home
      </Link>
    </div>
  );
}
