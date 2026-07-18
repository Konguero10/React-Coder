import { NavLink, Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget.jsx";
import "./NavBar.css";

const categories = [
  { path: "/category/notebooks", label: "Notebooks" },
  { path: "/category/auriculares", label: "Auriculares" },
  { path: "/category/teclados", label: "Teclados" },
  { path: "/category/monitores", label: "Monitores" },
  { path: "/category/accesorios", label: "Accesorios" }
];

function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar__content">
        <Link to="/" className="navbar__brand">
          TechZone
        </Link>
        <nav className="navbar__links">
          <NavLink to="/">Inicio</NavLink>
          {categories.map((category) => (
            <NavLink key={category.path} to={category.path}>
              {category.label}
            </NavLink>
          ))}
        </nav>
        <CartWidget />
      </div>
    </header>
  );
}

export default NavBar;
