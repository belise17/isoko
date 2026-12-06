import { useEffect, useRef } from "react";
import { ArrowLeft, ShoppingBag, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { selectCartItems } from "./cartSlice";
import { cartClosed } from "../ui/uiSlice";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

export default function CartDrawer() {
  const isOpen = useSelector((state) => state.ui.cartOpen);
  const items = useSelector(selectCartItems);
  const dispatch = useDispatch();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") dispatch(cartClosed());
      if (event.key === "Tab") {
        const drawer = document.getElementById("isoko-cart-drawer");
        const focusable = drawer?.querySelectorAll('button:not(:disabled), input:not(:disabled), a[href]');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, dispatch]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button aria-label="Close cart overlay" onClick={() => dispatch(cartClosed())} className="absolute inset-0 h-full w-full cursor-default bg-[#102319]/50 backdrop-blur-[2px]" />
      <aside
        id="isoko-cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#e8ede6] px-5 py-5">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[.2em] text-[#b47b25]">Your selection</p>
            <h2 id="cart-title" className="mt-1 text-xl font-black text-[#193c2b]">My basket <span className="text-[#91a095]">({items.length})</span></h2>
          </div>
          <button ref={closeButtonRef} onClick={() => dispatch(cartClosed())} aria-label="Close cart" className="rounded-full bg-[#f1f4ef] p-2.5 text-[#405347] hover:bg-[#e6ece3]"><X size={19} /></button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-[#eff5ed] text-[#4b7858]"><ShoppingBag size={34} /></span>
            <h3 className="mt-5 text-lg font-black text-[#203d2b]">Your basket is empty</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-[#7c897f]">Looks like you haven't added anything yet. Explore the market and find something you love.</p>
            <button onClick={() => dispatch(cartClosed())} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#174b35] px-5 py-3 text-sm font-bold text-white"><ArrowLeft size={16} /> Continue shopping</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              {items.map((item) => <CartItem key={item.id} item={item} />)}
            </div>
            <CartSummary />
          </>
        )}
      </aside>
    </div>
  );
}