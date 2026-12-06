import { useState } from "react";
import { Tag, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  cartCleared,
  couponRemoved,
  couponSubmitted,
  selectCoupon,
  selectCouponError,
  selectDiscount,
  selectDeliveryFee,
  selectSubtotal,
  selectTotal,
} from "./cartSlice";
import { cartClosed } from "../ui/uiSlice";
import { formatRwf } from "../../components/formatCurrency";

export default function CartSummary() {
  const [code, setCode] = useState("");
  const dispatch = useDispatch();
  const coupon = useSelector(selectCoupon);
  const couponError = useSelector(selectCouponError);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const delivery = useSelector(selectDeliveryFee);
  const total = useSelector(selectTotal);

  function submitCoupon(event) {
    event.preventDefault();
    dispatch(couponSubmitted(code));
  }

  function checkout() {
    window.alert(`Demo checkout complete! Your order total is ${formatRwf(total)}.`);
    dispatch(cartCleared());
    dispatch(cartClosed());
  }

  return (
    <div className="border-t border-[#e8ede6] bg-[#fbfcf9] p-5">
      <form onSubmit={submitCoupon} className="mb-4">
        <label htmlFor="coupon" className="mb-2 block text-xs font-extrabold text-[#405347]">Have a coupon?</label>
        {coupon ? (
          <div className="flex items-center justify-between rounded-xl border border-[#cfe3d2] bg-[#edf7ee] px-3 py-3 text-sm font-bold text-[#174b35]">
            <span className="flex items-center gap-2"><Tag size={15} /> {coupon} applied</span>
            <button type="button" onClick={() => dispatch(couponRemoved())} aria-label="Remove coupon"><X size={16} /></button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input id="coupon" value={code} onChange={(event) => setCode(event.target.value)} placeholder="Enter code" className="min-w-0 flex-1 rounded-xl border border-[#dfe6dc] bg-white px-3 py-3 text-sm outline-none focus:border-[#4d8a60]" />
            <button type="submit" className="rounded-xl bg-[#e9b34f] px-4 text-xs font-black text-[#24372b] hover:bg-[#dfa63e]">Apply</button>
          </div>
        )}
        {couponError && <p role="alert" className="mt-2 text-xs font-semibold text-red-600">{couponError}</p>}
        {!coupon && <p className="mt-2 text-[10px] leading-4 text-[#8a968d]">Try MURAKOZE10 or ISOKO20.</p>}
      </form>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-[#718076]"><span>Subtotal</span><span className="font-semibold text-[#34483a]">{formatRwf(subtotal)}</span></div>
        <div className="flex justify-between text-[#718076]"><span>Discount</span><span className="font-semibold text-[#23804a]">− {formatRwf(discount)}</span></div>
        <div className="flex justify-between text-[#718076]"><span>Delivery</span><span className="font-semibold text-[#34483a]">{delivery === 0 ? "FREE" : formatRwf(delivery)}</span></div>
      </div>
      <div className="my-4 border-t border-dashed border-[#dce4d9]" />
      <div className="flex items-end justify-between">
        <div><p className="text-xs font-bold text-[#738076]">Total to pay</p><p className="mt-1 text-2xl font-black tracking-tight text-[#174b35]">{formatRwf(total)}</p></div>
        <span className="pb-1 text-[10px] font-bold uppercase tracking-wider text-[#9aa49b]">RWF</span>
      </div>
      <button disabled={subtotal === 0} onClick={checkout} className="mt-5 w-full rounded-xl bg-[#174b35] px-4 py-4 text-sm font-black text-white shadow-lg shadow-[#174b35]/10 transition hover:bg-[#103b29]">Checkout · {formatRwf(total)}</button>
      <button onClick={() => dispatch(cartCleared())} disabled={subtotal === 0} className="mt-3 w-full rounded-xl py-2 text-xs font-bold text-[#9a5b4b] hover:bg-red-50">Clear cart</button>
      <p className="mt-2 text-center text-[10px] leading-4 text-[#9aa49b]">Demo checkout only — no real payment is collected.</p>
    </div>
  );
}