import { NavLink, Outlet } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

export default function Layout() {
  const { data } = useProducts();
  const storeName = data?.store_info[0]?.name ?? "Coffee & Us";

  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink to="/" className="brand" aria-label="Coffee and Us home">
          <span className="brand-mark">C</span>
          <span>{storeName}<small>GOOD COFFEE. GOOD COMPANY.</small></span>
        </NavLink>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/products/new" className="nav-cta">Add product</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer>© {new Date().getFullYear()} {storeName}. Product showcase demo.</footer>
    </div>
  );
}
