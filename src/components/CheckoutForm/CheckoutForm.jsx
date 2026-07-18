import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import { db } from "../../firebase/config.js";
import "./CheckoutForm.css";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  emailConfirm: ""
};

function CheckoutForm() {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);
  const { cart, clearCart, getTotalPrice } = useCart();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name || !formData.phone || !formData.email || !formData.emailConfirm) {
      return "Todos los campos son obligatorios.";
    }

    if (formData.email !== formData.emailConfirm) {
      return "Los emails deben coincidir.";
    }

    if (cart.length === 0) {
      return "El carrito no puede estar vacio.";
    }

    return "";
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationError = validateForm();
    setError("");

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    const order = {
      buyer: {
        name: formData.name,
        phone: formData.phone,
        email: formData.email
      },
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: getTotalPrice(),
      date: serverTimestamp()
    };

    addDoc(collection(db, "orders"), order)
      .then((documentRef) => {
        setOrderId(documentRef.id);
        setFormData(initialForm);
        clearCart();
      })
      .catch(() => {
        setError("No se pudo generar la orden. Revisa la configuracion de Firebase.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  if (orderId) {
    return (
      <section className="checkout">
        <h1 className="page-title">Compra exitosa</h1>
        <div className="success-state">
          <p>Tu orden fue generada correctamente.</p>
          <p>
            ID de orden: <strong>{orderId}</strong>
          </p>
        </div>
        <Link to="/" className="primary-button checkout__link">
          Volver al catalogo
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout">
      <h1 className="page-title">Checkout</h1>
      {cart.length === 0 ? (
        <>
          <p className="empty-state">No hay productos en el carrito para finalizar la compra.</p>
          <Link to="/" className="primary-button checkout__link">
            Ver productos
          </Link>
        </>
      ) : (
        <form className="checkout-form" onSubmit={handleSubmit}>
          <label>
            Nombre
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
            />
          </label>
          <label>
            Telefono
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              autoComplete="tel"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </label>
          <label>
            Repetir email
            <input
              type="email"
              name="emailConfirm"
              value={formData.emailConfirm}
              onChange={handleChange}
              autoComplete="email"
            />
          </label>
          {error ? <p className="error-state">{error}</p> : null}
          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? "Generando orden..." : "Confirmar compra"}
          </button>
        </form>
      )}
    </section>
  );
}

export default CheckoutForm;
