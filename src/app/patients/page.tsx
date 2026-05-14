"use client";

import {
  Search,
  Filter,
  HeartPulse,
  ShieldAlert,
  Activity,
  UserRound,
} from "lucide-react";

const patients = [
  {
    id: 1,
    name: "Rahul Sharma",
    age: 45,
    bmi: 31.2,
    sugar: 245,
    bp: "160/100",
    risk: "High",
  },
  {
    id: 2,
    name: "Priya Nair",
    age: 29,
    bmi: 22.4,
    sugar: 110,
    bp: "120/80",
    risk: "Low",
  },
  {
    id: 3,
    name: "Arjun Kumar",
    age: 54,
    bmi: 28.1,
    sugar: 180,
    bp: "145/95",
    risk: "Moderate",
  },
  {
    id: 4,
    name: "Sneha Patel",
    age: 38,
    bmi: 35.4,
    sugar: 260,
    bp: "170/110",
    risk: "Critical",
  },
];

export default function PatientsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white p-6 md:p-10">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-3">
            <HeartPulse
              className="text-blue-400"
              size={40}
            />

            <h1 className="text-5xl font-bold">
              Patient Dashboard
            </h1>
          </div>

          <p className="text-gray-400 text-lg mt-4">
            AI-powered patient monitoring &
            healthcare analytics.
          </p>
        </div>

        {/* SEARCH */}
        <div className="flex items-center gap-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 flex items-center gap-3 w-full lg:w-[350px]">
            <Search className="text-gray-400" />

            <input
              type="text"
              placeholder="Search patients..."
              className="bg-transparent outline-none w-full text-white"
            />
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 transition-all px-5 py-3 rounded-2xl flex items-center gap-2 font-semibold">
            <Filter size={18} />
            Filter
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400">
                Total Patients
              </p>

              <h2 className="text-4xl font-bold mt-2">
                1,248
              </h2>
            </div>

            <UserRound
              className="text-blue-400"
              size={40}
            />
          </div>
        </div>

        <div className="bg-red-950/30 border border-red-800 rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-300">
                Critical Cases
              </p>

              <h2 className="text-4xl font-bold mt-2 text-red-400">
                18
              </h2>
            </div>

            <ShieldAlert
              className="text-red-400"
              size={40}
            />
          </div>
        </div>

        <div className="bg-yellow-950/30 border border-yellow-700 rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-300">
                AI Risk Alerts
              </p>

              <h2 className="text-4xl font-bold mt-2 text-yellow-400">
                62
              </h2>
            </div>

            <Activity
              className="text-yellow-400"
              size={40}
            />
          </div>
        </div>

        <div className="bg-green-950/30 border border-green-800 rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-300">
                Stable Patients
              </p>

              <h2 className="text-4xl font-bold mt-2 text-green-400">
                89%
              </h2>
            </div>

            <HeartPulse
              className="text-green-400"
              size={40}
            />
          </div>
        </div>
      </div>

      {/* PATIENT TABLE */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-3xl font-bold">
            Live Patient Monitoring
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800/80">
              <tr className="text-left text-gray-300">
                <th className="p-5">Patient</th>
                <th className="p-5">Age</th>
                <th className="p-5">BMI</th>
                <th className="p-5">Sugar</th>
                <th className="p-5">Blood Pressure</th>
                <th className="p-5">Risk Level</th>
                <th className="p-5">Status</th>
              </tr>
            </thead>

            <tbody>
              {patients.map((patient) => (
                <tr
                  key={patient.id}
                  className="border-b border-slate-800 hover:bg-slate-800/40 transition-all"
                >
                  <td className="p-5 font-semibold">
                    {patient.name}
                  </td>

                  <td className="p-5 text-gray-300">
                    {patient.age}
                  </td>

                  <td className="p-5">
                    {patient.bmi}
                  </td>

                  <td className="p-5">
                    {patient.sugar} mg/dL
                  </td>

                  <td className="p-5">
                    {patient.bp}
                  </td>

                  <td className="p-5">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        patient.risk === "Critical"
                          ? "bg-red-500/20 text-red-400"
                          : patient.risk === "High"
                          ? "bg-orange-500/20 text-orange-400"
                          : patient.risk === "Moderate"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-green-500/20 text-green-400"
                      }`}
                    >
                      {patient.risk}
                    </span>
                  </td>

                  <td className="p-5">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          patient.risk === "Critical"
                            ? "bg-red-500"
                            : patient.risk === "High"
                            ? "bg-orange-400"
                            : patient.risk === "Moderate"
                            ? "bg-yellow-400"
                            : "bg-green-400"
                        }`}
                      />

                      <span className="text-gray-300">
                        Live
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* LIVE ACTIVITY */}
      <div className="mt-10 bg-slate-900/70 border border-slate-800 rounded-3xl p-6">
        <h2 className="text-3xl font-bold mb-6">
          ⚡ Live AI Monitoring Feed
        </h2>

        <div className="space-y-4">
          <div className="bg-slate-800 p-4 rounded-2xl">
            🚨 Critical sugar spike detected for
            Sneha Patel.
          </div>

          <div className="bg-slate-800 p-4 rounded-2xl">
            🟢 Rahul Sharma vitals synced
            successfully.
          </div>

          <div className="bg-slate-800 p-4 rounded-2xl">
            ⚠ AI detected hypertension risk in
            Arjun Kumar.
          </div>
        </div>
      </div>
    </main>
  );
}