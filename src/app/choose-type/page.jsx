import Link from "next/link";
import { FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";

export default function ChooseType() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between">
      {/* ===== NAVBAR ===== */}
      <nav className="flex items-center justify-between px-4 md:px-10 py-5 sticky top-0 bg-gray-50 z-50">
        <Link href="/" className="text-xl font-bold text-blue-600">
          easycost
        </Link>

        {/* menu ซ่อนในมือถือ */}
        <div className="hidden md:flex gap-8 text-gray-600">
          <Link href="#about">About</Link>
          <Link href="#howitwork">How It Works</Link>
          <Link href="#contact">Contact</Link>
        </div>

        {/* ซ่อนปุ่มบนมือถือ */}
        <Link
          href="/choose-type"
          className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-700 transition"
        >
          Start Calculating
        </Link>
      </nav>

      {/* ===== CONTENT ===== */}
      <section className="text-center px-6 py-16">
        <h1 className="text-3xl md:text-5xl font-extrabold">
          What type of product do you sell?
        </h1>

        <p className="mt-4 text-gray-600 text-base md:text-lg">
          This helps us customize your cost calculator to match your specific
          business needs.
        </p>

        {/* ===== CARDS ===== */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Food */}
          <Link href="/food-calculator">
            <div className="bg-white p-10 rounded-2xl shadow hover:shadow-xl transition cursor-pointer">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 flex items-center justify-center rounded-full mx-auto text-3xl">
                🍽
              </div>

              <h3 className="mt-6 text-xl font-semibold">Food & Beverage</h3>

              <p className="mt-3 text-gray-600">
                For recipes, batch cooking, ingredients, and packaging costs.
                Perfect for bakeries and caterers.
              </p>
            </div>
          </Link>

          {/* Items */}
          <Link href="/item-calculator">
            <div className="bg-white p-10 rounded-2xl shadow hover:shadow-xl transition cursor-pointer">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 flex items-center justify-center rounded-full mx-auto text-3xl">
                👕
              </div>

              <h3 className="mt-6 text-xl font-semibold">Individual Items</h3>

              <p className="mt-3 text-gray-600">
                For clothes, handmade crafts, resale items, and per-unit costs.
                Ideal for boutiques and crafters.
              </p>
            </div>
          </Link>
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
      <footer className="bg-white shadow-md text-gray-500 text-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* logo */}
          <div className="text-blue-600 font-bold text-lg">easycost</div>

          {/* menu */}
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="hover:text-blue-600">
              About
            </a>
            <a href="#" className="hover:text-blue-600">
              How It Works
            </a>
            <a href="#" className="hover:text-blue-600">
              Contact
            </a>
            <a href="#" className="hover:text-blue-600">
              Privacy
            </a>
            <a href="#" className="hover:text-blue-600">
              Terms
            </a>
          </div>

          {/* social */}
          <div className="flex gap-4 text-lg">
            <FaInstagram className="cursor-pointer hover:text-pink-500" />
            <FaFacebook className="cursor-pointer hover:text-blue-600" />
            <FaTiktok className="cursor-pointer hover:text-black" />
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
