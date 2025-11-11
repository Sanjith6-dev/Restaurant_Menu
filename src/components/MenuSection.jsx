import React from "react";
import MenuItem from "./MenuItem";

const MenuSection = ({ categoryTitle, items }) => {
  return (
    <div className="menu-section">
      <h2 className="menu-category">{categoryTitle}</h2>
      <ul className="menu-list">
        {items.map((item, index) => (
          <MenuItem
            key={index}
            name={item.name}
            price={item.price}
            isSpecial={item.isSpecial}
          />
        ))}
      </ul>
    </div>
  );
};

export default MenuSection;
