import React from "react";
import MenuSection from "./components/MenuSection";
import "./App.css";

const App = () => {
  const menuData = {
    Appetizers: [
      { name: "Garlic Bread", price: 120, isSpecial: false },
      { name: "Spicy Chicken Wings", price: 180, isSpecial: true },
      { name: "Cheese Balls", price: 150, isSpecial: false },
    ],
    "Main Courses": [
      { name: "Margherita Pizza", price: 250, isSpecial: false },
      { name: "Peri Peri Chicken Burger", price: 300, isSpecial: true },
      { name: "Veg Lasagna", price: 270, isSpecial: false },
    ],
    Desserts: [
      { name: "Chocolate Lava Cake", price: 150, isSpecial: true },
      { name: "Vanilla Ice Cream", price: 100, isSpecial: false },
      { name: "Brownie with Ice Cream", price: 180, isSpecial: false },
    ],
  };

  return (
    <div className="menu-board">
      <h1 className="menu-title">🍽️ Restaurant Menu</h1>
      <div className="menu-grid">
        {Object.keys(menuData).map((category) => (
          <MenuSection
            key={category}
            categoryTitle={category}
            items={menuData[category]}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
