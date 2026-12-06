import { Check, Plus, ShoppingBasket } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { itemAdded } from "../cart/cartSlice";
import { selectCartItems } from "../cart/cartSlice";
import { formatRwf, toRwf } from "../../components/formatCurrency";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const inCart = cartItems.find((item) => item.id === product.id);
  const outOfStock = product.stock < 1;
  const price = toRwf(product.price);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e9eee7] bg-white shadow-[0_5px_20px_rgba(24,53,35,.035)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(24,53,35,.10)]">
      <div className="relative m-3 flex aspect-[1.25/1] items-center justify-center overflow-hidden rounded-2xl bg-[#f4f6f0] p-5">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
        />
        {product.discountPercentage > 10 && (
          <span className="absolute left-3 top-3 rounded-full bg-[#fff0d7] px-3 py-1 text-[10px] font-black uppercase tracking-wide text-[#a56713]">
            {Math.round(product.discountPercentage)}% off
          </span>
        )}
        {outOfStock && <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-red-600">Out of stock</span>}
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-1">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#8a978d]">{product.category || "Groceries"}</p>
        <h3 className="min-h-[42px] text-sm font-extrabold leading-5 text-[#24372b]">{product.title}</h3>
        <div className="mt-auto pt-4">
          <p className="text-lg font-black tracking-tight text-[#174b35]">{formatRwf(price)}</p>
          <button
            type="button"
            disabled={outOfStock}
            onClick={() => dispatch(itemAdded({
              id: product.id,
              title: product.title,
              price,
              thumbnail: product.thumbnail,
              stock: product.stock,
            }))}
            className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-extrabold transition ${
              outOfStock
                ? "bg-[#edf0eb] text-[#849087]"
                : inCart
                  ? "bg-[#e8f3eb] text-[#174b35] hover:bg-[#dcecdf]"
                  : "bg-[#174b35] text-white hover:bg-[#103b29]"
            }`}
          >
            {inCart ? <Check size={15} /> : <Plus size={15} />}
            {outOfStock ? "Unavailable" : inCart ? `Add another · ${inCart.qty} in basket` : "Add to basket"}
          </button>
        </div>
      </div>
    </article>
  );
}