import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import ItemCount from "../ItemCount/ItemCount.jsx";
import "./ItemDetail.css";

const formatPrice = (price) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(price);

function ItemDetail({ product }) {
  const [added, setAdded] = useState(false);
  const { addItem, cart } = useCart();
  const currentItem = cart.find((item) => item.id === product.id);
  const availableStock = product.stock - (currentItem?.quantity || 0);

  const handleAdd = (quantity) => {
    addItem(product, quantity);
    setAdded(true);
  };

  return (
    <article className="item-detail">
      <img src={product.image} alt={product.name} className="item-detail__image" />
      <div className="item-detail__info">
        <span className="item-detail__category">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="item-detail__description">{product.description}</p>
        <p className="item-detail__price">{formatPrice(product.price)}</p>
        <p className="item-detail__stock">Stock disponible: {availableStock}</p>
        {added ? (
          <div className="item-detail__actions">
            <p className="success-state">Producto agregado al carrito.</p>
            <Link to="/cart" className="primary-button">
              Ir al carrito
            </Link>
          </div>
        ) : (
          <ItemCount stock={availableStock} onAdd={handleAdd} />
        )}
      </div>
    </article>
  );
}

export default ItemDetail;
