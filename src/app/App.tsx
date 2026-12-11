import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StoreProvider } from "./Store";
import Home from "../modules/home/Home";
import Register from "../modules/auth/Register";
import Login from "../modules/auth/Login";
import Results from "../modules/search/Results";
import ProductDetail from "../modules/product/ProductDetail";
import Purchase from "../modules/purchase/Purchase";
import Orders from "../modules/orders/Orders";
import Dashboard from "../modules/producer/Dashboard";
import Requests from "../modules/producer/Requests";
import { Profile, Contact, OrderDetail } from "../modules/extra/Extras";
import Publish from "../modules/producer/Publish";
// Cada ruta carga un módulo independiente para facilitar el mantenimiento.
export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registro" element={<Register />} />
          <Route path="/ingresar" element={<Login />} />
          <Route path="/resultados" element={<Results />} />
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="/solicitar/:id" element={<Purchase />} />
          <Route path="/pedidos" element={<Orders />} />
          <Route path="/productor" element={<Dashboard />} />
          <Route path="/solicitudes" element={<Requests />} />
          <Route path="/perfil" element={<Profile />} />
          <Route path="/contacto/:id" element={<Contact />} />
          <Route path="/pedido/:id" element={<OrderDetail />} />
          <Route path="/publicar" element={<Publish />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
