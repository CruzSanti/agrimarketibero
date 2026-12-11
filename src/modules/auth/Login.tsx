import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Page, Button } from "../../components/Layout";
import { useStore } from "../../app/Store";
import styles from "./Auth.module.css";
export default function Login() {
  const navigate = useNavigate();
  const { login } = useStore();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^3\d{9}$/.test(phone) || password.length < 8) {
      setError(
        "Ingresa un celular válido y una contraseña de mínimo 8 caracteres.",
      );
      return;
    }
    login({ name: "Ana Martínez", phone, role: "Productor" });
    navigate("/productor");
  }
  return (
    <Page title="Ingresar" nav={false}>
      <form className={"card form-card " + styles.form} onSubmit={submit}>
        <h1>Ingresa a AgriMarket</h1>
        <p>Tus productos y pedidos, en un solo lugar.</p>
        <div className="field">
          <label htmlFor="phone">Celular</label>
          <input
            id="phone"
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Ej. 300 123 4567"
          />
          <small>Usa tu número de celular de 10 dígitos.</small>
        </div>
        <div className="field">
          <label htmlFor="pass">Contraseña</label>
          <input
            id="pass"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          <small>Mínimo 8 caracteres.</small>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() =>
            setError(
              "Recuperación simulada: no se envían mensajes. Crea una cuenta de prueba.",
            )
          }
        >
          ¿Olvidaste tu contraseña?
        </button>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <Button variant="orange full" type="submit">
          Ingresar
        </Button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => navigate("/registro")}
        >
          ¿No tienes cuenta? Registrarme
        </button>
      </form>
    </Page>
  );
}
