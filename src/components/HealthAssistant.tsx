"use client";

import Link from "next/link";
import {
  HeartPulse,
  LayoutDashboard,
  Activity,
  Bot,
  Home,
} from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600/20 p-3 rounded-2xl">
            <HeartPulse
              className="text-blue-400"
              size={30}
            />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">
              MediCode AI
            </h1>

            <p className="text-sm text-gray-400">
              Smart Healthcare Platform
            </p>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="hidden md:flex items-center gap-3">
          {/* HOME */}
          <Link href="/">
            <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all cursor-pointer">
              <Home
                size={18}
                className="text-blue-400"
              />

              <span className="text-gray-300">
                Home
              </span>
            </div>
          </Link>

          {/* DASHBOARD */}
          <Link href="/dashboard">
            <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all cursor-pointer">
              <LayoutDashboard
                size={18}
                className="text-green-400"
              />

              <span className="text-gray-300">
                Dashboard
              </span>
            </div>
          </Link>

          {/* ADD READING */}
          <Link href="/add-reading">
            <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all cursor-pointer">
              <Activity
                size={18}
                className="text-yellow-400"
              />

              <span className="text-gray-300">
                Add Reading
              </span>
            </div>
          </Link>

          {/* AI ASSISTANT */}
          <Link href="/assistant">
            <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 transition-all shadow-lg cursor-pointer">
              <Bot size={18} />

              <span className="font-medium">
                AI Assistant
              </span>
            </div>
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <div className="md:hidden">
          <button className="bg-slate-800 p-3 rounded-xl">
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}