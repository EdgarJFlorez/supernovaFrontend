import { api } from "../api/api";
export const listCategories = () => api.get("/categorias").then(r=>r.data);
export const createCategory = (payload) => api.post("/categorias", payload).then(r=>r.data);
export const updateCategory = (id,payload) => api.put(`/categorias/${id}`, payload).then(r=>r.data);
export const deleteCategory = (id) => api.delete(`/categorias/${id}`).then(r=>r.data);
