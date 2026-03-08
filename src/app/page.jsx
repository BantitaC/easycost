import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-800">

      {/* ===== NAVBAR ===== */}
      <nav className="flex items-center justify-between px-10 py-5">
        <div className="text-xl font-bold text-blue-600">easycost</div>

        <div className="hidden md:flex gap-8 text-gray-600">
          <a href="#">About</a>
          <a href="#">How It Works</a>
          <a href="#">Contact</a>
        </div>

        <Link
          href="/choose-type"
          className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
        >
          Start Calculating →
        </Link>
      </nav>


      {/* ===== HERO SECTION ===== */}
      <section className="text-center px-6 py-20 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Simple Cost & Profit Calculator for{" "}
          <span className="text-blue-600">Beginner Sellers</span>
        </h1>

        <p className="mt-6 text-gray-600 text-lg">
          EasyCost helps beginner sellers calculate product costs and profits
          for food and individual items without accounting knowledge.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
            Start Calculating →
          </button>

          <button className="border border-gray-300 px-6 py-3 rounded-full hover:bg-gray-100 transition">
            How It Works
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-8 text-sm text-gray-500">
          <span>✔ No registration required</span>
          <span>✔ Clear profit and loss calculation</span>
          <span>✔ Designed for beginner sellers</span>
        </div>
      </section>


      {/* ===== BUILT FOR SECTION ===== */}
      <section className="grid md:grid-cols-2 gap-10 px-10 py-20 max-w-6xl mx-auto items-center">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 italic">
            “Before using EasyCost, I wasn’t sure if my menu prices were
            profitable. Now I can clearly see my cost and profit for each menu.”
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-bold">
            Built for Beginner Sellers,{" "}
            <span className="text-blue-600">Not Accountants</span>
          </h2>

          <p className="mt-4 text-gray-600">
            Many beginner sellers set prices without knowing their real costs.
            EasyCost simplifies cost calculation and helps you understand
            whether your product makes a profit or a loss instantly.
          </p>

          <ul className="mt-6 space-y-3 text-gray-700">
            <li>✔ No accounting terms</li>
            <li>✔ Simple step-by-step process</li>
            <li>✔ Easy to understand results</li>
          </ul>
        </div>
      </section>


      {/* ===== WORKFLOW ===== */}
      <section className="px-10 py-20 bg-gray-100 text-center">
        <p className="text-blue-600 font-semibold">SIMPLE WORK FLOW</p>
        <h2 className="text-3xl font-bold mt-2">
          Calculate Your Profit in 3 Simple Steps
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
          {[
            {
              title: "Choose Product Type",
              desc: "Select whether you sell food or individual products."
            },
            {
              title: "Input Costs",
              desc: "Enter ingredient costs or cost per item, then set your selling price."
            },
            {
              title: "See Your Profit",
              desc: "Instantly view your profit or loss in numbers and percentages."
            }
          ].map((step, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow text-left"
            >
              <div className="bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-lg mb-4">
                {index + 1}
              </div>

              <h3 className="font-semibold text-lg">{step.title}</h3>
              <p className="text-gray-600 mt-2">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* ===== CONTACT ===== */}
      <section className="grid md:grid-cols-2 gap-10 px-10 py-20 max-w-6xl mx-auto items-center">
        <div>
          <h2 className="text-3xl font-bold">
            We’d Love to Hear <span className="text-blue-600">From You</span>
          </h2>

          <p className="mt-4 text-gray-600">
            Whether you have a question about using EasyCost, a suggestion to
            improve the website, or feedback on your experience, feel free to
            reach out.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h3 className="text-xl font-bold mb-6">GET IN TOUCH</h3>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              className="w-full border rounded-lg p-3"
            />
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border rounded-lg p-3"
            />
            <textarea
              placeholder="How can we help?"
              rows="4"
              className="w-full border rounded-lg p-3"
            ></textarea>

            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Send Message →
            </button>
          </div>
        </div>
      </section>


      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-100 py-10 text-center text-gray-500 text-sm">
        <div className="font-bold text-blue-600 mb-4">easycost</div>

        <div className="flex justify-center gap-6 mb-4">
          <a href="#">About</a>
          <a href="#">How It Works</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>

        <p>© 2026 EasyCost – Web Design Project</p>
      </footer>
    </div>
  );
}