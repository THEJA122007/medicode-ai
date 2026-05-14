"use client";

import { useState } from "react";

import {
  HeartPulse,
  Activity,
  ShieldAlert,
  Sparkles,
  Target,
  Heart,
} from "lucide-react";

export default function AddReading() {
  const [bp, setBp] = useState("");
  const [sugar, setSugar] = useState("");

  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const [message, setMessage] = useState("");

  const [bmi, setBmi] =
    useState<number | null>(null);

  const [bmiStatus, setBmiStatus] =
    useState("");

  const [healthScore, setHealthScore] =
    useState(0);

  const [riskLevel, setRiskLevel] =
    useState("");

  // AI RISK STATES
  const [heartRisk, setHeartRisk] =
    useState(0);

  const [diabetesRisk, setDiabetesRisk] =
    useState(0);

  const [obesityRisk, setObesityRisk] =
    useState("");

  const [stressRisk, setStressRisk] =
    useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    const sugarValue = Number(sugar);

    const heightMeters =
      Number(height) / 100;

    const bmiValue =
      Number(weight) /
      (heightMeters * heightMeters);

    setBmi(Number(bmiValue.toFixed(1)));

    let bmiResult = "";

    let score = 95;

    // BMI STATUS
    if (bmiValue < 18.5) {
      bmiResult = "Underweight";
      score = 72;
      setRiskLevel("Low");
    } else if (bmiValue < 25) {
      bmiResult = "Normal";
      score = 95;
      setRiskLevel("Minimal");
    } else if (bmiValue < 30) {
      bmiResult = "Overweight";
      score = 78;
      setRiskLevel("Moderate");
    } else if (bmiValue < 35) {
      bmiResult = "Obesity";
      score = 58;
      setRiskLevel("High");
    } else {
      bmiResult = "Extreme Obesity";
      score = 40;
      setRiskLevel("Critical");
    }

    if (sugarValue > 220) {
      score -= 20;
    } else if (sugarValue > 180) {
      score -= 10;
    }

    setHealthScore(score);

    setBmiStatus(bmiResult);

    // AI RISK PREDICTION
    let heartRiskValue = 20;

    let diabetesRiskValue = 20;

    let obesityRiskValue = "Low";

    let stressRiskValue = "Low";

    // SUGAR ANALYSIS
    if (sugarValue > 140) {
      diabetesRiskValue += 25;
      stressRiskValue = "Moderate";
    }

    if (sugarValue > 200) {
      diabetesRiskValue += 35;
      stressRiskValue = "High";
    }

    // BMI ANALYSIS
    if (bmiValue >= 25) {
      heartRiskValue += 20;
      diabetesRiskValue += 15;
      obesityRiskValue = "Moderate";
    }

    if (bmiValue >= 30) {
      heartRiskValue += 35;
      diabetesRiskValue += 25;
      obesityRiskValue = "High";
    }

    // BP ANALYSIS
    const systolic = Number(
      bp.split("/")[0]
    );

    if (systolic > 140) {
      heartRiskValue += 25;
    }

    if (systolic > 170) {
      heartRiskValue += 35;
      stressRiskValue = "High";
    }

    heartRiskValue = Math.min(
      heartRiskValue,
      98
    );

    diabetesRiskValue = Math.min(
      diabetesRiskValue,
      98
    );

    setHeartRisk(heartRiskValue);

    setDiabetesRisk(
      diabetesRiskValue
    );

    setObesityRisk(
      obesityRiskValue
    );

    setStressRisk(stressRiskValue);

    // AI MESSAGE
    let aiMessage =
      "Your health looks stable. Maintain a healthy lifestyle.";

    if (sugarValue > 220) {
      aiMessage =
        "Critical sugar trend detected. Please consult a doctor immediately.";
    } else if (sugarValue > 180) {
      aiMessage =
        "Your sugar levels are increasing. Reduce sugar intake and improve sleep cycle.";
    }

    if (bmiValue >= 30) {
      aiMessage +=
        " High BMI detected. Increased obesity-related health risks identified.";
    }

    setMessage(aiMessage);
  };

  return (
    
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white p-6 md:p-10">
      {/* HEADER */}
      <div className="mb-10">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600/20 p-4 rounded-2xl">
            <HeartPulse
              className="text-blue-400"
              size={40}
            />
          </div>

          <div>
            <h1 className="text-5xl font-bold">
              MediCode AI
            </h1>

            <p className="text-gray-400 mt-2 text-lg">
              AI-powered preventive healthcare
              intelligence platform
            </p>
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* FORM */}
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <Activity className="text-green-400" />

            <h2 className="text-3xl font-semibold">
              Add Health Reading
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) =>
                  setAge(e.target.value)
                }
                className="w-full bg-slate-800 border border-slate-700 p-4 rounded-2xl"
              />

              <select
                value={gender}
                onChange={(e) =>
                  setGender(e.target.value)
                }
                className="w-full bg-slate-800 border border-slate-700 p-4 rounded-2xl"
              >
                <option value="">
                  Select Gender
                </option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

                <option value="Other">
                  Other
                </option>
              </select>

              <input
                type="number"
                placeholder="Height (cm)"
                value={height}
                onChange={(e) =>
                  setHeight(e.target.value)
                }
                className="w-full bg-slate-800 border border-slate-700 p-4 rounded-2xl"
              />

              <input
                type="number"
                placeholder="Weight (kg)"
                value={weight}
                onChange={(e) =>
                  setWeight(e.target.value)
                }
                className="w-full bg-slate-800 border border-slate-700 p-4 rounded-2xl"
              />

              <input
                type="text"
                placeholder="Blood Pressure"
                value={bp}
                onChange={(e) =>
                  setBp(e.target.value)
                }
                className="w-full bg-slate-800 border border-slate-700 p-4 rounded-2xl"
              />

              <input
                type="number"
                placeholder="Sugar Level"
                value={sugar}
                onChange={(e) =>
                  setSugar(e.target.value)
                }
                className="w-full bg-slate-800 border border-slate-700 p-4 rounded-2xl"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl text-lg font-semibold"
            >
              Analyze Health Data
            </button>
          </form>
        </div>

        {/* AI INSIGHTS */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="text-yellow-400" />

            <h2 className="text-3xl font-semibold">
              AI Insights
            </h2>
          </div>

          {message ? (
            <div className="space-y-6">
              {/* HEALTH SCORE */}
              <div className="bg-gradient-to-r from-green-900 to-emerald-700 p-6 rounded-3xl">
                <div className="flex items-center gap-3">
                  <Heart />

                  <h3 className="text-2xl font-bold">
                    Health Score
                  </h3>
                </div>

                <p className="text-6xl font-bold mt-5">
                  {healthScore}/100
                </p>

                <p className="mt-3 text-lg">
                  {riskLevel} Risk Level
                </p>
              </div>

              {/* BMI */}
              <div className="bg-slate-800 p-5 rounded-2xl">
                <h3 className="text-2xl font-bold">
                  BMI Result
                </h3>

                <p className="text-5xl font-bold text-blue-400 mt-3">
                  {bmi}
                </p>

                <p className="text-gray-300 mt-2">
                  {bmiStatus}
                </p>
              </div>

              {/* AI RISK */}
              <div className="bg-gradient-to-br from-purple-950/40 to-slate-900 border border-purple-800 rounded-3xl p-6">
                <h2 className="text-3xl font-bold mb-6">
                  🧠 AI Risk Prediction
                </h2>

                <div className="space-y-6">
                  {/* HEART */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>
                        ❤️ Heart Disease Risk
                      </span>

                      <span className="text-red-400 font-bold">
                        {heartRisk}%
                      </span>
                    </div>

                    <div className="w-full bg-slate-800 rounded-full h-4">
                      <div
                        className="bg-red-500 h-4 rounded-full"
                        style={{
                          width: `${heartRisk}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* DIABETES */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>
                        🩸 Diabetes Risk
                      </span>

                      <span className="text-yellow-400 font-bold">
                        {diabetesRisk}%
                      </span>
                    </div>

                    <div className="w-full bg-slate-800 rounded-full h-4">
                      <div
                        className="bg-yellow-500 h-4 rounded-full"
                        style={{
                          width: `${diabetesRisk}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* OBESITY */}
                  <div className="bg-slate-800 p-4 rounded-2xl flex justify-between">
                    <span>
                      ⚖ Obesity Risk
                    </span>

                    <span className="text-orange-400 font-bold">
                      {obesityRisk}
                    </span>
                  </div>

                  {/* STRESS */}
                  <div className="bg-slate-800 p-4 rounded-2xl flex justify-between">
                    <span>
                      😵 Stress Level
                    </span>

                    <span className="text-pink-400 font-bold">
                      {stressRisk}
                    </span>
                  </div>
                </div>
              </div>

              {/* DAILY GOALS */}
              <div className="bg-slate-800 p-5 rounded-2xl">
                <div className="flex items-center gap-3 mb-5">
                  <Target className="text-green-400" />

                  <h3 className="text-2xl font-bold">
                    Daily Goals
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-900 p-4 rounded-xl">
                    ✅ Walk 8000 Steps
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl">
                    💧 Drink 3L Water
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl">
                    😴 Sleep 8 Hours
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl">
                    🥗 Maintain Healthy Diet
                  </div>
                </div>
              </div>

              {/* ALERT */}
              <div className="bg-red-950/40 border border-red-800 p-5 rounded-2xl">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldAlert className="text-red-400" />

                  <h3 className="text-xl font-semibold text-red-300">
                    Preventive Alert
                  </h3>
                </div>

                <p className="text-gray-300">
                  Continuous monitoring can help
                  detect chronic health risks
                  before emergencies occur.
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-center">
              <p className="text-gray-500 text-lg">
                Enter patient details to generate
                AI healthcare insights.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}