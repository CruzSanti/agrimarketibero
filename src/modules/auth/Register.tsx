import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Page, Button } from "../../components/Layout";
import { useStore } from "../../app/Store";
import styles from "./Auth.module.css";
export default function Register() {
  const navigate = useNavigate();
  const { login } = useStore();
  const [role, setRole] = useState<"Productor" | "Comprador">("Productor");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (
      name.trim().length < 3 ||
      !/^3\d{9}$/.test(phone) ||
      !city ||
      password.length < 8
    ) {
      setError(
        "Revisa tu nombre, celular de 10 dígitos, municipio y contraseña de mínimo 8 caracteres.",
      );
      return;
    }
    login({ name, phone, role });
    navigate(role === "Productor" ? "/productor" : "/perfil");
  }
  return (
    <Page title="Crear cuenta" nav={false}>
      <form className={"card form-card " + styles.form} onSubmit={submit}>
        <h1>Crea tu cuenta</h1>
        <p>Elige tu rol y comienza a conectar.</p>
        <label>Quiero usar AgriMarket como</label>
        <div className="tabs">
          <Button
            variant={role === "Productor" ? "active" : "outline"}
            onClick={() => setRole("Productor")}
          >
            ♧ Productor
          </Button>
          <Button
            variant={role === "Comprador" ? "active" : "outline"}
            onClick={() => setRole("Comprador")}
          >
            Comprador
          </Button>
        </div>
        <div className="field">
          <label htmlFor="name">Nombre completo</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Ana Martínez"
          />
          <small>Como aparece en tu documento.</small>
        </div>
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
          <label htmlFor="city">Municipio / vereda</label>
          <select
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">Selecciona tu municipio</option>
            {["Tunja", "Duitama", "Cómbita", "Sotaquirá", "Otro municipio"].map(
              (c) => (
                <option key={c}>{c}</option>
              ),
            )}
          </select>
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
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <Button variant="orange full" type="submit">
          Crear cuenta
        </Button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => navigate("/ingresar")}
        >
          ¿Ya tienes cuenta? Ingresar
        </button>
        <p className="small">
          Al crear tu cuenta aceptas los términos de uso y la política de
          privacidad (demostración).
        </p>
      </form>
    </Page>
  );
}
