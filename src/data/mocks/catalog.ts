// Datos de demostración. Sustituir por un servicio cuando exista backend.
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  farm: string;
  producer: string;
  city: string;
  available: number;
  description: string;
  unit?: string;
};
export const products: Product[] = [
  {
    id: "zanahoria",
    name: "Zanahoria fresca",
    category: "Hortalizas",
    price: 5000,
    image: "/assets/zanahoria.jpg",
    farm: "Finca El Porvenir",
    producer: "Ana Martínez",
    city: "Tunja, Boyacá",
    available: 120,
    description:
      "Zanahoria cultivada en la Finca El Porvenir, cosechada esta semana. Fresca, de buen tamaño y seleccionada a mano. Disponible por kilogramo para entrega en Tunja.",
  },
  {
    id: "fresa",
    name: "Fresa de temporada",
    category: "Frutas",
    price: 8000,
    image: "/assets/fresa.jpg",
    farm: "Finca La Esperanza",
    producer: "Luis Pérez",
    city: "Duitama, Boyacá",
    available: 70,
    description:
      "Fresas frescas de temporada, seleccionadas en la finca para entrega local.",
  },
  {
    id: "papa",
    name: "Papa criolla",
    category: "Tubérculos",
    price: 3500,
    image: "/assets/papa.jpg",
    farm: "Finca San Isidro",
    producer: "José Rojas",
    city: "Cómbita, Boyacá",
    available: 200,
    description: "Papa criolla recién cosechada, disponible por kilogramo.",
  },
  {
    id: "organica",
    name: "Zanahoria orgánica",
    category: "Hortalizas",
    price: 5000,
    image: "/assets/zanahoria.jpg",
    farm: "Huerta La Colina",
    producer: "Marta Díaz",
    city: "Sotaquirá, Boyacá",
    available: 45,
    description: "Zanahoria orgánica cultivada en huerta local.",
  },
];
export const money = (value: number) => "$ " + value.toLocaleString("es-CO");
export type OrderStatus = "Enviada" | "Aceptada" | "Completada" | "Rechazada";
export type Order = {
  id: string;
  productId: string;
  quantity: number;
  status: OrderStatus;
  buyer: string;
  note: string;
  date: string;
};
export const seedOrders: Order[] = [
  {
    id: "AM-0254",
    productId: "zanahoria",
    quantity: 10,
    status: "Enviada",
    buyer: "Carlos Rodríguez",
    note: "Hola, necesito 10 kg para mi restaurante. ¿Podemos coordinar la entrega?",
    date: "14 nov 2026",
  },
  {
    id: "AM-0252",
    productId: "zanahoria",
    quantity: 10,
    status: "Aceptada",
    buyer: "Lucía Gómez",
    note: "Recogeré en la finca.",
    date: "13 nov 2026",
  },
  {
    id: "AM-0248",
    productId: "zanahoria",
    quantity: 10,
    status: "Completada",
    buyer: "Carlos Rodríguez",
    note: "Gracias",
    date: "12 nov 2026",
  },
  {
    id: "AM-0251",
    productId: "zanahoria",
    quantity: 10,
    status: "Enviada",
    buyer: "Carlos Rodríguez",
    note: "Hola, necesito 10 kg para mi restaurante. ¿Podemos coordinar la entrega?",
    date: "15 nov 2026",
  },
  {
    id: "AM-0253",
    productId: "zanahoria",
    quantity: 5,
    status: "Enviada",
    buyer: "Lucía Gómez",
    note: "Hola, ¿tienes 5 kg disponibles para recoger en la finca?",
    date: "15 nov 2026",
  },
];

/** Unidad visible para productos publicados; los existentes usan kg. */
export const unitLabel = (p: Product) =>
  p.unit === "Libra (lb)" ? "lb" : p.unit === "Unidad" ? "unidad" : "kg";
