import { initialData } from "../data/initialData";
import type { Product, StoreData } from "../types";

const STORAGE_KEY = "coffee-us-store-data";

const delay = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms));

function readData(): StoreData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as StoreData) : structuredClone(initialData);
  } catch {
    return structuredClone(initialData);
  }
}

function writeData(data: StoreData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Simulated GET request: reads from localStorage and returns initial mock data
// the first time the application is opened.
export async function getStoreData(): Promise<StoreData> {
  await delay();
  const data = readData();
  if (!localStorage.getItem(STORAGE_KEY)) writeData(data);
  return data;
}

// Simulated POST request: adds a new product.
export async function createProduct(
  input: Omit<Product, "id">
): Promise<Product> {
  await delay();
  const data = readData();
  const product: Product = {
    ...input,
    id: Math.max(0, ...data.coffee.map((item) => item.id)) + 1
  };
  data.coffee.push(product);
  writeData(data);
  return product;
}

// Simulated PATCH request: updates only the supplied product fields.
export async function updateProduct(
  id: number,
  updates: Partial<Omit<Product, "id">>
): Promise<Product> {
  await delay();
  const data = readData();
  const index = data.coffee.findIndex((item) => item.id === id);
  if (index === -1) throw new Error("Product not found.");
  data.coffee[index] = { ...data.coffee[index], ...updates };
  writeData(data);
  return data.coffee[index];
}

export async function getProduct(id: number): Promise<Product | undefined> {
  await delay();
  return readData().coffee.find((item) => item.id === id);
}
