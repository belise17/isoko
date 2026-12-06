import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { itemRemoved, quantityChanged } from "./cartSlice";
import { formatRwf } from "../../components/formatCurrency";

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  return (
    <article className="flex gap-3 border-b border-[#edf0eb] py-4 last:border-0">
      <div className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-[#f3f5ef] p-2">
        <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain mix-blend-multiply" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-extrabold leading-5 text-[#24372b]">{item.title}</h3>
          <button onClick={() => dispatch(itemRemoved(item.id))} aria-label={`Remove ${item.title}`} className="rounded-lg p-1.5 text-[#9aa49b] hover:bg-red-50 hover:text-red-600"><Trash2 size={16} /></button>
        </div>
        <p className="mt-1 text-sm font-black text-[#174b35]">{formatRwf(item.price * item.qty)}</p>
        <div className="mt-2 inline-flex items-center gap-3 rounded-lg border border-[#e4eae1] px-2 py-1">
          <button onClick={() => dispatch(quantityChanged({ id: item.id, qty: item.qty - 1 }))} aria-label={`Decrease ${item.title} quantity`} className="p-1 text-[#31513c]"><Minus size={13} /></button>
          <span className="min-w-4 text-center text-xs font-black">{item.qty}</span>
          <button disabled={item.qty >= item.stock} onClick={() => dispatch(quantityChanged({ id: item.id, qty: item.qty + 1 }))} aria-label={`Increase ${item.title} quantity`} className="p-1 text-[#31513c]"><Plus size={13} /></button>
        </div>
        <p className="mt-1 text-[10px] text-[#8b978e]">{item.stock - item.qty} available in stock</p>
      </div>
    </article>
  );
}