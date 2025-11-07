import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const linkCls = ({ isActive }) =>
    "px-3 py-2 rounded-md " + (isActive ? "bg-[rgba(255,255,255,.06)]" : "hover:bg-[rgba(255,255,255,.04)]");

  return (
    <nav className="card" style={{ marginBottom: 14, padding: 10, display:"flex", alignItems:"center", gap:14 }}>
      <div className="brand" style={{ marginRight: 10 }}>
        <img src="/logo.png" alt="SUPERNOVA" />
        <div>
          <div className="brand-title">SUPERNOVA TECHNOLOGY</div>
          <div className="brand-sub">Inventario</div>
        </div>
      </div>

      <div style={{ display:"flex", gap:8 }}>
        <NavLink to="/dashboard" className={linkCls}>Dashboard</NavLink>
        <NavLink to="/productos" className={linkCls}>Productos</NavLink>
        <NavLink to="/categorias" className={linkCls}>Categorías</NavLink>
      </div>

      <div style={{ flex:1 }} />
      <button className="btn btn--primary" onClick={logout}>Salir</button>
    </nav>
  );
}
