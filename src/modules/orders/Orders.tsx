import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Page, Button } from "../../components/Layout";
import { OrderCard } from "../../components/OrderCard";
import { useStore } from "../../app/Store";
export default function Orders() {
  const { orders } = useStore();
  const [params] = useSearchParams();
  const [tab, setTab] = useState("Todos");
  const list = orders.filter(
    (o) =>
      tab === "Todos" ||
      (tab === "En curso"
        ? ["Enviada", "Aceptada"].includes(o.status)
        : o.status === "Completada"),
  );
  return (
    <Page title="Mis pedidos">
      <h1>Mis pedidos</h1>
      <p>Consulta el estado de tus compras y coordina con cada productor.</p>
      {params.get("creado") && (
        <p className="toast" role="status">
          Solicitud creada correctamente (demostración).
        </p>
      )}
      <div className="tabs">
        {["Todos", "En curso", "Finalizados"].map((t) => (
          <Button
            key={t}
            variant={tab === t ? "active" : "outline"}
            onClick={() => setTab(t)}
          >
            {t}
            {t === "Todos" ? ` (${list.length})` : ""}
          </Button>
        ))}
      </div>
      {list.map((o) => (
        <OrderCard key={o.id} order={o} />
      ))}
      {!list.length && <p className="empty">No hay pedidos en este estado.</p>}
      <section className="card">
        <h3>¿Tienes alguna duda?</h3>
        <p>
          Contacta al productor desde tu pedido para acordar la entrega o
          resolver preguntas.
        </p>
      </section>
    </Page>
  );
}
