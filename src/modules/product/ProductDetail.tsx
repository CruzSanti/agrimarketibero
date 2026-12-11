import { useParams, useNavigate } from "react-router-dom";
import { Page, Button } from "../../components/Layout";
import { useStore } from "../../app/Store";
import { money, unitLabel } from "../../data/mocks/catalog";
import styles from "./ProductDetail.module.css";
export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { catalog } = useStore();
  const p = catalog.find((x) => x.id === id);
  if (!p)
    return (
      <Page title="Producto">
        <p>Producto no encontrado.</p>
      </Page>
    );
  return (
    <Page title="Detalle del producto">
      <img className="hero-image" src={p.image} alt={p.name} />
      <section className={"card " + styles.detail}>
        <span className="pill">{p.category}</span>
        <h1>{p.name}</h1>
        <p className={"orange " + styles.price}>
          {money(p.price)} / {unitLabel(p)}
        </p>
        <p className="green small">
          Disponible: {p.available} kg · Pedido mínimo: 1 kg
        </p>
        <h3>Descripción</h3>
        <p>{p.description}</p>
        <div className={styles.producer}>
          <h3>♧ {p.producer}</h3>
          <p className="small">
            {p.farm} · {p.city}
          </p>
        </div>
        <div className="stack">
          <Button variant="full" onClick={() => navigate("/solicitar/" + p.id)}>
            Solicitar compra
          </Button>
          <Button
            variant="outline full"
            onClick={() => navigate("/contacto/" + p.id)}
          >
            Contactar al productor
          </Button>
        </div>
        <p className="small" style={{ marginTop: 20 }}>
          Acuerda el pago y la entrega directamente con el productor.
        </p>
      </section>
    </Page>
  );
}
