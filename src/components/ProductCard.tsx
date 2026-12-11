import { MapPin } from "./Icons";
import { useNavigate } from "react-router-dom";
import type { Product } from "../data/mocks/catalog";
import { money, unitLabel } from "../data/mocks/catalog";
import { Button } from "./Layout";
export function ProductCard({ product }: { product: Product }) {
  const navigate = useNavigate();
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-body">
        <span className="pill">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="price">
          {money(product.price)} <small>/ {unitLabel(product)}</small>
        </p>
        <p className="small" style={{ marginBottom: 4 }}>
          {product.farm} · {product.producer}
        </p>
        <p className="muted small row" style={{ gap: 4, marginBottom: 12 }}>
          <MapPin size={14} />
          {product.city}
        </p>
        <Button
          variant="full"
          onClick={() => navigate("/producto/" + product.id)}
        >
          Solicitar compra
        </Button>
      </div>
    </article>
  );
}
