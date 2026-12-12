import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../context/ProductContext";

export default function ProductsPage() {
  const { data, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const products = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (data?.coffee ?? []).filter((product) =>
      [product.name, product.description, product.flavor, product.origin]
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [data, search]);

  return (
    <section className="section page-section">
      <p className="eyebrow">THE COLLECTION</p>
      <div className="section-heading">
        <h1>Our coffee</h1>
        <span className="muted">{products.length} product{products.length === 1 ? "" : "s"}</span>
      </div>
      <label className="search-box">
        <span aria-hidden="true">⌕</span>
        <input aria-label="Search products" value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, flavor, description or origin..." />
        {search && <button type="button" className="clear-search"
          onClick={() => setSearch("")}>Clear</button>}
      </label>
      {loading && <p>Loading products...</p>}
      {error && <p className="form-error">{error}</p>}
      {!loading && products.length === 0 && (
        <div className="empty-state"><h2>No products found</h2>
          <p>Try another search term.</p></div>
      )}
      <div className="product-grid">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
