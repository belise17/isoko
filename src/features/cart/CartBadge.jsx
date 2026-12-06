import { useDispatch, useSelector } from "react-redux";
import { selectCartCount } from "./cartSlice";
import { cartOpened } from "../ui/uiSlice";

export default function CartBadge() {
  const count = useSelector(selectCartCount);
  const dispatch = useDispatch();
  return (
    <button onClick={() => dispatch(cartOpened())} aria-label={`Open cart, ${count} items`} className="rounded-full bg-[#174b35] px-4 py-2 text-sm font-bold text-white">
      Basket ({count})
    </button>
  );
}