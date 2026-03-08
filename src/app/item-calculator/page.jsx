"use client";

import { useState } from "react";
import Link from "next/link";

export default function ItemCalculator() {
  const [productName, setProductName] = useState("");
  const [cost, setCost] = useState(0);
  const [sellingPrice, setSellingPrice] = useState(0);

  const netProfit = sellingPrice - cost;
  const profitMargin =
    sellingPrice > 0
      ? ((netProfit / sellingPrice) * 100).toFixed(1)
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
      <div className="px-10 py-10 max-w-4xl mx-auto w-full">
        <h1 className="text-4xl font-bold">
          <span className="text-blue-600">Individual Items</span> Cost Calculator
        </h1>
        <p className="text-gray-600 mt-2">
          Calculate your item costs and profit margin instantly.
        </p>

        <div className="bg-white p-8 rounded-xl shadow mt-10">

          {/* Product Name */}
          <div className="mb-6">
            <label className="font-semibold">Product Name</label>
            <input
              type="text"
              placeholder="e.g. Vintage Jacket"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          {/* Cost + Selling Price */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="font-semibold">Cost per Item</label>
              <input
                type="number"
                value={cost}
                onChange={(e) => setCost(Number(e.target.value))}
                className="w-full mt-2 border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="font-semibold">Selling Price per Item</label>
              <input
                type="number"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Number(e.target.value))}
                className="w-full mt-2 border rounded-lg p-3"
              />
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">

            <div className="flex justify-between bg-green-100 p-4 rounded-lg">
              <span className="font-semibold">Net Profit</span>
              <span className="font-bold">
                ฿ {netProfit.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between bg-gray-100 p-4 rounded-lg">
              <span className="font-semibold">Profit Margin</span>
              <span className="font-bold">
                {profitMargin}%
              </span>
            </div>

          </div>

          {/* Buttons */}
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <button className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Add New Menu
            </button>

            <button className="border py-3 rounded-lg hover:bg-gray-100 transition">
              View Summary
            </button>
          </div>

        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-100 py-6 text-center text-gray-500 text-sm">
        © 2026 EasyCost – Web Design Project
      </footer>
    </div>
  );
}