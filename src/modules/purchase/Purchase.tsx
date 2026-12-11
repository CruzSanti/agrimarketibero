import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Page, Button } from "../../components/Layout";
import { useStore } from "../../app/Store";
import { money, unitLabel } from "../../data/mocks/catalog";
import styles from "./Purchase.module.css";
export default function Purchase() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { catalog, addOrder } = useStore();
  const p = catalog.find((x) => x.id === id);
  const [quantity, setQuantity] = useState(10);
  const [note, setNote] = useState(
    "Hola, necesito 10 kg para mi restaurante. ¿Podemos coordinar la entrega?",
  );
  if (!p)
    return (
      <Page title="Solicitud">
        <p>Producto no encontrado.</p>
      </Page>
    );
  function submit() {
    addOrder(p!.id, quantity, note);
    navigate("/pedidos?creado=1");
  }
  return (
    <Page title="Solicitud de compra">
      <h1>Tu solicitud de compra</h1>
      <p>Cuéntale al productor cuánto necesitas.</p>
      <section className="card">
        <img className={styles.image} src={p.image} alt={p.name} />
        <h3>{p.name}</h3>
        <p className="orange">
          {money(p.price)} / {unitLabel(p)}
        </p>
        <p className="small">
          {p.producer} · {p.farm}
        </p>
        <div className="field">
          <label>Cantidad</label>
          <div className={styles.stepper}>
            <button
              type="button"
              aria-label="Restar kilogramo"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <strong>
              {quantity} {unitLabel(p)}
            </strong>
            <button
              type="button"
              aria-label="Sumar kilogramo"
              onClick={() => setQuantity((q) => Math.min(p.available, q + 1))}
            >
              +
            </button>
          </div>
          <small>
            Mínimo 1 {unitLabel(p)} · Disponible: {p.available} {unitLabel(p)}
          </small>
        </div>
        <div className="field">
          <label htmlFor="note">Nota para el productor (opcional)</label>
          <textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <small>Agrega detalles para coordinar tu compra.</small>
        </div>
      </section>
      <section className="card">
        <h2>Resumen</h2>
        <p>
          {p.name} · {quantity} {unitLabel(p)}
        </p>
        <p>Precio por kilogramo: {money(p.price)}</p>
        <p>Total estimado</p>
        <h1 className="orange">{money(quantity * p.price)}</h1>
        <p>Entrega en {p.city}</p>
        <p>
          El productor confirmará tu solicitud. El pago y la entrega se acuerdan
          directamente.
        </p>
        <Button variant="full" onClick={submit}>
          Enviar solicitud
        </Button>
        <p className="small" style={{ marginTop: 18 }}>
          Esta demostración no envía mensajes reales.
        </p>
      </section>
    </Page>
  );
}
