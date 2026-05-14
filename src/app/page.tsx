"use client";

import CountUp from "react-countup";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-[radial-gradient(circle_at_top,_#0f172a,_#020617_60%)]">
      {/* HERO SECTION */}
      <section className="px-6 md:px-12 py-28">
        <div className="max-w-6xl">
          <p className="text-blue-400 text-xl font-semibold mb-5">
            AI-Powered Preventive Healthcare
          </p>

          <h1 className="text-7xl font-bold leading-tight">
            Smart Chronic Disease Monitoring Platform
          </h1>

          <p className="text-gray-400 text-2xl mt-10 leading-10 max-w-4xl">
            MediCode AI helps hospitals and healthcare
            providers monitor diabetes, blood pressure,
            and chronic disease risks using real-time
            AI analytics.
          </p>

          <div className="flex flex-wrap gap-6 mt-12">
            <Link href="/add-reading">
              <button className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-8 py-4 rounded-2xl text-xl font-semibold shadow-lg">
                Launch Dashboard
              </button>
            </Link>

            <Link href="/patients">
              <button className="border border-slate-700 hover:border-slate-500 hover:bg-slate-900 transition-all duration-300 px-8 py-4 rounded-2xl text-xl">
                View Patients
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="text-6xl font-bold mb-8">
            Advanced AI Healthcare Features
          </h2>

          <p className="text-gray-400 text-xl max-w-4xl mx-auto leading-9">
            Enterprise healthcare platform designed for
            preventive care and chronic disease management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              emoji: "🧠",
              title: "AI Risk Detection",
              desc: "Predict chronic disease risks using machine learning analytics.",
            },
            {
              emoji: "🚨",
              title: "Smart Alerts",
              desc: "Real-time alerts for dangerous BP and sugar spikes.",
            },
            {
              emoji: "📈",
              title: "Trend Analysis",
              desc: "Analyze patient health patterns and fluctuations.",
            },
            {
              emoji: "📱",
              title: "Remote Monitoring",
              desc: "Monitor patient vitals from anywhere in real-time.",
            },
            {
              emoji: "❤️",
              title: "Live Health Tracking",
              desc: "Continuous BP and glucose monitoring system.",
            },
            {
              emoji: "📄",
              title: "EHR Integration",
              desc: "Connect electronic health records seamlessly.",
            },
            {
              emoji: "💬",
              title: "Doctor Collaboration",
              desc: "Enable communication between healthcare teams.",
            },
            {
              emoji: "⚡",
              title: "AI Automation",
              desc: "Generate smart healthcare reports automatically.",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 hover:scale-[1.03] 
              hover:border-blue-500/40 transition-all duration-500"
            >
              <div className="text-5xl mb-6">
                {feature.emoji}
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

      {/* ENTERPRISE SECTION */}
      <section className="py-28 px-6 md:px-12 bg-slate-900">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <div>
            <p className="text-blue-400 text-xl font-semibold mb-4">
              Enterprise Healthcare Intelligence
            </p>

            <h2 className="text-6xl font-bold leading-tight mb-8">
              Transforming Preventive Healthcare with AI
            </h2>

            <p className="text-gray-400 text-xl leading-9 mb-10">
              AI-powered monitoring platform for hospitals,
              clinics, and healthcare providers.
            </p>

            {/* STATS */}
            <div className="grid grid-cols-2 gap-6">
              {/* Card 1 */}
              <div className="bg-slate-950 p-6 rounded-3xl shadow-xl">
                <h3 className="text-5xl font-bold text-blue-400">
                  <CountUp
                    end={98}
                    duration={3}
                    suffix="%"
                  />
                </h3>

                <p className="text-gray-400 mt-3">
                  Monitoring Accuracy
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-slate-950 p-6 rounded-3xl shadow-xl">
                <h3 className="text-5xl font-bold text-green-400">
                  <CountUp
                    end={24}
                    duration={3}
                  />
                  /7
                </h3>

                <p className="text-gray-400 mt-3">
                  AI Monitoring
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-slate-950 p-6 rounded-3xl shadow-xl">
                <h3 className="text-5xl font-bold text-red-400">
                  <CountUp
                    end={85}
                    duration={3}
                    suffix="%"
                  />
                </h3>

                <p className="text-gray-400 mt-3">
                  Early Detection
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-slate-950 p-6 rounded-3xl shadow-xl">
                <h3 className="text-5xl font-bold text-yellow-400">
                  <CountUp
                    end={10}
                    duration={3}
                  />
                  K+
                </h3>

                <p className="text-gray-400 mt-3">
                  Future Patients
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-8">
            <div className="bg-slate-950 p-8 rounded-3xl shadow-2xl">
              <h3 className="text-3xl font-bold mb-5">
                🧠 AI Clinical Intelligence
              </h3>

              <p className="text-gray-400 text-lg leading-8">
                Predictive analytics continuously analyze
                patient vitals and chronic disease risks.
              </p>
            </div>

            <div className="bg-slate-950 p-8 rounded-3xl shadow-2xl">
              <h3 className="text-3xl font-bold mb-5">
                ❤️ Remote Patient Monitoring
              </h3>

              <p className="text-gray-400 text-lg leading-8">
                Real-time AI monitoring dashboards for
                patients and healthcare providers.
              </p>
            </div>

            <div className="bg-slate-950 p-8 rounded-3xl shadow-2xl">
              <h3 className="text-3xl font-bold mb-5">
                🚨 Emergency Prevention
              </h3>

              <p className="text-gray-400 text-lg leading-8">
                Detect dangerous health patterns before
                emergencies happen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-28 px-6 md:px-12 text-center">
        <h2 className="text-6xl font-bold leading-tight">
          Building the Future of
          <br />
          Preventive Healthcare
        </h2>

        <p className="text-gray-400 text-2xl mt-10 max-w-4xl mx-auto leading-10">
          Empowering healthcare providers with AI-driven
          monitoring, predictive analytics, and chronic
          disease prevention systems.
        </p>

        <div className="mt-12">
          <Link href="/add-reading">
            <button className="bg-gradient-to-r from-blue-500 to-cyan-500
                shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:scale-105">
              Start Monitoring
            </button>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 text-center py-12">
        <h2 className="text-4xl font-bold">
          MediCode AI
        </h2>

        <p className="text-gray-500 mt-5 text-lg">
          AI-powered preventive healthcare platform.
        </p>
      </footer>
    </main>
  );
}