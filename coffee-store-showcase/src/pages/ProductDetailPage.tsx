import { Link, useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const productId = Number(id);
  const { data, loading, editProduct } = useProducts();
  const navigate = useNavigate();
  const product = data?.coffee.find((item) => item.id === productId);

  if (loading) return <section className="section page-section"><p>Loading product...</p></section>;
  if (!product || !Number.isInteger(productId)) {
    return <section className="section page-section empty-state">
      <h1>Product not found</h1><Link className="text-link" to="/products">Back to products →</Link>
    </section>;
  }

  return (
    <section className="section page-section narrow">
      <p className="eyebrow">ADMINISTRATION · PRODUCT #{product.id}</p>
      <h1>Edit product</h1>
      <p className="muted">Update the product information and price.</p>
      <ProductForm key={product.id} initialValue={{
        name: product.name, description: product.description,
        flavor: product.flavor, origin: product.origin, price: product.price
      }} submitLabel="Save changes" onSubmit={async (value) => {
        await editProduct(product.id, value);
        navigate("/products");
      }} />
      <Link className="back-link" to="/products">← Back to products</Link>
    </section>
  );
}
