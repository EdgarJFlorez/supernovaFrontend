import { useEffect, useState } from "react";
import { listCategories, createCategory, updateCategory, deleteCategory } from "../services/categories";
import Table from "../design-system/ui/Table";
import Button from "../design-system/ui/Button";
import Modal from "../design-system/ui/Modal";
import Input from "../design-system/ui/Input";

const emptyCat = { nombre:"", descripcion:"" };

export default function CategoriesPage(){
  const [rows,setRows]=useState([]);
  const [open,setOpen]=useState(false);
  const [form,setForm]=useState(emptyCat);
  const [editingId,setEditingId]=useState(null);

  const load = async ()=>{ setRows(await listCategories()||[]); };
  useEffect(()=>{ load(); },[]);

  const cols = [
    { key:"id", header:"ID" },
    { key:"nombre", header:"Nombre" },
    { key:"descripcion", header:"Descripción" },
    { key:"acciones", header:"Acciones", render:(_,r)=>(
      <div style={{display:"flex",gap:8}}>
        <Button onClick={()=>onEdit(r)}>Editar</Button>
        <Button onClick={()=>onDelete(r.id)}>Eliminar</Button>
      </div>
    ) }
  ];

  const onNew = ()=>{ setForm(emptyCat); setEditingId(null); setOpen(true); };
  const onEdit = (r)=>{ setForm({ nombre:r.nombre||"", descripcion:r.descripcion||"" }); setEditingId(r.id); setOpen(true); };
  const onDelete = async (id)=>{ if(!window.confirm("¿Eliminar categoría?"))return; await deleteCategory(id); await load(); };
  const onSubmit = async ()=>{
    if (editingId) await updateCategory(editingId, form);
    else await createCategory(form);
    setOpen(false); await load();
  };

  return (
    <div className="container">
      <div style={{display:"flex",justifyContent:"flex-end",marginBottom:12}}>
        <Button variant="primary" onClick={onNew}>Nueva Categoría</Button>
      </div>
      <Table columns={cols} data={rows}/>
      <Modal open={open} onClose={()=>setOpen(false)} title={editingId?"Editar categoría":"Nueva categoría"}
        footer={<>
          <Button onClick={()=>setOpen(false)}>Cancelar</Button>
          <Button variant="primary" onClick={onSubmit}>{editingId?"Guardar":"Crear"}</Button>
        </>}>
        <div className="flex items-center gap-3" style={{flexWrap:"wrap"}}>
          <div style={{flex:"1 1 48%"}}>
            <label>Nombre</label>
            <Input value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})}/>
          </div>
          <div style={{flex:"1 1 100%"}}>
            <label>Descripción</label>
            <textarea className="input" rows={3} value={form.descripcion}
              onChange={e=>setForm({...form,descripcion:e.target.value})}/>
          </div>
        </div>
      </Modal>
    </div>
  );
}
