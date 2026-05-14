import Link from "next/link";
import { HeartPulse } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full bg-slate-950/90 backdrop-blur-xl border-b border-slate-800 px-8 py-5 flex items-center justify-between sticky top-0 z-50">
      
      {/* LOGO */}
      <div className="flex items-center gap-3">
        <HeartPulse
          className="text-blue-500"
          size={34}
        />

        <div>
          <h1 className="text-3xl font-bold text-white">
            MediCode AI
          </h1>

          <p className="text-xs text-slate-400">
            AI Healthcare Platform
          </p>
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="flex items-center gap-8">
        <Link
          href="/"
          className="text-gray-300 hover:text-blue-400 transition text-lg"
        >
          Home
        </Link>

        <Link
          href="/dashboard"
          className="text-gray-300 hover:text-blue-400 transition text-lg"
        >
          Dashboard
        </Link>

        <Link
          href="/add-reading"
          className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-2xl text-white font-semibold shadow-lg"
        >
          Add Reading
        </Link>
      </div>
    </nav>
  );
}