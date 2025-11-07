import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/api";
import Table from "../design-system/ui/Table";

const n = (v) => Number(v || 0);
const money = (v) => n(v).toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function ProductsPage() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = await api.get("/productos");
      setItems(Array.isArray(data) ? data : data?.content || []);
    })();
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return items;
    return items.filter(p =>
      (p.nombre || "").toLowerCase().includes(term) ||
      (p.sku || p.codigo || p.code || "").toLowerCase().includes(term)
    );
  }, [items, q]);

  const cols = [
    { key: "id", header: "ID", align: "right", className: "col-id", render: (r) => r.id ?? r.productoId ?? "—" },
    { key: "nombre", header: "Nombre" },
    { key: "descripcion", header: "Descripción" },
    { key: "categoria", header: "Categoría", render: (r) => r.categoria?.nombre || r.categoriaNombre || "—" },
    { key: "stock", header: "Stock", align: "right", className: "col-num", render: (r) => n(r.stock ?? r.inventario ?? r.cantidad) },
    { key: "precio", header: "Precio", align: "right", className: "col-num", render: (r) => money(r.precio ?? r.price) },
  ];

  return (
    <div className="page">
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="card__body" style={{ display:"flex", gap:12, alignItems:"center" }}>
          <input className="input" placeholder="Buscar..." value={q} onChange={(e)=>setQ(e.target.value)} />
          <div style={{flex:1}} />
          <Link className="btn btn--primary" to="/productos/nuevo">Nuevo Producto</Link>
        </div>
      </div>

      <div className="card"><div className="card__body">
        <Table columns={cols} data={filtered} />
      </div></div>
    </div>
  );
}

