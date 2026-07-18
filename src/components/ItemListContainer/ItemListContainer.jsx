import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase/config.js";
import ItemList from "../ItemList/ItemList.jsx";
import Loader from "../Loader/Loader.jsx";
import "./ItemListContainer.css";

function ItemListContainer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    setError("");

    const productsRef = collection(db, "products");
    const productsQuery = categoryId
      ? query(productsRef, where("category", "==", categoryId))
      : productsRef;

    getDocs(productsQuery)
      .then((snapshot) => {
        const productsFromDb = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data()
        }));

        setProducts(productsFromDb);
      })
      .catch(() => {
        setError("No se pudieron cargar los productos. Revisa la configuracion de Firebase.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoryId]);

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="item-list-container">
      <h1 className="page-title">{categoryId ? `Categoria: ${categoryId}` : "Catalogo"}</h1>
      <p className="page-subtitle">
        Productos tecnologicos seleccionados para estudio, trabajo y entretenimiento.
      </p>
      {error ? <p className="error-state">{error}</p> : null}
      {!error && products.length === 0 ? (
        <p className="empty-state">No hay productos disponibles.</p>
      ) : null}
      {!error && products.length > 0 ? <ItemList products={products} /> : null}
    </section>
  );
}

export default ItemListContainer;
