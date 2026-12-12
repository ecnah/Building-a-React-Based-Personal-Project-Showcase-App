import { useState, type FormEvent } from "react";
import type { Product } from "../types";

type ProductInput = Omit<Product, "id">;

const emptyProduct: ProductInput = {
  name: "", description: "", flavor: "", origin: "", price: 0
};

export default function ProductForm({
  initialValue = emptyProduct,
  submitLabel,
  onSubmit
}: {
  initialValue?: ProductInput;
  submitLabel: string;
  onSubmit: (value: ProductInput) => Promise<void>;
}) {
  const [form, setForm] = useState<ProductInput>(initialValue);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function change(field: keyof ProductInput, value: string) {
    setForm((current) => ({
      ...current,
      [field]: field === "price" ? Number(value) : value
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !form.description.trim() || !form.origin.trim() ||
        !form.flavor.trim() || !Number.isFinite(form.price) || form.price <= 0) {
      setError("Complete every field and enter a price greater than zero.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onSubmit({ ...form, name: form.name.trim() });
    } catch {
      setError("The product could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <label>Product name
        <input value={form.name} onChange={(e) => change("name", e.target.value)}
          placeholder="e.g. Espresso Roast" required />
      </label>
      <label>Description
        <textarea value={form.description}
          onChange={(e) => change("description", e.target.value)}
          placeholder="Describe the coffee..." rows={3} required />
      </label>
      <div className="form-grid">
        <label>Flavor
          <input value={form.flavor} onChange={(e) => change("flavor", e.target.value)}
            placeholder="e.g. Chocolatey" required />
        </label>
        <label>Origin
          <input value={form.origin} onChange={(e) => change("origin", e.target.value)}
            placeholder="e.g. Kenya" required />
        </label>
      </div>
      <label>Price (USD)
        <input type="number" min="0.01" step="0.01" value={form.price || ""}
          onChange={(e) => change("price", e.target.value)}
          placeholder="0.00" required />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button" type="submit" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
