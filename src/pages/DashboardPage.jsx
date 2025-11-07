import { useEffect, useMemo, useState } from "react";
import { api } from "../api/api";
import Table from "../design-system/ui/Table";

const n = (v) => Number(v || 0);
const money = (v) => n(v).toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function DashboardPage() {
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

  const totalProductos = items.length;
  const valorInventario = items.reduce((acc, p) => acc + n(p.precio ?? p.price) * n(p.stock ?? p.inventario ?? p.cantidad), 0);
  const cols = [
    { key: "nombre", header: "Nombre" },
    {
      key: "sku",
      header: "SKU",
      className: "col-sku",
      render: (r) => r.sku || r.codigo || r.code || "—",
    },
    {
      key: "categoria",
      header: "Categoría",
      render: (r) => r.categoria?.nombre || r.categoriaNombre || "—",
    },
    {
      key: "inventario",
      header: "Inventario",
      align: "right",
      className: "col-num",
      render: (r) => n(r.stock ?? r.inventario ?? r.cantidad),
    },
    {
      key: "estado",
      header: "Estado",
      align: "center",
      className: "col-num",
      render: (r) => {
        const st = n(r.stock ?? r.inventario ?? r.cantidad);
        const low = st <= 5;
        return <span className={`badge ${low ? "badge--warn" : "badge--ok"}`}>{low ? "Bajo stock" : "En stock"}</span>;
      },
    },
  ];

  return (
    <div className="page">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 16 }}>
        <div className="card"><div className="card__body">
          <div style={{ opacity:.7, fontSize:12 }}>TOTAL DE PRODUCTOS</div>
          <div style={{ fontSize:28, fontWeight:800 }}>{totalProductos}</div>
        </div></div>

        <div className="card"><div className="card__body">
          <div style={{ opacity:.7, fontSize:12 }}>VALOR DE INVENTARIO</div>
          <div style={{ fontSize:28, fontWeight:800 }}>{money(valorInventario)}</div>
        </div></div>

        <div className="card"><div className="card__body">
          <div style={{ opacity:.7, fontSize:12 }}>PRODUCTOS VENDIDOS</div>
          <div style={{ fontSize:28, fontWeight:800 }}>0</div>
        </div></div>
      </div>

      <div className="card" style={{ marginBottom: 12 }}>
        <div className="card__body">
          <input className="input" placeholder="Buscar por nombre o SKU..." value={q} onChange={e=>setQ(e.target.value)} />
        </div>
      </div>

      <div className="card"><div className="card__body">
        <Table columns={cols} data={filtered} />
      </div></div>
    </div>
  );
}
