"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaInstagram, FaFacebook, FaTiktok, FaTrash } from "react-icons/fa";

export default function FoodCalculator() {
  const router = useRouter();

  const [menus, setMenus] = useState([
    {
      menuName: "",
      units: 0,
      sellingPrice: 0,
      ingredients: [],
    },
  ]);

  useEffect(() => {
    const saved = sessionStorage.getItem("foodMenus");
    if (saved) setMenus(JSON.parse(saved));
  }, []);

  const addMenu = () => {
    setMenus([
      ...menus,
      { menuName: "", units: 0, sellingPrice: 0, ingredients: [] },
    ]);
  };

  const removeMenu = (menuIndex) => {
    const updated = menus.filter((_, i) => i !== menuIndex);
    setMenus(updated);
  };

  const addIngredient = (menuIndex) => {
    const updated = [...menus];
    updated[menuIndex].ingredients.push({ name: "", cost: 0 });
    setMenus(updated);
  };

  const removeIngredient = (menuIndex, index) => {
    const updated = [...menus];
    updated[menuIndex].ingredients.splice(index, 1);
    setMenus(updated);
  };

  const updateIngredient = (menuIndex, index, field, value) => {
    const updated = [...menus];
    updated[menuIndex].ingredients[index][field] = value;
    setMenus(updated);
  };

  const updateMenu = (menuIndex, field, value) => {
    const updated = [...menus];
    updated[menuIndex][field] = value;
    setMenus(updated);
  };

  const goToSummary = () => {
    sessionStorage.setItem("calculatorType", "food");
    sessionStorage.setItem("foodMenus", JSON.stringify(menus));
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
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">
              <span className="text-blue-600">Food and Beverage</span> Cost
              Calculator
            </h1>

            <p className="text-gray-600 mt-2">
              Calculate your menu costs and profit margin instantly.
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
              onClick={addMenu}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              + Add New Menu
            </button>
          </div>
        </div>

        {menus.map((menu, menuIndex) => {
          const totalCost = menu.ingredients.reduce(
            (sum, item) => sum + Number(item.cost || 0),
            0,
          );

          const costPerUnit = menu.units > 0 ? totalCost / menu.units : 0;

          const profitPerUnit = Number(menu.sellingPrice || 0) - costPerUnit;

          const profitMargin =
            menu.sellingPrice > 0
              ? ((profitPerUnit / menu.sellingPrice) * 100).toFixed(1)
              : 0;

          return (
            <div
              key={menuIndex}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10"
            >
              {/* LEFT */}
              <div className="md:col-span-2 space-y-6">
                {/* MENU INFO */}
                <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-sm font-semibold">Menu Name</label>

                    {menus.length > 1 && (
                      <button
                        onClick={() => removeMenu(menuIndex)}
                        className="text-red-500 text-sm"
                      >
                        Delete Menu
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    value={menu.menuName}
                    placeholder="e.g. Homemade Brownies"
                    onChange={(e) =>
                      updateMenu(menuIndex, "menuName", e.target.value)
                    }
                    className="w-full border border-gray-100 rounded-lg p-3"
                  />

                  <div className="mt-4">
                    <label className="text-sm font-semibold">
                      Units per Recipe
                    </label>

                    <input
                      type="number"
                      value={menu.units}
                      onChange={(e) =>
                        updateMenu(menuIndex, "units", Number(e.target.value))
                      }
                      className="w-full mt-2 border border-gray-100 rounded-lg p-3"
                    />
                  </div>
                </div>

                {/* INGREDIENTS */}
                <div className="bg-white rounded-xl shadow border border-gray-100">
                  <div className="flex justify-between p-6 pb-4">
                    <h2 className="font-semibold">Ingredients List</h2>
                    <span className="text-sm text-gray-400">
                      {menu.ingredients.length} items added
                    </span>
                  </div>

                  {menu.ingredients.map((item, index) => (
                    <div
                      key={index}
                      className="flex flex-col md:flex-row gap-3 md:items-center px-6 py-3 border-b border-gray-100"
                    >
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) =>
                          updateIngredient(
                            menuIndex,
                            index,
                            "name",
                            e.target.value,
                          )
                        }
                        className="flex-1 border border-gray-100 rounded px-3 py-2"
                        placeholder="Ingredient name"
                      />

                      <div className="flex items-center gap-2">
                        <span>฿</span>

                        <input
                          type="number"
                          value={item.cost}
                          onChange={(e) =>
                            updateIngredient(
                              menuIndex,
                              index,
                              "cost",
                              Number(e.target.value),
                            )
                          }
                          className="border border-gray-100 rounded px-2 py-1 w-24"
                        />
                      </div>

                      <button
                        onClick={() => removeIngredient(menuIndex, index)}
                        className="text-blue-500"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  ))}

                  <div className="p-6">
                    <button
                      onClick={() => addIngredient(menuIndex)}
                      className="w-full border border-blue-400 text-blue-600 py-2 rounded-full hover:bg-blue-50 transition"
                    >
                      + Add Ingredient
                    </button>
                  </div>
                </div>
              </div>

              {/* SUMMARY */}
              <div className="bg-white p-6 rounded-xl shadow border border-gray-100 h-fit">
                <label className="text-sm font-semibold">
                  Selling Price per Unit
                </label>

                <div className="flex items-center mt-2 border border-gray-100 rounded-lg px-3">
                  <span>฿</span>

                  <input
                    type="number"
                    value={menu.sellingPrice}
                    onChange={(e) =>
                      updateMenu(
                        menuIndex,
                        "sellingPrice",
                        Number(e.target.value),
                      )
                    }
                    className="w-full p-2 outline-none"
                  />
                </div>

                <div className="border-t border-gray-100 my-6"></div>

                <h3 className="text-sm text-gray-400 font-semibold mb-3">
                  Calculation Summary
                </h3>

                <div className="flex justify-between bg-gray-100 p-3 rounded mb-3">
                  <span>Total Cost</span>
                  <span>฿ {totalCost.toFixed(2)}</span>
                </div>

                <div className="flex justify-between bg-green-100 p-3 rounded mb-3">
                  <span>Net Profit</span>
                  <span>฿ {profitPerUnit.toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Profit Margin</span>

                  <span className="bg-green-200 text-green-700 px-3 py-1 rounded-full text-sm">
                    {profitMargin}%
                  </span>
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
