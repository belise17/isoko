import { useQuery } from "@tanstack/react-query";
import { fetchGroceries } from "../../api/products";

export function useProducts() {
  return useQuery({
    queryKey: ["products", "groceries"],
    queryFn: ({ signal }) => fetchGroceries({ signal }),
    staleTime: 5 * 60 * 1000,
  });
}