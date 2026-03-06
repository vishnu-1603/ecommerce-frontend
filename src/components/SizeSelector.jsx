import React, { useState } from "react";
import "./SizeSelector.css";

const SizeSelector = ({ sizes = ["S", "M", "L", "XL", "XXL"], onSizeSelect }) => {
  const [selectedSize, setSelectedSize] = useState("");

  const handleSizeClick = (size) => {
    setSelectedSize(size);
    if (onSizeSelect) onSizeSelect(size);
  };

  return (
    <div className="size-selector">

      <h3>Select Size</h3>

      <div className="size-buttons">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => handleSizeClick(size)}
            className={`size-button ${selectedSize === size ? "selected" : ""}`}
          >
            {size}
          </button>
        ))}
      </div>

      {selectedSize && (
        <p className="selected-size">
          Selected Size: <span>{selectedSize}</span>
        </p>
      )}

    </div>
  );
};

export default SizeSelector;