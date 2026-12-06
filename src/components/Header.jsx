import { ShoppingBag, Store } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { selectCartCount } from "../features/cart/cartSlice";
import { cartOpened } from "../features/ui/uiSlice";

export default function Header() {
  const dispatch = useDispatch();
  const count = useSelector(selectCartCount);

  return (
    <header className="sticky top-0 z-30 border-b border-[#e8ede6] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Isoko home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#174b35] text-white">
            <Store size={23} />
          </span>
          <span>
            <span className="block text-xl font-black tracking-tight text-[#173d2c]">isoko<span className="text-[#e5a33a]">.</span></span>
            <span className="block text-[10px] font-bold uppercase tracking-[.2em] text-[#839087]">Rwanda's online market</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-[#526157] md:flex">
          <a href="#products" className="transition hover:text-[#174b35]">Shop</a>
          <a href="#about" className="transition hover:text-[#174b35]">About Isoko</a>
        </nav>

        <button
          type="button"
          onClick={() => dispatch(cartOpened())}
          className="relative inline-flex items-center gap-2 rounded-full bg-[#174b35] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#103b29]"
          aria-label={`Open cart, ${count} items`}
        >
          <ShoppingBag size={18} />
          <span className="hidden sm:inline">My basket</span>
          <span className="grid min-h-6 min-w-6 place-items-center rounded-full bg-[#f1b84d] px-1 text-xs font-black text-[#173d2c]">{count}</span>
        </button>
      </div>
    </header>
  );
}