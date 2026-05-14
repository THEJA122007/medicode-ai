"use client";

import Link from "next/link";
import CountUp from "react-countup";
import {
  Activity,
  HeartPulse,
  Brain,
  ShieldAlert,
  Users,
  TrendingUp,
  Stethoscope,
  BellRing,
} from "lucide-react";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      {/* TOP NAVBAR */}
      <header className="border-b border-slate-800 backdrop-blur-xl sticky top-0 z-50 bg-slate-950/70">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <HeartPulse
              className="text-blue-400"
              size={38}
            />

            <div>
              <h1 className="text-3xl font-bold">
                MediCode AI
              </h1>

              <p className="text-gray-400 text-sm">
                Preventive Healthcare Dashboard
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Link href="/add-reading">
              <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-2xl font-semibold shadow-lg">
                Add Reading
              </button>
            </Link>

            <Link href="/">
              <button className="border border-slate-700 hover:border-slate-500 transition px-6 py-3 rounded-2xl">
                Home
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <div>
            <p className="text-blue-400 text-lg font-semibold mb-4">
              AI-Powered Healthcare Intelligence
            </p>

            <h2 className="text-6xl font-bold leading-tight">
              Smart Monitoring For Chronic Diseases
            </h2>

            <p className="text-gray-400 text-xl mt-8 leading-9 max-w-3xl">
              Real-time AI monitoring platform
              for diabetes, blood pressure,
              obesity, and chronic health risks.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-5 mt-10">
              {/* START MONITORING */}
              <Link href="/add-reading">
                <button className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg">
                  Start Monitoring
                </button>
              </Link>

              {/* AI ASSISTANT */}
              <Link href="/assistant">
                <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all duration-300 px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg">
                  🤖 AI Assistant
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT HERO CARD */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-10 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-8">
              <Brain className="text-purple-400" />

              <h3 className="text-3xl font-bold">
                AI Clinical Insights
              </h3>
            </div>

            <div className="space-y-6">
              {/* BP */}
              <div className="bg-slate-800 rounded-2xl p-5">
                <div className="flex justify-between">
                  <p className="text-gray-400">
                    BP Risk Detection
                  </p>

                  <p className="text-red-400 font-bold">
                    High
                  </p>
                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full mt-4">
                  <div className="bg-red-500 h-3 rounded-full w-[82%]" />
                </div>
              </div>

              {/* Sugar */}
              <div className="bg-slate-800 rounded-2xl p-5">
                <div className="flex justify-between">
                  <p className="text-gray-400">
                    Sugar Stability
                  </p>

                  <p className="text-yellow-400 font-bold">
                    Moderate
                  </p>
                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full mt-4">
                  <div className="bg-yellow-500 h-3 rounded-full w-[65%]" />
                </div>
              </div>

              {/* Health Score */}
              <div className="bg-slate-800 rounded-2xl p-5">
                <div className="flex justify-between">
                  <p className="text-gray-400">
                    Overall Health Score
                  </p>

                  <p className="text-green-400 font-bold">
                    Stable
                  </p>
                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full mt-4">
                  <div className="bg-green-500 h-3 rounded-full w-[91%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* CARD 1 */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <Users
              className="text-blue-400 mb-5"
              size={38}
            />

            <h3 className="text-5xl font-bold">
              <CountUp
                end={12000}
                duration={3}
              />
              +
            </h3>

            <p className="text-gray-400 mt-3 text-lg">
              Patients Monitored
            </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <ShieldAlert
              className="text-red-400 mb-5"
              size={38}
            />

            <h3 className="text-5xl font-bold">
              <CountUp
                end={85}
                duration={3}
                suffix="%"
              />
            </h3>

            <p className="text-gray-400 mt-3 text-lg">
              Early Risk Detection
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <Activity
              className="text-green-400 mb-5"
              size={38}
            />

            <h3 className="text-5xl font-bold">
              <CountUp
                end={98}
                duration={3}
                suffix="%"
              />
            </h3>

            <p className="text-gray-400 mt-3 text-lg">
              AI Monitoring Accuracy
            </p>
          </div>

          {/* CARD 4 */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <TrendingUp
              className="text-yellow-400 mb-5"
              size={38}
            />

            <h3 className="text-5xl font-bold">
              <CountUp
                end={24}
                duration={3}
              />
              /7
            </h3>

            <p className="text-gray-400 mt-3 text-lg">
              Live Monitoring
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-semibold text-lg">
            ENTERPRISE FEATURES
          </p>

          <h2 className="text-6xl font-bold mt-5">
            Healthcare AI Ecosystem
          </h2>

          <p className="text-gray-400 text-xl mt-8 max-w-4xl mx-auto leading-9">
            AI-powered healthcare tools for
            hospitals, clinics, and remote
            patient monitoring systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: "🧠",
              title: "AI Risk Detection",
              desc: "Predict future chronic disease risks using AI analytics.",
            },
            {
              icon: "🚨",
              title: "Smart Emergency Alerts",
              desc: "Detect dangerous BP and sugar spikes instantly.",
            },
            {
              icon: "📈",
              title: "Health Trend Analytics",
              desc: "Track patient health progress and fluctuations.",
            },
            {
              icon: "❤️",
              title: "Remote Monitoring",
              desc: "Continuous health tracking from anywhere.",
            },
            {
              icon: "📄",
              title: "EHR Integration",
              desc: "Integrate with hospital electronic records.",
            },
            {
              icon: "💬",
              title: "Doctor Collaboration",
              desc: "Connect healthcare providers and specialists.",
            },
            {
              icon: "⚡",
              title: "AI Automation",
              desc: "Generate automated clinical reports instantly.",
            },
            {
              icon: "🔔",
              title: "Live Notifications",
              desc: "Real-time alerts for abnormal vitals.",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              <div className="text-5xl mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-400 leading-8">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* LIVE STATUS */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-gradient-to-r from-blue-950 to-slate-900 border border-slate-800 rounded-3xl p-10 shadow-2xl">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* CARD */}
            <div>
              <BellRing
                className="text-yellow-400 mb-5"
                size={40}
              />

              <h3 className="text-3xl font-bold">
                AI Emergency Alerts
              </h3>

              <p className="text-gray-400 mt-5 text-lg leading-8">
                Immediate alert system for
                dangerous health conditions.
              </p>
            </div>

            {/* CARD */}
            <div>
              <Stethoscope
                className="text-green-400 mb-5"
                size={40}
              />

              <h3 className="text-3xl font-bold">
                Doctor Monitoring
              </h3>

              <p className="text-gray-400 mt-5 text-lg leading-8">
                Doctors can monitor patient
                vitals remotely in real-time.
              </p>
            </div>

            {/* CARD */}
            <div>
              <HeartPulse
                className="text-red-400 mb-5"
                size={40}
              />

              <h3 className="text-3xl font-bold">
                Preventive Healthcare
              </h3>

              <p className="text-gray-400 mt-5 text-lg leading-8">
                Reduce chronic disease risks
                before emergencies occur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 mt-20 py-10 text-center">
        <h2 className="text-4xl font-bold">
          MediCode AI
        </h2>

        <p className="text-gray-500 mt-4 text-lg">
          AI-powered preventive healthcare
          monitoring platform.
        </p>
      </footer>
    </main>
  );
}