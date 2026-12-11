import { useState } from "react";
import { Page, Button } from "../../components/Layout";
import { OrderCard } from "../../components/OrderCard";
import { useStore } from "../../app/Store";
export default function Requests() {
  const { orders } = useStore();
  const [tab, setTab] = useState("Nuevas");
  const statuses: Record<string, string[]> = {
    Nuevas: ["Enviada"],
    Aceptadas: ["Aceptada"],
    Completadas: ["Completada"],
  };
  const list = orders.filter((o) => statuses[tab].includes(o.status));
  return (
    <Page title="Solicitudes">
      <h1>Solicitudes recibidas</h1>
      <p>Gestiona las compras y mantén informados a tus compradores.</p>
      <div className="tabs">
        {Object.keys(statuses).map((t) => (
          <Button
            key={t}
            variant={tab === t ? "active" : "outline"}
            onClick={() => setTab(t)}
          >
            {t}
            {t === "Nuevas"
              ? ` (${orders.filter((o) => o.status === "Enviada").length})`
              : ""}
          </Button>
        ))}
      </div>
      <h3>
        {tab} · {tab === "Nuevas" ? "Por responder" : "Seguimiento"}
      </h3>
      {list.map((o) => (
        <OrderCard key={o.id} order={o} producer />
      ))}
      {!list.length && (
        <p className="empty">No hay solicitudes en esta categoría.</p>
      )}
    </Page>
  );
}
