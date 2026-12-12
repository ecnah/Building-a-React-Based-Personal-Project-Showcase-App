import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const { data, loading, error } = useProducts();
  const products = data?.coffee.slice(0, 2) ?? [];

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow light">WELCOME TO COFFEE & US</p>
          <h1>Find your<br /><em>perfect cup.</em></h1>
          <p>Thoughtfully selected coffee, made for slow mornings and good conversations.</p>
          <Link className="button button-light" to="/products">Explore our coffee</Link>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-circle">☕</div>
          <span className="hero-note">BREW SOMETHING<br />BEAUTIFUL</span>
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">FROM OUR COLLECTION</p><h2>Featured coffee</h2></div>
          <Link className="text-link" to="/products">View all products →</Link>
        </div>
        {loading && <p>Loading products...</p>}
        {error && <p className="form-error">{error}</p>}
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </>
  );
}
