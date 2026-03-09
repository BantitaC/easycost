import Link from "next/link";
import { FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* ===== NAVBAR ===== */}
      <nav className="flex items-center justify-between px-4 md:px-10 py-5 sticky top-0 bg-gray-50 z-50">
        <a href="" className="text-xl font-bold text-blue-600">
          easycost
        </a>

        {/* ซ่อน menu บนมือถือ */}
        <div className="hidden md:flex gap-8 text-gray-600">
          <a href="#about">About</a>
          <a href="#howitwork">How It Works</a>
          <a href="#contact">Contact</a>
        </div>

        {/* ซ่อนปุ่มบนมือถือ */}
        <Link
          href="/choose-type"
          className="hidden md:block bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition cursor-pointer"
        >
          Start Calculating →
        </Link>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="text-center px-6 py-20 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Simple Cost & Profit Calculator for{" "}
          <span className="text-blue-600">Beginner Sellers</span>
        </h1>

        <p className="mt-6 text-gray-600 text-base md:text-lg">
          EasyCost helps beginner sellers calculate product costs and profits
          for food and individual items without accounting knowledge.
        </p>

        <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
          <Link
            href="/choose-type"
            className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition cursor-pointer"
          >
            Start Calculating →
          </Link>

          <a
            href="#howitwork"
            className="border border-gray-300 px-6 py-3 rounded-full hover:bg-gray-100 transition cursor-pointer"
          >
            How It Works
          </a>
        </div>

        {/* feature responsive */}
        <div className="mt-8 grid md:grid-cols-3 gap-4 text-sm text-gray-500">
          <span>✔ No registration required</span>
          <span>✔ Clear profit and loss calculation</span>
          <span>✔ Designed for beginner sellers</span>
        </div>
      </section>

      {/* ===== BUILT FOR SECTION ===== */}
      <section
        className="grid md:grid-cols-2 gap-12 px-4 md:px-10 py-24 max-w-6xl mx-auto items-center"
        id="about"
      >
        <div className="bg-white p-8 rounded-2xl shadow-md max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold">
              NP
            </div>

            <div>
              <p className="font-semibold text-sm">Nicha P.</p>
              <p className="text-xs text-gray-500">
                Student & Homemade Food Shop Owner
              </p>
            </div>
          </div>

          <p className="text-gray-500 italic text-sm leading-relaxed">
            “Before using EasyCost, I wasn’t sure if my menu prices were
            profitable. Now I can clearly see my cost and profit for each menu.”
          </p>

          <div className="flex gap-2 mt-4 flex-wrap">
            <span className="text-xs px-3 py-1 bg-green-100 text-green-600 rounded-full">
              Clear Pricing
            </span>

            <span className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
              Beginner Friendly
            </span>
          </div>
        </div>

        <div>
          <h2 className="text-2xl md:text-4xl font-bold leading-snug">
            Built for Beginner Sellers,
            <br />
            <span className="text-blue-600">Not Accountants</span>
          </h2>

          <p className="mt-5 text-gray-600 max-w-lg">
            Many beginner sellers set prices without knowing their real costs.
            EasyCost simplifies cost calculation and helps you understand
            whether your product makes a profit or a loss instantly.
          </p>

          <ul className="mt-6 space-y-4 text-gray-700">
            <li className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full text-sm">
                ✓
              </div>
              No accounting terms
            </li>

            <li className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full text-sm">
                ✓
              </div>
              Simple step-by-step process
            </li>

            <li className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full text-sm">
                ✓
              </div>
              Easy to understand results
            </li>
          </ul>
        </div>
      </section>

      {/* ===== WORKFLOW ===== */}
      <section
        className="px-4 md:px-10 py-24 bg-gray-100 text-center"
        id="howitwork"
      >
        <p className="text-blue-600 font-semibold tracking-wide">
          SIMPLE WORK FLOW
        </p>

        <h2 className="text-2xl md:text-4xl font-bold mt-3">
          Calculate Your Profit in 3 Simple Steps
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16 max-w-6xl mx-auto">
          {[
            {
              icon: "📦",
              title: "Choose Product Type",
              desc: "Select whether you sell food or individual products.",
            },
            {
              icon: "🛒",
              title: "Input Costs",
              desc: "Enter ingredient costs or cost per item, then set your selling price.",
            },
            {
              icon: "🐷",
              title: "See Your Profit",
              desc: "Instantly view your profit or loss in numbers and percentages.",
            },
          ].map((step, index) => (
            <div key={index} className="relative">
              {/* number */}
              <div
                className="absolute -top-6 left-1/2 -translate-x-1/2
          bg-blue-600 text-white w-12 h-12
          flex items-center justify-center
          rounded-xl shadow-lg font-semibold"
              >
                {index + 1}
              </div>

              {/* card */}
              <div className="bg-white border border-gray-200 rounded-2xl p-10 pt-14 shadow-sm text-center">
                {/* icon */}
                <div
                  className="w-16 h-16 mx-auto flex items-center justify-center
            bg-blue-100 text-blue-600 rounded-full text-2xl mb-6"
                >
                  {step.icon}
                </div>

                <h3 className="font-semibold text-lg">{step.title}</h3>

                <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-white shadow-md text-gray-500 text-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-blue-600 font-bold text-lg">easycost</div>

          <div className="flex flex-wrap justify-center gap-6">
            <a href="#">About</a>
            <a href="#">How It Works</a>
            <a href="#">Contact</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>

          <div className="flex gap-4 text-lg">
            <FaInstagram />
            <FaFacebook />
            <FaTiktok />
          </div>
        </div>

        <div className="border-t border-gray-200"></div>

        <div className="text-center py-4">
          © 2026 EasyCost – Web Design Project
        </div>
      </footer>
    </div>
  );
}
