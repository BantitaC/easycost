"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaInstagram, FaFacebook, FaTiktok, FaTrash } from "react-icons/fa";

export default function ItemCalculator() {
  const router = useRouter();

  const [items, setItems] = useState([
    {
      productName: "",
      cost: 0,
      sellingPrice: 0,
    },
  ]);

  useEffect(() => {
    const saved = sessionStorage.getItem("itemMenus");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  const addItem = () => {
    setItems([
      ...items,
      {
        productName: "",
        cost: 0,
        sellingPrice: 0,
      },
    ]);
  };

  const removeItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const goToSummary = () => {
    sessionStorage.setItem("calculatorType", "item");
    sessionStorage.setItem("itemMenus", JSON.stringify(items));
    router.push("/summary");
  };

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
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">
              <span className="text-blue-600">Individual Items</span> Cost
              Calculator
            </h1>

            <p className="text-gray-600 mt-2">
              Calculate your item costs and profit margin instantly.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={goToSummary}
              className="border border-gray-200 px-5 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              View Summary
            </button>

            <button
              onClick={addItem}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              + Add New Item
            </button>
          </div>
        </div>

        {/* ITEMS */}
        {items.map((item, index) => {
          const profit =
            Number(item.sellingPrice || 0) - Number(item.cost || 0);

          const profitMargin =
            item.sellingPrice > 0 ? (profit / item.sellingPrice) * 100 : 0;

          return (
            <div
              key={index}
              className="bg-white p-6 md:p-8 rounded-xl shadow border border-gray-100 mt-10"
            >
              {/* HEADER */}
              <div className="flex justify-between items-center mb-6">
                <label className="font-semibold">Product Name</label>

                {items.length > 1 && (
                  <button
                    onClick={() => removeItem(index)}
                    className="text-red-500 hover:text-red-600"
                  >
                    <FaTrash />
                  </button>
                )}
              </div>

              {/* PRODUCT NAME */}
              <input
                type="text"
                placeholder="e.g. Vintage Jacket"
                value={item.productName}
                onChange={(e) =>
                  updateItem(index, "productName", e.target.value)
                }
                className="w-full mb-6 border border-gray-100 rounded-lg p-3"
              />

              {/* COST + PRICE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="font-semibold">Cost per Item</label>

                  <input
                    type="number"
                    value={item.cost}
                    onChange={(e) =>
                      updateItem(index, "cost", Number(e.target.value))
                    }
                    className="w-full mt-2 border border-gray-100 rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="font-semibold">
                    Selling Price per Item
                  </label>

                  <input
                    type="number"
                    value={item.sellingPrice}
                    onChange={(e) =>
                      updateItem(index, "sellingPrice", Number(e.target.value))
                    }
                    className="w-full mt-2 border border-gray-100 rounded-lg p-3"
                  />
                </div>
              </div>

              {/* RESULT */}
              <div className="space-y-4">
                <div className="flex justify-between bg-green-100 p-4 rounded-lg">
                  <span className="font-semibold">Net Profit</span>
                  <span className="font-bold">฿ {profit.toFixed(2)}</span>
                </div>

                <div className="flex justify-between bg-gray-100 p-4 rounded-lg">
                  <span className="font-semibold">Profit Margin</span>
                  <span className="font-bold">{profitMargin.toFixed(1)}%</span>
                </div>
              </div>
            </div>
          );
        })}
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
