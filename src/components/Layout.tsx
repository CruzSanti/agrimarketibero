import {
  ArrowLeft,
  Ellipsis,
  House,
  Search,
  ShoppingBag,
  UserRound,
} from "./Icons";
import { NavLink, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useStore } from "../app/Store";
export function Header({ title }: { title: string }) {
  const navigate = useNavigate();
  return (
    <header className="header">
      <button
        className="icon-btn"
        aria-label="Volver"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft />
      </button>
      <h2>{title}</h2>
      <button
        className="icon-btn"
        aria-label="Ir al inicio"
        onClick={() => navigate("/")}
      >
        <Ellipsis />
      </button>
    </header>
  );
}
export function BottomNav() {
  const { user } = useStore();
  const items = [
    ["/", "Inicio", House],
    ["/resultados", "Buscar", Search],
    ["/pedidos", "Pedidos", ShoppingBag],
    [
      user?.role === "Productor" ? "/productor" : "/perfil",
      "Perfil",
      UserRound,
    ],
  ] as const;
  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      {items.map(([path, label, Icon]) => (
        <NavLink
          key={label}
          to={path}
          end={path === "/"}
          className={({ isActive }) => (isActive ? "current" : "")}
        >
          <Icon size={23} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
export function Page({
  title,
  children,
  nav = true,
}: {
  title: string;
  children: ReactNode;
  nav?: boolean;
}) {
  return (
    <div className="app">
      <Header title={title} />
      <main className="content">{children}</main>
      {nav && <BottomNav />}
    </div>
  );
}
export function Button({
  children,
  onClick,
  variant = "",
  disabled = false,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      className={"btn " + variant}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </button>
  );
}
