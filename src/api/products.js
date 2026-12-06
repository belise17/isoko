import { api } from "./client";

export async function fetchGroceries({ signal } = {}) {
  const { data } = await api.get("/products/category/groceries", { signal });
  return data.products;
}