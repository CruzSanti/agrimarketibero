import { useNavigate } from "react-router-dom";
import type { Order } from "../data/mocks/catalog";
import { money, unitLabel } from "../data/mocks/catalog";
import { useStore } from "../app/Store";
import { Button } from "./Layout";
export function OrderCard({
  order,
  producer = false,
}: {
  order: Order;
  producer?: boolean;
}) {
  const { catalog, updateOrder } = useStore();
  const navigate = useNavigate();
  const p = catalog.find((x) => x.id === order.productId);
  if (!p) return null;
  return (
    <article className="order-card">
      <div className="row between">
        <b className="small">
          {producer ? "Solicitud" : "Pedido"} #{order.id}
        </b>
        <span className="pill">{order.status}</span>
      </div>
      <h3 style={{ margin: "22px 0 4px" }}>
        {producer ? order.buyer : p.name}
      </h3>
      <p className="muted small">
        {producer ? "Comprador · Tunja, Boyacá" : p.farm}
      </p>
      <dl>
        <dt>Producto</dt>
        <dd>{p.name}</dd>
        <dt>Cantidad</dt>
        <dd>
          {order.quantity} {unitLabel(p)}
        </dd>
        <dt>Precio por {unitLabel(p)}</dt>
        <dd>{money(p.price)}</dd>
        <dt>Municipio</dt>
        <dd>{p.city}</dd>
      </dl>
      {producer && <p className="toast small">“{order.note}”</p>}
      <div className="divider" />
      <div className="row between">
        <b>Total del pedido</b>
        <strong style={{ fontSize: "1.35rem" }}>
          {money(p.price * order.quantity)}
        </strong>
      </div>
      <div className="stack" style={{ marginTop: 18 }}>
        {producer && order.status === "Enviada" ? (
          <div className="row">
            <Button
              variant="full"
              onClick={() => updateOrder(order.id, "Aceptada")}
            >
              Aceptar
            </Button>
            <Button
              variant="danger full"
              onClick={() => updateOrder(order.id, "Rechazada")}
            >
              Rechazar
            </Button>
          </div>
        ) : producer && order.status === "Aceptada" ? (
          <Button
            variant="full"
            onClick={() => updateOrder(order.id, "Completada")}
          >
            Marcar completada
          </Button>
        ) : (
          <Button
            variant="outline full"
            onClick={() => navigate("/pedido/" + order.id)}
          >
            Ver pedido
          </Button>
        )}
      </div>
      <p className="muted small" style={{ marginTop: 16 }}>
        Solicitado el {order.date}
      </p>
    </article>
  );
}
