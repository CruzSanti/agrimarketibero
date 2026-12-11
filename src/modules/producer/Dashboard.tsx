import { useNavigate } from "react-router-dom";
import { Page, Button } from "../../components/Layout";
import { OrderCard } from "../../components/OrderCard";
import { useStore } from "../../app/Store";
export default function Dashboard() {
  const navigate = useNavigate();
  const { user, catalog, orders } = useStore();
  const pending = orders.filter((o) => o.status === "Enviada").slice(-2);
  return (
    <Page title="Panel del productor">
      <section className="card">
        <h1>Hola, {user?.name.split(" ")[0] || "Ana"}</h1>
        <p>Finca El Porvenir · Tunja, Boyacá</p>
        <p className="green">Tu cosecha conecta con nuevas oportunidades.</p>
        <Button variant="orange full" onClick={() => navigate("/publicar")}>
          + Publicar producto
        </Button>
      </section>
      <div className="stat-grid">
        <div className="card">
          <h3>Mis productos</h3>
          <b>{catalog.length}</b>
          <p>Productos publicados</p>
        </div>
        <div className="card">
          <h3>Solicitudes</h3>
          <b>{pending.length} nuevas</b>
          <p>Por responder</p>
        </div>
      </div>
      <h2>Últimas solicitudes</h2>
      <p>Responde a tus compradores y acuerda los detalles de entrega.</p>
      {pending.map((o) => (
        <OrderCard key={o.id} order={o} producer />
      ))}
      <Button variant="outline full" onClick={() => navigate("/solicitudes")}>
        Ver todas las solicitudes
      </Button>
    </Page>
  );
}
