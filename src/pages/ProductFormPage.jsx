import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";

export default function ProductFormPage() {
  const [form, setForm] = useState({ nombre:"", descripcion:"", precio:"", stock:"", sku:"" });
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const payload = {
        nombre: form.nombre,
        descripcion: form.descripcion,
        precio: Number(form.precio),
        stock: Number(form.stock),
        sku: form.sku || undefined
      };
      await api.post("/productos", payload);
      navigate("/productos", { replace: true });
    } catch (e2) {
      setErr(e2?.response?.data?.message || e2.message || "Error al guardar");
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="page">
      <div className="card" style={{ maxWidth: 640, margin:"0 auto" }}>
        <div className="card__body">
          <h2 style={{ marginBottom: 10 }}>Nuevo producto</h2>
          {err && <div className="badge badge--warn" style={{ marginBottom: 10 }}>{err}</div>}

          <form onSubmit={onSubmit}>
            <input className="input" placeholder="Nombre" value={form.nombre} onChange={set("nombre")} required />
            <div style={{ height: 10 }} />
            <input className="input" placeholder="Descripción" value={form.descripcion} onChange={set("descripcion")} />
            <div style={{ height: 10 }} />
            <input className="input" placeholder="SKU (opcional)" value={form.sku} onChange={set("sku")} />
            <div style={{ height: 10 }} />
            <input className="input" placeholder="Precio" type="number" step="0.01" value={form.precio} onChange={set("precio")} required />
            <div style={{ height: 10 }} />
            <input className="input" placeholder="Stock" type="number" value={form.stock} onChange={set("stock")} required />
            <div style={{ height: 14 }} />
            <button className="btn btn--primary">Guardar</button>
          </form>
        </div>
      </div>
    </div>
  );
}
