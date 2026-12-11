import { useSearchParams } from "react-router-dom";
import { Page } from "../../components/Layout";
import { ProductCard } from "../../components/ProductCard";
import { useStore } from "../../app/Store";
import styles from "./Results.module.css";
export default function Results() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const category = params.get("categoria") || "";
  const { catalog } = useStore();
  const filtered = catalog.filter(
    (p) =>
      (!category || p.category === category) &&
      (!q ||
        (p.name + " " + p.farm + " " + p.city)
          .toLowerCase()
          .includes(q.toLowerCase())),
  );
  return (
    <Page title="Resultados">
      <h1>Encuentra lo mejor de tu región</h1>
      <p>Productos frescos, publicados por quienes los cultivan.</p>
      <label htmlFor="search">
        <b>Buscar productos</b>
      </label>
      <input
        id="search"
        className={"search-input " + styles.search}
        value={q}
        placeholder="Productos de Boyacá"
        onChange={(e) =>
          setParams((v) => {
            const next = new URLSearchParams(v);
            e.target.value ? next.set("q", e.target.value) : next.delete("q");
            return next;
          })
        }
      />
      <div className="pills">
        {["Hortalizas", "Frutas", "Tubérculos", "Granos"].map((c) => (
          <button
            key={c}
            className={category === c ? "selected" : ""}
            onClick={() =>
              setParams((v) => {
                const next = new URLSearchParams(v);
                category === c
                  ? next.delete("categoria")
                  : next.set("categoria", c);
                return next;
              })
            }
          >
            {c}
          </button>
        ))}
      </div>
      <p className="muted small">
        {filtered.length} productos disponibles · Boyacá
      </p>
      {filtered.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
      {!filtered.length && (
        <div className="empty">
          No hay productos para este filtro. Prueba otra categoría.
        </div>
      )}
    </Page>
  );
}
