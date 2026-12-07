import React, { useState } from "react";

function PlantCard({ plant }) {
  // each card tracks its own stock status (starts as in stock)
  const [inStock, setInStock] = useState(true);

  // flip between "In Stock" and "Out of Stock" on click
  function handleToggleStock() {
    setInStock(!inStock);
  }

  return (
    <li className="card" data-testid="plant-item">
      <img src={plant.image} alt={plant.name} />
      <h4>{plant.name}</h4>
      <p>Price: {plant.price}</p>
      {inStock ? (
        <button className="primary" onClick={handleToggleStock}>
          In Stock
        </button>
      ) : (
        <button onClick={handleToggleStock}>Out of Stock</button>
      )}
    </li>
  );
}

export default PlantCard;