import {
  createContext, useCallback, useContext, useEffect, useMemo, useReducer,
  type ReactNode
} from "react";
import type { Product, StoreData } from "../types";
import { createProduct, getStoreData, updateProduct } from "../services/mockApi";

interface State {
  data: StoreData | null;
  loading: boolean;
  error: string | null;
}
type Action =
  | { type: "LOAD_START" }
  | { type: "LOAD_SUCCESS"; payload: StoreData }
  | { type: "ERROR"; payload: string }
  | { type: "UPSERT"; payload: Product };

const initialState: State = { data: null, loading: true, error: null };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "LOAD_START":
      return { ...state, loading: true, error: null };
    case "LOAD_SUCCESS":
      return { data: action.payload, loading: false, error: null };
    case "ERROR":
      return { ...state, loading: false, error: action.payload };
    case "UPSERT": {
      if (!state.data) return state;
      const exists = state.data.coffee.some((p) => p.id === action.payload.id);
      const coffee = exists
        ? state.data.coffee.map((p) => p.id === action.payload.id ? action.payload : p)
        : [...state.data.coffee, action.payload];
      return { ...state, data: { ...state.data, coffee } };
    }
    default:
      return state;
  }
}

interface ProductContextValue extends State {
  addProduct: (product: Omit<Product, "id">) => Promise<Product>;
  editProduct: (id: number, updates: Partial<Omit<Product, "id">>) => Promise<Product>;
  reload: () => Promise<void>;
}

const ProductContext = createContext<ProductContextValue | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const reload = useCallback(async () => {
    dispatch({ type: "LOAD_START" });
    try {
      dispatch({ type: "LOAD_SUCCESS", payload: await getStoreData() });
    } catch {
      dispatch({ type: "ERROR", payload: "Unable to load store data." });
    }
  }, []);

  useEffect(() => { void reload(); }, [reload]);

  const addProduct = useCallback(async (product: Omit<Product, "id">) => {
    const created = await createProduct(product);
    dispatch({ type: "UPSERT", payload: created });
    return created;
  }, []);

  const editProduct = useCallback(async (
    id: number, updates: Partial<Omit<Product, "id">>
  ) => {
    const updated = await updateProduct(id, updates);
    dispatch({ type: "UPSERT", payload: updated });
    return updated;
  }, []);

  const value = useMemo(
    () => ({ ...state, addProduct, editProduct, reload }),
    [state, addProduct, editProduct, reload]
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProducts must be used inside ProductProvider.");
  return context;
}
