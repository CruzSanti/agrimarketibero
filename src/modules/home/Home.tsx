import { Search } from "../../components/Icons";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { BottomNav, Button } from "../../components/Layout";
import { ProductCard } from "../../components/ProductCard";
import { useStore } from "../../app/Store";
import styles from "./Home.module.css";
export default function Home() {
  const navigate = useNavigate();
  const { catalog } = useStore();
  const [q, setQ] = useState("");
  return (
    <div className="app">
      <header className="home-header">
        <strong>🌾 AgriMarket</strong>
        <Button variant="orange" onClick={() => navigate("/ingresar")}>
          Ingresar
        </Button>
      </header>
      <main className="content">
        <section className={"card " + styles.hero}>
          <small className="green">CULTIVADO CERCA DE TI</small>
          <h1>Del campo a tus manos.</h1>
          <p>
            Compra productos frescos directamente a los productores de tu
            región. Sin intermediarios, con confianza.
          </p>
          <Button variant="full" onClick={() => navigate("/resultados")}>
            Explorar productos
          </Button>
          <img
            className="hero-image"
            src="/assets/zanahoria.jpg"
            alt="Cosecha de zanahorias"
          />
        </section>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/resultados?q=" + encodeURIComponent(q));
          }}
        >
          <label htmlFor="home-search">
            <b>Buscar productos</b>
          </label>
          <div className="row" style={{ marginTop: 8 }}>
            <Search />
            <input
              id="home-search"
              className="search-input"
              placeholder="¿Qué estás buscando?"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
        </form>
        <h2 style={{ marginTop: 28 }}>Encuentra lo que necesitas</h2>
        <div className="pills">
          {["Hortalizas", "Frutas", "Tubérculos", "Granos"].map((c) => (
            <button
              key={c}
              onClick={() => navigate("/resultados?categoria=" + c)}
            >
              {c}
            </button>
          ))}
        </div>
        <h2>Productos recientes</h2>
        {catalog.slice(0, 2).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        <section className="card">
          <h2>¿Cultivas o compras? Este es tu lugar.</h2>
          <p>Crea tu cuenta y conecta con el campo de Boyacá.</p>
          <Button variant="orange full" onClick={() => navigate("/registro")}>
            Registrarme
          </Button>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
