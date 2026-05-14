"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  HeartPulse,
  Bot,
  User,
  Send,
  Brain,
  ShieldAlert,
  Activity,
  Sparkles,
  Mic,
  BellRing,
  Clock3,
  TrendingUp,
  Stethoscope,
  Salad,
  Dumbbell,
  Moon,
} from "lucide-react";

export default function AssistantPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text:
        "Hello 👋 I am MediCode AI Assistant. I can analyze BMI, sugar trends, blood pressure risks, diet plans, exercise recommendations, sleep quality, stress management, and preventive healthcare insights.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const quickPrompts = [
    "How to reduce high sugar levels?",
    "Best diet for obesity",
    "Healthy BMI range",
    "Exercise for diabetes patients",
    "Tips for heart health",
    "Daily protein requirements",
  ];

  const generateAIResponse = (question: string) => {
    const q = question.toLowerCase();

    if (q.includes("sugar") || q.includes("diabetes")) {
      return `🩸 Diabetes & Sugar Control Recommendations:\n\n• Reduce sugary drinks and processed foods\n• Walk at least 30–45 mins daily\n• Eat high-fiber foods like oats & vegetables\n• Monitor sugar levels regularly\n• Sleep 7–8 hours daily\n• Drink 3L water/day\n\n⚠ Continuous sugar spikes can increase heart disease risks.`;
    }

    if (q.includes("bmi") || q.includes("weight")) {
      return `⚖ BMI Health Guidance:\n\n• Underweight → Increase protein & calorie intake\n• Normal → Maintain balanced nutrition\n• Overweight → Reduce sugar and processed carbs\n• Obesity → Focus on calorie deficit and cardio\n\n🏃 Recommended: 8k–10k daily steps for healthy metabolism.`;
    }

    if (q.includes("diet") || q.includes("food")) {
      return `🥗 Smart Diet Recommendations:\n\nProtein → Eggs, Fish, Chicken, Paneer\nCarbs → Brown Rice, Oats, Millets\nHealthy Fats → Nuts, Seeds, Olive Oil\nFiber → Fruits & Vegetables\nHydration → 2–3 Liters Water Daily\n\n🚫 Avoid soft drinks, excess sugar, and junk food.`;
    }

    if (q.includes("exercise") || q.includes("workout")) {
      return `🏃 Exercise Recommendations:\n\n• Walking → 30–45 mins/day\n• Cardio → 3–5 days/week\n• Strength Training → 2–3 days/week\n• Yoga & Meditation → 20 mins/day\n• Stretching → Daily\n\n💪 Regular exercise improves heart health and metabolism.`;
    }

    if (q.includes("heart") || q.includes("bp")) {
      return `❤️ Heart Health Recommendations:\n\n• Reduce sodium intake\n• Avoid smoking and alcohol\n• Monitor BP regularly\n• Walk daily\n• Maintain healthy BMI\n• Practice stress management\n\n⚠ High BP can increase stroke and heart attack risks.`;
    }

    if (q.includes("sleep") || q.includes("stress")) {
      return `🌙 Sleep & Stress Management:\n\n• Sleep 7–8 hours daily\n• Reduce screen time before sleep\n• Practice meditation\n• Avoid caffeine at night\n• Maintain fixed sleep schedule\n\n🧠 Proper sleep improves immunity and metabolism.`;
    }

    return `🤖 AI Preventive Healthcare Insights:\n\n• Maintain healthy BMI\n• Follow balanced nutrition\n• Monitor BP and sugar regularly\n• Exercise consistently\n• Stay hydrated\n• Sleep properly\n\n🏥 Preventive healthcare helps reduce chronic disease risks before emergencies occur.`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    setTimeout(() => {
      const aiReply = {
        role: "assistant",
        text: generateAIResponse(input),
      };

      setMessages((prev) => [...prev, aiReply]);
      setLoading(false);
    }, 1200);

    setInput("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white overflow-hidden">
      {/* NAVBAR */}
      <header className="border-b border-slate-800 sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <HeartPulse className="text-blue-400" size={36} />

            <div>
              <h1 className="text-3xl font-bold">
                MediCode AI
              </h1>

              <p className="text-gray-400 text-sm">
                AI Healthcare Assistant
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Link href="/dashboard">
              <button className="bg-slate-800 hover:bg-slate-700 transition px-5 py-3 rounded-2xl">
                Dashboard
              </button>
            </Link>

            <Link href="/add-reading">
              <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-2xl font-semibold">
                Add Reading
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT PANEL */}
          <div className="space-y-6">
            {/* AI STATUS */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Brain className="text-purple-400" />

                <h2 className="text-2xl font-bold">
                  AI Monitoring
                </h2>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-gray-400">
                      Health Risk Detection
                    </p>

                    <p className="text-green-400 font-bold">
                      92%
                    </p>
                  </div>

                  <div className="w-full h-3 rounded-full bg-slate-700 overflow-hidden">
                    <div className="h-3 bg-green-500 w-[92%] rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-gray-400">
                      Sugar Monitoring
                    </p>

                    <p className="text-yellow-400 font-bold">
                      78%
                    </p>
                  </div>

                  <div className="w-full h-3 rounded-full bg-slate-700 overflow-hidden">
                    <div className="h-3 bg-yellow-500 w-[78%] rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-gray-400">
                      BP Stability
                    </p>

                    <p className="text-red-400 font-bold">
                      65%
                    </p>
                  </div>

                  <div className="w-full h-3 rounded-full bg-slate-700 overflow-hidden">
                    <div className="h-3 bg-red-500 w-[65%] rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 shadow-2xl">
              <h2 className="text-2xl font-bold mb-6">
                Smart Health Modules
              </h2>

              <div className="space-y-4">
                <div className="bg-slate-800 rounded-2xl p-4 flex items-center gap-4">
                  <Salad className="text-green-400" />

                  <div>
                    <h3 className="font-semibold">
                      Diet Intelligence
                    </h3>

                    <p className="text-gray-400 text-sm">
                      Personalized nutrition guidance
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800 rounded-2xl p-4 flex items-center gap-4">
                  <Dumbbell className="text-blue-400" />

                  <div>
                    <h3 className="font-semibold">
                      Fitness Tracking
                    </h3>

                    <p className="text-gray-400 text-sm">
                      Daily exercise recommendations
                    </p>
                  </div>
                </div>

                <div className="bg-slate-800 rounded-2xl p-4 flex items-center gap-4">
                  <Moon className="text-purple-400" />

                  <div>
                    <h3 className="font-semibold">
                      Sleep Optimization
                    </h3>

                    <p className="text-gray-400 text-sm">
                      Sleep quality improvement
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ALERT */}
            <div className="bg-red-950/30 border border-red-800 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <ShieldAlert className="text-red-400" />

                <h2 className="text-2xl font-bold text-red-300">
                  Preventive Alert
                </h2>
              </div>

              <p className="text-gray-300 leading-8">
                Continuous AI monitoring helps detect chronic diseases before emergencies occur.
              </p>
            </div>
          </div>

          {/* CHAT SECTION */}
          <div className="lg:col-span-2 bg-slate-900/70 border border-slate-800 rounded-3xl shadow-2xl flex flex-col h-[850px] overflow-hidden">
            {/* TOP */}
            <div className="border-b border-slate-800 p-6 flex items-center justify-between bg-slate-950/60">
              <div className="flex items-center gap-3">
                <Bot className="text-cyan-400" size={34} />

                <div>
                  <h2 className="text-3xl font-bold">
                    AI Health Assistant
                  </h2>

                  <p className="text-green-400 text-sm mt-1">
                    ● Online & Monitoring
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-400">
                <Clock3 size={20} />
                24/7 Monitoring
              </div>
            </div>

            {/* QUICK PROMPTS */}
            <div className="p-5 border-b border-slate-800 flex flex-wrap gap-3 bg-slate-950/40">
              {quickPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => setInput(prompt)}
                  className="bg-slate-800 hover:bg-slate-700 transition px-4 py-2 rounded-xl text-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* CHAT MESSAGES */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-3xl p-5 shadow-xl whitespace-pre-line leading-8 ${
                      msg.role === "user"
                        ? "bg-blue-600"
                        : "bg-slate-800 border border-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      {msg.role === "assistant" ? (
                        <Bot size={20} className="text-cyan-400" />
                      ) : (
                        <User size={20} />
                      )}

                      <p className="font-semibold capitalize">
                        {msg.role}
                      </p>
                    </div>

                    <p className="text-gray-200">
                      {msg.text}
                    </p>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 border border-slate-700 rounded-3xl p-5 flex items-center gap-3">
                    <Sparkles className="text-yellow-400 animate-pulse" />

                    <p className="text-gray-300">
                      AI analyzing health insights...
                    </p>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* INPUT */}
            <div className="border-t border-slate-800 p-5 bg-slate-950/60">
              <div className="flex gap-4 items-center">
                <button className="bg-slate-800 hover:bg-slate-700 transition p-4 rounded-2xl">
                  <Mic size={22} />
                </button>

                <input
                  type="text"
                  placeholder="Ask MediCode AI about BMI, sugar, diet, BP, exercise..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSend();
                    }
                  }}
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl px-6 py-4 outline-none focus:border-blue-500"
                />

                <button
                  onClick={handleSend}
                  className="bg-blue-600 hover:bg-blue-700 transition p-4 rounded-2xl shadow-lg"
                >
                  <Send size={22} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM FEATURES */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <Activity className="text-green-400 mb-5" size={38} />

            <h3 className="text-4xl font-bold mb-3">
              98%
            </h3>

            <p className="text-gray-400 leading-8">
              AI monitoring accuracy for preventive healthcare analysis.
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <TrendingUp className="text-yellow-400 mb-5" size={38} />

            <h3 className="text-4xl font-bold mb-3">
              24/7
            </h3>

            <p className="text-gray-400 leading-8">
              Continuous health tracking and chronic disease monitoring.
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <BellRing className="text-red-400 mb-5" size={38} />

            <h3 className="text-4xl font-bold mb-3">
              Instant
            </h3>

            <p className="text-gray-400 leading-8">
              Emergency alerts for dangerous BP and sugar spikes.
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <Stethoscope className="text-cyan-400 mb-5" size={38} />

            <h3 className="text-4xl font-bold mb-3">
              AI Care
            </h3>

            <p className="text-gray-400 leading-8">
              Smart healthcare guidance for lifestyle improvements.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
