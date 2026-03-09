"use client";

import { useEffect, useState } from "react";
import { FaInstagram, FaFacebook, FaTiktok, FaTrash } from "react-icons/fa";
import Link from "next/link";

export default function SummaryPage() {
  const [items, setItems] = useState([]);
  const [type, setType] = useState("food");

  useEffect(() => {
    const calculatorType = sessionStorage.getItem("calculatorType");
    setType(calculatorType);

    if (calculatorType === "food") {
      const foodMenus = JSON.parse(sessionStorage.getItem("foodMenus") || "[]");

      const result = foodMenus.map((menu) => {
        const totalCost = menu.ingredients.reduce((sum, ing) => {
          return sum + Number(ing.cost || 0);
        }, 0);

        const costPerUnit = menu.units > 0 ? totalCost / menu.units : 0;

        const profit = Number(menu.sellingPrice || 0) - costPerUnit;

        return {
          name: menu.menuName || "Unnamed Menu",
          price: Number(menu.sellingPrice || 0),
          profit: profit,
        };
      });

      setItems(result);
    }

    if (calculatorType === "item") {
      const itemMenus = JSON.parse(sessionStorage.getItem("itemMenus") || "[]");

      const result = itemMenus.map((it) => {
        const profit = Number(it.sellingPrice || 0) - Number(it.cost || 0);

        return {
          name: it.productName || "Unnamed Item",
          price: Number(it.sellingPrice || 0),
          profit: profit,
        };
      });

      setItems(result);
    }
  }, []);

  const validItems = items.filter((item) => item.price > 0);

  const totalItems = validItems.length;

  const totalProfit = validItems.reduce((sum, item) => {
    return sum + item.profit;
  }, 0);

  const averageMargin =
    validItems.length > 0
      ? (
          validItems.reduce((sum, item) => {
            if (item.price === 0) return sum;
            return sum + (item.profit / item.price) * 100;
          }, 0) / validItems.length
        ).toFixed(1)
      : 0;

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-4 md:px-10 py-5 sticky top-0 bg-gray-50 z-50">
        <Link href="/" className="text-xl font-bold text-blue-600">
          easycost
        </Link>

        <Link
          href="/choose-type"
          className="hidden md:block bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
        >
          Start Calculating →
        </Link>
      </nav>

      {/* CONTENT */}
      <div className="px-4 md:px-10 py-10 max-w-6xl mx-auto w-full">
        <h1 className="text-3xl md:text-4xl font-bold">Summary</h1>

        <p className="text-gray-600 mt-2">Overview of your cost calculation</p>

        {/* TOP CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white border border-gray-100 shadow p-6 rounded-xl">
            <p className="text-gray-500 text-sm">Total Items</p>
            <h2 className="text-3xl font-bold mt-2">{totalItems}</h2>
          </div>

          <div className="bg-white border border-gray-100 shadow p-6 rounded-xl">
            <p className="text-gray-500 text-sm">Total Profit</p>

            <h2
              className={`text-3xl font-bold mt-2 ${
                totalProfit >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              ฿ {totalProfit.toFixed(2)}
            </h2>
          </div>

          <div className="bg-white border border-gray-100 shadow p-6 rounded-xl">
            <p className="text-gray-500 text-sm">Average Margin</p>

            <h2 className="text-3xl font-bold mt-2 text-green-600">
              {averageMargin}%
            </h2>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow border border-gray-100 mt-10 overflow-x-auto">
          <div className="min-w-[500px]">
            <div className="grid grid-cols-4 bg-gray-50 p-4 text-gray-600 text-sm font-semibold border-b border-gray-100">
              <div>Name</div>
              <div>Price</div>
              <div>Profit / Loss</div>
              <div>Margin</div>
            </div>

            {validItems.map((item, index) => {
              const margin =
                item.price !== 0
                  ? ((item.profit / item.price) * 100).toFixed(1)
                  : 0;

              return (
                <div
                  key={index}
                  className="grid grid-cols-4 p-4 border-b border-gray-100"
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
        </div>

        {/* BUTTONS */}
        <div className="flex flex-col md:flex-row gap-4 mt-10 justify-center">
          <Link
            href={type === "item" ? "/item-calculator" : "/food-calculator"}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition text-center"
          >
            Edit Selling Price
          </Link>

          <Link
            href="/"
            className="border border-gray-200 px-8 py-3 rounded-lg hover:bg-gray-100 transition text-center"
          >
            Back to Home
          </Link>
        </div>
      </div>

      {/* FOOTER */}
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
