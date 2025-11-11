import React from "react";

const MenuItem = ({ name, price, isSpecial }) => {
  return (
    <li className="menu-item">
      <span className="item-name">
        {name} {isSpecial && "🌶️"}
      </span>
      <span className="item-price">₹{price}</span>
    </li>
  );
};

export default MenuItem;
