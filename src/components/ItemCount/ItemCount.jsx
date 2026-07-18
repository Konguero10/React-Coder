import { useState } from "react";
import "./ItemCount.css";

function ItemCount({ stock, onAdd }) {
  const [quantity, setQuantity] = useState(1);

  const decrease = () => {
    setQuantity((currentQuantity) => Math.max(currentQuantity - 1, 1));
  };

  const increase = () => {
    setQuantity((currentQuantity) => Math.min(currentQuantity + 1, stock));
  };

  if (stock <= 0) {
    return (
      <div className="item-count">
        <p className="item-count__no-stock">Sin stock</p>
        <button className="primary-button" type="button" disabled>
          Agregar al carrito
        </button>
      </div>
    );
  }

  return (
    <div className="item-count">
      <div className="item-count__controls">
        <button type="button" onClick={decrease} disabled={quantity === 1}>
          -
        </button>
        <span>{quantity}</span>
        <button type="button" onClick={increase} disabled={quantity === stock}>
          +
        </button>
      </div>
      <button className="primary-button" type="button" onClick={() => onAdd(quantity)}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemCount;
