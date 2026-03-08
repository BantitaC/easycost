"use client";

import { useState } from "react";
import Link from "next/link";

export default function FoodCalculator() {
  const [menuName, setMenuName] = useState("");
  const [units, setUnits] = useState(1);
  const [sellingPrice, setSellingPrice] = useState(0);

  const [ingredients, setIngredients] = useState([
    { name: "Flour (500g)", cost: 40 },
    { name: "Chocolate Chips (200g)", cost: 120 },
  ]);

  const totalCost = ingredients.reduce((sum, item) => sum + Number(item.cost), 0);
  const costPerUnit = units > 0 ? totalCost / units : 0;
  const netProfit = sellingPrice - costPerUnit;
  const profitMargin =
    sellingPrice > 0 ? ((netProfit / sellingPrice) * 100).toFixed(1) : 0;

  const addIngredient = () => {
    setIngredients([...ingredients, { name: "New Ingredient", cost: 0 }]);
  };

  const removeIngredient = (index) => {
    const updated = ingredients.filter((_, i) => i !== index);
    setIngredients(updated);
  };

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
      <div className="px-10 py-10 max-w-7xl mx-auto w-full">
        <h1 className="text-4xl font-bold">
          <span className="text-blue-600">Food and Beverage</span> Cost Calculator
        </h1>
        <p className="text-gray-600 mt-2">
          Calculate your menu costs and profit margin instantly.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-10">

          {/* LEFT SIDE */}
          <div className="md:col-span-2 space-y-8">

            {/* Menu Info */}
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="mb-4">
                <label className="font-semibold">Menu Name</label>
                <input
                  type="text"
                  placeholder="e.g. Homemade Brownies"
                  value={menuName}
                  onChange={(e) => setMenuName(e.target.value)}
                  className="w-full mt-2 border rounded-lg p-3"
                />
              </div>

              <div>
                <label className="font-semibold">Units per Recipe</label>
                <input
                  type="number"
                  value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  className="w-full mt-2 border rounded-lg p-3"
                />
              </div>
            </div>

            {/* Ingredients */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="font-semibold text-lg mb-4">Ingredients List</h2>

              {ingredients.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b py-3"
                >
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => {
                      const updated = [...ingredients];
                      updated[index].name = e.target.value;
                      setIngredients(updated);
                    }}
                    className="border rounded px-2 py-1 w-1/2"
                  />

                  <input
                    type="number"
                    value={item.cost}
                    onChange={(e) => {
                      const updated = [...ingredients];
                      updated[index].cost = Number(e.target.value);
                      setIngredients(updated);
                    }}
                    className="border rounded px-2 py-1 w-24"
                  />

                  <button
                    onClick={() => removeIngredient(index)}
                    className="text-red-500"
                  >
                    🗑
                  </button>
                </div>
              ))}

              <button
                onClick={addIngredient}
                className="mt-6 w-full border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition"
              >
                + Add Ingredient
              </button>
            </div>
          </div>

          {/* RIGHT SIDE SUMMARY */}
          <div className="bg-white p-6 rounded-xl shadow h-fit">
            <div className="mb-4">
              <label className="font-semibold">Selling Price per Unit</label>
              <input
                type="number"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Number(e.target.value))}
                className="w-full mt-2 border rounded-lg p-3"
              />
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between bg-gray-100 p-3 rounded">
                <span>Total Cost</span>
                <span>฿ {totalCost.toFixed(2)}</span>
              </div>

              <div className="flex justify-between bg-green-100 p-3 rounded">
                <span>Net Profit</span>
                <span>฿ {netProfit.toFixed(2)}</span>
              </div>

              <div className="flex justify-between p-3">
                <span>Profit Margin</span>
                <span>{profitMargin}%</span>
              </div>
            </div>

            <button className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Add New Menu
            </button>

            <button className="mt-3 w-full border py-3 rounded-lg hover:bg-gray-100 transition">
              View Summary
            </button>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-gray-100 py-6 text-center text-gray-500 text-sm">
        © 2026 EasyCost – Web Design Project
      </footer>
    </div>
  );
}