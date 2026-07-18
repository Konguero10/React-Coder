import { Link } from "react-router-dom";
import "./Item.css";

const formatPrice = (price) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(price);

function Item({ product }) {
  return (
    <article className="item-card">
      <img src={product.image} alt={product.name} className="item-card__image" />
      <div className="item-card__body">
        <span className="item-card__category">{product.category}</span>
        <h2>{product.name}</h2>
        <p className="item-card__price">{formatPrice(product.price)}</p>
        <Link to={`/item/${product.id}`} className="primary-button">
          Ver detalle
        </Link>
      </div>
    </article>
  );
}

export default Item;
