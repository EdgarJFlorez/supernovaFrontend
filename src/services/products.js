import { api } from "../api/api";

// Intenta enviar primero como categoriaId; si falla, como { categoria: { id } }
async function dualPost(url, body) {
  const first = { ...body };
  if (first.categoriaId) delete first.categoria; // por si viene populado
  try { return await api.post(url, first); } catch (e1) {
    const second = { ...body, categoria: body.categoriaId ? { id: body.categoriaId } : undefined };
    delete second.categoriaId;
    return api.post(url, second); // si falla, dejará ver el error real
  }
}
async function dualPut(url, body) {
  const first = { ...body }; if (first.categoriaId) delete first.categoria;
  try { return await api.put(url, first); } catch (e1) {
    const second = { ...body, categoria: body.categoriaId ? { id: body.categoriaId } : undefined };
    delete second.categoriaId;
    return api.put(url, second);
  }
}

export const listProducts = (params) => api.get("/productos", { params }).then(r=>r.data);
export const getProduct   = (id) => api.get(`/productos/${id}`).then(r=>r.data);
export const createProduct= (payload) => dualPost("/productos", payload).then(r=>r.data);
export const updateProduct= (id,payload) => dualPut(`/productos/${id}`, payload).then(r=>r.data);
export const deleteProduct= (id) => api.delete(`/productos/${id}`).then(r=>r.data);
