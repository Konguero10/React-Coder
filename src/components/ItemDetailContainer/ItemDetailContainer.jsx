import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase/config.js";
import ItemDetail from "../ItemDetail/ItemDetail.jsx";
import Loader from "../Loader/Loader.jsx";
import "./ItemDetailContainer.css";

function ItemDetailContainer() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { itemId } = useParams();

  useEffect(() => {
    setLoading(true);
    setError("");

    const productRef = doc(db, "products", itemId);

    getDoc(productRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setProduct({ id: snapshot.id, ...snapshot.data() });
        } else {
          setProduct(null);
        }
      })
      .catch(() => {
        setError("No se pudo cargar el producto. Revisa la configuracion de Firebase.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [itemId]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <p className="error-state">{error}</p>;
  }

  if (!product) {
    return <p className="empty-state">El producto no existe.</p>;
  }

  return <ItemDetail product={product} />;
}

export default ItemDetailContainer;
