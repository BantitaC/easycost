import Link from "next/link";

export default function ChooseType() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between">

      {/* ===== NAVBAR ===== */}
      <nav className="flex items-center justify-between px-10 py-5">
        <div className="text-xl font-bold text-blue-600">easycost</div>

        <div className="hidden md:flex gap-8 text-gray-600">
          <Link href="#">About</Link>
          <Link href="#">How It Works</Link>
          <Link href="#">Contact</Link>
        </div>

        <Link
          href="/choose-type"
          className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-700 transition"
        >
          Start Calculating
        </Link>
      </nav>

      {/* ===== CONTENT ===== */}
      <section className="text-center px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          What type of product do you sell?
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          This helps us customize your cost calculator to match your
          specific business needs.
        </p>

        {/* ===== CARDS ===== */}
        <div className="mt-16 grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

          {/* Food & Beverage */}
          <div className="bg-white p-10 rounded-2xl shadow hover:shadow-xl transition cursor-pointer">
            <div className="w-20 h-20 bg-blue-100 text-blue-600 flex items-center justify-center rounded-full mx-auto text-3xl">
              🍽
            </div>

            <h3 className="mt-6 text-xl font-semibold">
              Food & Beverage
            </h3>

            <p className="mt-3 text-gray-600">
              For recipes, batch cooking, ingredients, and packaging costs.
              Perfect for bakeries and caterers.
            </p>
          </div>

          {/* Individual Items */}
          <div className="bg-white p-10 rounded-2xl shadow hover:shadow-xl transition cursor-pointer">
            <div className="w-20 h-20 bg-blue-100 text-blue-600 flex items-center justify-center rounded-full mx-auto text-3xl">
              👕
            </div>

            <h3 className="mt-6 text-xl font-semibold">
              Individual Items
            </h3>

            <p className="mt-3 text-gray-600">
              For clothes, handmade crafts, resale items, and per-unit costs.
              Ideal for boutiques and crafters.
            </p>
          </div>

        </div>

        {/* Back Button */}
        <div className="mt-14">
          <Link
            href="/"
            className="bg-gray-200 px-6 py-3 rounded-full hover:bg-gray-300 transition inline-flex items-center gap-2"
          >
            ← Back to home
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-100 py-8 text-center text-gray-500 text-sm">
        <div className="font-bold text-blue-600 mb-4">easycost</div>

        <div className="flex justify-center gap-6 mb-4">
          <Link href="#">About</Link>
          <Link href="#">How It Works</Link>
          <Link href="#">Contact</Link>
          <Link href="#">Privacy</Link>
          <Link href="#">Terms</Link>
        </div>

        <p>© 2026 EasyCost – Web Design Project</p>
      </footer>
    </div>
  );
}