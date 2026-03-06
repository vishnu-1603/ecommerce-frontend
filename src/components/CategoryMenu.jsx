import React from "react";
import { Link } from "react-router-dom";
import "./CategoryMenu.css";

const categories = [
  {
    name: "Men",
    subcategories: ["T-Shirts", "Shirts", "Pants", "Shorts"],
  },
 
  {
    name: "Kids",
    subcategories: ["T-Shirts", "Shirts", "Pants", "Shorts"],
  },
];

const CategoryMenu = () => {
  return (
    <div className="category-menu">
      <div className="category-menu-container">
        {categories.map((cat) => (
          <div key={cat.name} className="category-item">
            <Link to={`/${cat.name.toLowerCase()}`} className="category-link">
              {cat.name} Clothing
            </Link>
            <ul className="subcategory-menu">
              {cat.subcategories.map((sub) => (
                <li key={sub}>
                  <Link
                    to={`/${cat.name.toLowerCase()}/${sub.toLowerCase()}`}
                    className="subcategory-link"
                  >
                    {sub}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryMenu;