import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  seedOrders,
  products,
  type Order,
  type OrderStatus,
  type Product,
} from "../data/mocks/catalog";
type Role = "Productor" | "Comprador";
type User = { name: string; phone: string; role: Role };
type Store = {
  user: User | null;
  login: (u: User) => void;
  logout: () => void;
  orders: Order[];
  addOrder: (productId: string, quantity: number, note: string) => string;
  updateOrder: (id: string, status: OrderStatus) => void;
  catalog: Product[];
  addProduct: (product: Product) => void;
};
const Context = createContext<Store | null>(null);
function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => read("agri-user", null));
  const [orders, setOrders] = useState<Order[]>(() =>
    read("agri-orders", seedOrders),
  );
  const [catalog, setCatalog] = useState<Product[]>(() =>
    read("agri-products", products),
  );
  useEffect(
    () => localStorage.setItem("agri-user", JSON.stringify(user)),
    [user],
  );
  useEffect(
    () => localStorage.setItem("agri-orders", JSON.stringify(orders)),
    [orders],
  );
  useEffect(
    () => localStorage.setItem("agri-products", JSON.stringify(catalog)),
    [catalog],
  );
  return (
    <Context.Provider
      value={{
        user,
        login: setUser,
        logout: () => setUser(null),
        orders,
        addOrder: (productId, quantity, note) => {
          const id = "AM-" + Date.now().toString().slice(-6);
          setOrders((old) => [
            {
              id,
              productId,
              quantity,
              status: "Enviada",
              buyer: user?.name || "Comprador de prueba",
              note,
              date: new Date().toLocaleDateString("es-CO"),
            },
            ...old,
          ]);
          return id;
        },
        updateOrder: (id, status) =>
          setOrders((old) =>
            old.map((o) => (o.id === id ? { ...o, status } : o)),
          ),
        catalog,
        addProduct: (p) => setCatalog((old) => [p, ...old]),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useStore() {
  const value = useContext(Context);
  if (!value) throw new Error("StoreProvider requerido");
  return value;
}
