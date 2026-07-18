import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import CartItem from "../CartItem/CartItem.jsx";
import "./Cart.css";

const formatPrice = (price) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(price);

function Cart() {
  const { cart, clearCart, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <section className="cart">
        <h1 className="page-title">Carrito</h1>
        <p className="empty-state">Tu carrito esta vacio.</p>
        <Link to="/" className="primary-button cart__home">
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className="cart">
      <h1 className="page-title">Carrito</h1>
      <div className="cart__items">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <div className="cart__summary">
        <p>Total final</p>
        <strong>{formatPrice(getTotalPrice())}</strong>
      </div>
      <div className="cart__actions">
        <button type="button" className="danger-button" onClick={clearCart}>
          Vaciar carrito
        </button>
        <Link to="/checkout" className="primary-button">
          Finalizar compra
        </Link>
      </div>
    </section>
  );
}

export default Cart;
