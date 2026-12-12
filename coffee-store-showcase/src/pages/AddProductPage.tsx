import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";

export default function AddProductPage() {
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  return (
    <section className="section page-section narrow">
      <p className="eyebrow">ADMINISTRATION</p>
      <h1>Add a product</h1>
      <p className="muted">Enter the details below to add a coffee to the showcase.</p>
      <ProductForm submitLabel="Create product" onSubmit={async (value) => {
        const product = await addProduct(value);
        navigate(`/products/${product.id}`);
      }} />
    </section>
  );
}
