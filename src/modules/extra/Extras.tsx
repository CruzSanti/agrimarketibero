import { useState, type FormEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Page, Button } from "../../components/Layout";
import { useStore } from "../../app/Store";
import { money } from "../../data/mocks/catalog";
export function Profile() {
  const { user, logout } = useStore();
  const navigate = useNavigate();
  return (
    <Page title="Mi perfil">
      <section className="card">
        <h1>{user?.name || "Bienvenido a AgriMarket"}</h1>
        <p>
          {user
            ? `${user.role} · ${user.phone}`
            : "Inicia sesión o crea una cuenta para personalizar tu experiencia."}
        </p>
        <div className="stack">
          <Button
            variant="full"
            onClick={() =>
              navigate(user?.role === "Productor" ? "/productor" : "/pedidos")
            }
          >
            {user ? "Continuar" : "Ver pedidos"}
          </Button>
          <Button variant="outline full" onClick={() => navigate("/registro")}>
            Crear cuenta
          </Button>
          {user && (
            <Button
              variant="outline full"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Cerrar sesión
            </Button>
          )}
        </div>
      </section>
    </Page>
  );
}
export function Contact() {
  const { id } = useParams();
  const { catalog } = useStore();
  const p = catalog.find((x) => x.id === id);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <Page title="Contactar al productor">
      <section className="card">
        <h1>Contactar a {p?.producer || "productor"}</h1>
        <p>Escribe un mensaje de demostración. No se envía al exterior.</p>
        <div className="field">
          <label htmlFor="message">Mensaje</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <Button
          variant="full"
          disabled={!message.trim()}
          onClick={() => setSent(true)}
        >
          Enviar mensaje de prueba
        </Button>
        {sent && (
          <p className="toast" role="status">
            Mensaje simulado registrado en pantalla.
          </p>
        )}
      </section>
    </Page>
  );
}
export function OrderDetail() {
  const { id } = useParams();
  const { orders, catalog } = useStore();
  const o = orders.find((x) => x.id === id);
  const p = catalog.find((x) => x.id === o?.productId);
  return (
    <Page title="Detalle del pedido">
      <section className="card">
        <h1>Pedido #{id}</h1>
        {o && p ? (
          <>
            <p>
              Estado: <span className="pill">{o.status}</span>
            </p>
            <h3>{p.name}</h3>
            <p>Cantidad: {o.quantity} kg</p>
            <p>Total: {money(p.price * o.quantity)}</p>
            <p>Entrega: {p.city}</p>
            <p>Nota: {o.note}</p>
            <p className="small muted">
              El pago y la entrega se coordinan fuera de esta demostración.
            </p>
          </>
        ) : (
          <p>Pedido no encontrado.</p>
        )}
      </section>
    </Page>
  );
}
