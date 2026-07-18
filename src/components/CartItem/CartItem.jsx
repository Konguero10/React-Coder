import { useCart } from "../../context/CartContext.jsx";
import "./CartItem.css";

const formatPrice = (price) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(price);

function CartItem({ item }) {
  const { removeItem } = useCart();
  const subtotal = item.price * item.quantity;

  return (
    <article className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item__image" />
      <div className="cart-item__info">
        <h2>{item.name}</h2>
        <p>{item.category}</p>
      </div>
      <div className="cart-item__numbers">
        <span>Cantidad: {item.quantity}</span>
        <span>Unitario: {formatPrice(item.price)}</span>
        <strong>Subtotal: {formatPrice(subtotal)}</strong>
      </div>
      <button type="button" className="danger-button" onClick={() => removeItem(item.id)}>
        Eliminar
      </button>
    </article>
  );
}

export default CartItem;
