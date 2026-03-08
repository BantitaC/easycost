"use client";

import Link from "next/link";

export default function SummaryPage() {
  // 🔹 mock data (ภายหลังสามารถดึงจาก localStorage ได้)
  const items = [
    { name: "Flour (500g)", price: 40, profit: 20 },
    { name: "Flour (500g)", price: 40, profit: -10 },
    { name: "Flour (500g)", price: 40, profit: 20 },
    { name: "Flour (500g)", price: 40, profit: 20 },
    { name: "Flour (500g)", price: 40, profit: 20 },
  ];

  const totalItems = items.length;

  const totalProfit = items.reduce((sum, item) => sum + item.profit, 0);

  const averageMargin =
    items.length > 0
      ? (
          items.reduce(
            (sum, item) => sum + (item.price !== 0 ? (item.profit / item.price) * 100 : 0),
            0
          ) / items.length
        ).toFixed(0)
      : 0;

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between">

      {/* ===== NAVBAR ===== */}
      <nav className="flex items-center justify-between px-10 py-5">
        <div className="text-xl font-bold text-blue-600">easycost</div>

        <Link
          href="/choose-type"
          className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-700 transition"
        >
          Start Calculating
        </Link>
      </nav>

      {/* ===== CONTENT ===== */}
      <div className="px-10 py-10 max-w-6xl mx-auto w-full">
        <h1 className="text-4xl font-bold">Summary</h1>
        <p className="text-blue-600 mt-1">Overview of your cost calculation</p>

        {/* ===== TOP CARDS ===== */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-gray-200 p-6 rounded-xl">
            <p className="text-gray-600">Total Items</p>
            <h2 className="text-3xl font-bold mt-2">{totalItems}</h2>
          </div>

          <div className="bg-green-200 p-6 rounded-xl">
            <p className="text-gray-600">Total Profit</p>
            <h2 className="text-3xl font-bold mt-2">
              ฿ {totalProfit.toFixed(2)}
            </h2>
          </div>

          <div className="bg-green-200 p-6 rounded-xl">
            <p className="text-gray-600 uppercase text-sm">
              Average Margin
            </p>
            <h2 className="text-3xl font-bold mt-2">
              {averageMargin}%
            </h2>
          </div>

        </div>

        {/* ===== TABLE ===== */}
        <div className="bg-white rounded-xl shadow mt-10 overflow-hidden">
          <div className="grid grid-cols-4 bg-gray-100 p-4 font-semibold">
            <div>Name</div>
            <div>Price</div>
            <div>Profit / Loss</div>
            <div>Margin</div>
          </div>

          {items.map((item, index) => {
            const margin =
              item.price !== 0
                ? ((item.profit / item.price) * 100).toFixed(0)
                : 0;

            return (
              <div
                key={index}
                className="grid grid-cols-4 p-4 border-t"
              >
                <div>{item.name}</div>
                <div>฿ {item.price.toFixed(2)}</div>

                <div
                  className={
                    item.profit >= 0
                      ? "text-green-600 font-semibold"
                      : "text-red-600 font-semibold"
                  }
                >
                  ฿ {item.profit.toFixed(2)}
                </div>

                <div
                  className={
                    margin >= 0
                      ? "text-green-600 font-semibold"
                      : "text-red-600 font-semibold"
                  }
                >
                  {margin}%
                </div>
              </div>
            );
          })}
        </div>

        {/* ===== BUTTONS ===== */}
        <div className="flex gap-6 mt-10 justify-center">
          <Link
            href="/food-calculator"
            className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Edit Selling Price
          </Link>

          <Link
            href="/"
            className="border px-8 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Back to home
          </Link>
        </div>

      </div>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-100 py-6 text-center text-gray-500 text-sm">
        © 2026 EasyCost – Web Design Project
      </footer>
    </div>
  );
}