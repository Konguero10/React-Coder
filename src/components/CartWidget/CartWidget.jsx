import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import "./CartWidget.css";

function CartWidget() {
  const { getTotalQuantity } = useCart();
  const totalQuantity = getTotalQuantity();

  return (
    <Link to="/cart" className="cart-widget" aria-label="Ver carrito">
      <span className="cart-widget__icon">🛒</span>
      <span className="cart-widget__quantity">{totalQuantity}</span>
    </Link>
  );
}

export default CartWidget;
