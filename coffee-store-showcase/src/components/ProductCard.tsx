import { Link } from "react-router-dom";
import type { Product } from "../types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="coffee-art" aria-hidden="true">☕</div>
      <div className="product-card-body">
        <div className="eyebrow">{product.origin} · {product.flavor}</div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-card-bottom">
          <strong>${product.price.toFixed(2)}</strong>
          <Link className="text-link" to={`/products/${product.id}`}>View / edit →</Link>
        </div>
      </div>
    </article>
  );
}
