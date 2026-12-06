import { RefreshCw, ShoppingBasket } from "lucide-react";
import { useProducts } from "./useProducts";
import ProductCard from "./ProductCard";

function ProductSkeleton() {
  return (
    <div className="animate-pulse rounded-[22px] border border-[#e9eee7] bg-white p-3">
      <div className="aspect-[1.25/1] rounded-2xl bg-[#edf1e9]" />
      <div className="mt-5 h-3 w-1/3 rounded bg-[#edf1e9]" />
      <div className="mt-3 h-4 w-4/5 rounded bg-[#edf1e9]" />
      <div className="mt-5 h-5 w-1/2 rounded bg-[#edf1e9]" />
      <div className="mt-4 h-10 rounded-xl bg-[#edf1e9]" />
    </div>
  );
}

export default function ProductGrid() {
  const { data: products = [], isPending, isError, error, refetch, isFetching } = useProducts();

  return (
    <section id="products" className="scroll-mt-28 py-14 sm:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-black uppercase tracking-[.2em] text-[#b47b25]">Fresh picks for you</p>
          <h2 className="text-3xl font-black tracking-tight text-[#193c2b] sm:text-4xl">Shop our market<span className="text-[#e6a83e]">.</span></h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#758178]">Everyday essentials and good things for your home, all in one place.</p>
        </div>
        <button onClick={() => refetch()} disabled={isFetching} className="inline-flex items-center gap-2 rounded-xl border border-[#dce5da] bg-white px-4 py-3 text-xs font-bold text-[#31513c] hover:bg-[#f1f5ef]">
          <RefreshCw size={14} className={isFetching ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {isPending ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => <ProductSkeleton key={index} />)}
        </div>
      ) : isError ? (
        <div className="rounded-3xl border border-red-100 bg-red-50 p-8 text-center">
          <p className="font-bold text-red-800">We couldn't load the market.</p>
          <p className="mt-2 text-sm text-red-700">{error.message}</p>
          <button onClick={() => refetch()} className="mt-5 rounded-xl bg-[#174b35] px-5 py-3 text-sm font-bold text-white">Try again</button>
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center text-[#657368]"><ShoppingBasket className="mx-auto mb-3" /><p>No products found.</p></div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </section>
  );
}