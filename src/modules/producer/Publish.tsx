import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Page, Button } from "../../components/Layout";
import { useStore } from "../../app/Store";
import styles from "./Publish.module.css";

/** Pantalla 09. Formulario independiente basado en el PNG del productor. */
export default function Publish() {
  const navigate = useNavigate();
  const { addProduct, user } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState("/assets/zanahoria.jpg");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Hortalizas");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("Kilogramo (kg)");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [uploadName, setUploadName] = useState("");
  /** Lee la imagen local sin backend. El límite evita saturar localStorage. */
  function onPhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Selecciona una imagen JPG o PNG.");
      return;
    }
    if (file.size > 700_000) {
      setError(
        "La foto debe pesar menos de 700 KB para esta demostración local.",
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhoto(reader.result);
        setUploadName(file.name);
        setError("");
      }
    };
    reader.onerror = () => setError("No se pudo leer la fotografía.");
    reader.readAsDataURL(file);
  }
  /** Publica un producto de prueba y vuelve al catálogo. */
  function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = Number(price);
    if (name.trim().length < 3 || !Number.isFinite(parsed) || parsed <= 0) {
      setError(
        "Escribe un nombre de al menos 3 caracteres y un precio mayor que cero.",
      );
      return;
    }
    addProduct({
      id: "nuevo-" + Date.now(),
      name: name.trim(),
      category,
      price: parsed,
      available: 100,
      unit,
      image: photo,
      farm: "Finca de prueba",
      producer: user?.name || "Ana Martínez",
      city: "Tunja, Boyacá",
      description:
        description.trim() || "Producto publicado para demostración local.",
    });
    navigate("/resultados");
  }
  return (
    <Page title="Publicar producto" nav={false}>
      <h1>Publicar producto</h1>
      <p>Dale a tu cosecha un lugar en AgriMarket.</p>
      <form onSubmit={submit}>
        <section className="card">
          <h3>Foto del producto</h3>
          <img
            className={styles.photo}
            src={photo}
            alt="Vista previa de la fotografía del producto"
          />
          <input
            ref={fileRef}
            className={styles.file}
            type="file"
            accept="image/png,image/jpeg"
            aria-label="Seleccionar foto del producto"
            onChange={onPhoto}
          />
          <Button
            variant="outline full"
            onClick={() => fileRef.current?.click()}
          >
            Tomar o subir foto
          </Button>
          {uploadName && (
            <p className="small green" role="status">
              Foto seleccionada: {uploadName}
            </p>
          )}
          <p className={styles.help}>
            Usa una foto clara y con buena luz. Formatos JPG o PNG.
          </p>
        </section>
        <section className="card">
          <div className="field">
            <label htmlFor="publish-name">Nombre del producto</label>
            <input
              id="publish-name"
              value={name}
              placeholder="Zanahoria fresca"
              onChange={(e) => setName(e.target.value)}
            />
            <small>Usa un nombre sencillo y fácil de encontrar.</small>
          </div>
          <div className="field">
            <label htmlFor="publish-category">Categoría</label>
            <select
              id="publish-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {["Hortalizas", "Frutas", "Tubérculos", "Granos"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="publish-price">Precio (COP)</label>
            <input
              id="publish-price"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={price}
              placeholder="$ 5.000"
              onChange={(e) => setPrice(e.target.value)}
            />
            <small>Precio por unidad de venta.</small>
          </div>
          <div className="field">
            <label htmlFor="publish-unit">Unidad</label>
            <select
              id="publish-unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            >
              <option>Kilogramo (kg)</option>
              <option>Libra (lb)</option>
              <option>Unidad</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="publish-description">Descripción (opcional)</label>
            <textarea
              id="publish-description"
              value={description}
              placeholder="Zanahoria cultivada en la Finca El Porvenir, cosechada esta semana. Disponible por kilogramo para entrega en Tunja."
              onChange={(e) => setDescription(e.target.value)}
            />
            <small>Describe el origen y las condiciones de entrega.</small>
          </div>
          <p className="small">
            Se publicará en Tunja, Boyacá, con los datos de tu perfil.
          </p>

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <Button variant="orange full" type="submit">
            Publicar producto
          </Button>
        </section>
      </form>
    </Page>
  );
}
