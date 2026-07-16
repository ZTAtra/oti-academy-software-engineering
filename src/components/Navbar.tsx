
import Link from "next/link";

export function Navbar() {
  return (
    <nav className="border-b border-slate-200 bg-black">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="text-lg font-bold text-slate-200"
        >
          OTI Dashboard
        </Link>

        <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-200">
          <Link
            href="/"
            className="hover:text-slate-500"
          >
            Home
          </Link>

          <Link
            href="/dashboard"
            className="hover:text-slate-500"
          >
            Dashboard
          </Link>

          <Link
            href="/notes"
            className="hover:text-slate-500"
          >
            Notes
          </Link>
        </div>
      </div>
    </nav>
  );
}


