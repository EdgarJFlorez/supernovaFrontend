import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const ok = await login({ email, password });
      if (ok) navigate("/dashboard", { replace: true });
    } catch (e2) {
      setErr(e2.message || "Error de autenticación");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background:"#0a1427" }}>
      <form onSubmit={onSubmit} className="card" style={{ width: 380 }}>
        <div className="card__body">
          <div className="brand">
            <img src="/logo.png" alt="SUPERNOVA" />
            <div>
              <div className="title">SUPERNOVA TECHNOLOGY</div>
              <div className="subtitle">Sistema de Inventario</div>
            </div>
          </div>

          {err && <div className="badge badge--warn" style={{ marginBottom: 10 }}>{err}</div>}

          <input
            className="input"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div style={{ height: 10 }} />
          <input
            className="input"
            placeholder="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div style={{ height: 14 }} />
          <button className="btn btn--primary" style={{ width: "100%" }}>Entrar</button>
        </div>
      </form>
    </div>
  );
}
