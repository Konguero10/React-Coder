import "./Loader.css";

function Loader() {
  return (
    <div className="loader-container" aria-label="Cargando">
      <span className="loader" />
      <p>Cargando...</p>
    </div>
  );
}

export default Loader;
