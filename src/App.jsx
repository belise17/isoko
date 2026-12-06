import { ArrowDown, ArrowRight, Leaf, ShieldCheck, Truck } from "lucide-react";
import Header from "./components/Header";
import ProductGrid from "./features/products/ProductGrid";
import CartDrawer from "./features/cart/CartDrawer";
import isokoImage from "./isoko.avif"; 

export default function App() {
  return (
    <div className="min-h-screen bg-[#f7f8f4]">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-[#123d2b] text-white">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[.18em] text-[#f2c46e]"><Leaf size={13} /> Made for everyday living</span>
              <h1 className="mt-7 max-w-2xl text-5xl font-black leading-[1.04] tracking-[-.045em] sm:text-6xl lg:text-7xl">Good things.<br /><span className="text-[#edbd62]">Right to you.</span></h1>
              <p className="mt-6 max-w-lg text-sm leading-7 text-white/70 sm:text-base">Discover everyday essentials in one simple market. Browse, add to your basket, and enjoy a smoother way to shop.</p>
              <a href="#products" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#edbd62] px-6 py-4 text-sm font-black text-[#193c2b] transition hover:bg-[#f5ca7a]">Explore the market <ArrowRight size={17} /></a>
              <div className="mt-10 flex flex-wrap gap-6 text-xs font-semibold text-white/65">
                <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-[#edbd62]" /> Simple & secure demo</span>
                <span className="flex items-center gap-2"><Truck size={16} className="text-[#edbd62]" /> Delivery options</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-8 rounded-full bg-[#e6b75f]/20 blur-3xl" />
              <img src={isokoImage} alt="isoko" className="relative z-0 rounded-3xl shadow-2xl" />
              <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white p-4 text-[#193c2b] shadow-xl sm:-left-8">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#87948a]">Your local market</p>
                <p className="mt-1 text-lg font-black">Fresh finds daily <span className="text-[#d89e3c]">✦</span></p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-5 right-6 hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-white/40 lg:flex">Scroll to discover <ArrowDown size={13} /></div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductGrid />
          <section id="about" className="mb-16 grid gap-4 rounded-3xl bg-[#edf2e9] p-6 sm:grid-cols-3 sm:p-8">
            <div><Leaf className="mb-3 text-[#39734c]" /><h3 className="font-black text-[#21422e]">Thoughtful choices</h3><p className="mt-2 text-xs leading-5 text-[#748176]">A simple place to discover useful everyday products.</p></div>
            <div><Truck className="mb-3 text-[#39734c]" /><h3 className="font-black text-[#21422e]">Easy basket</h3><p className="mt-2 text-xs leading-5 text-[#748176]">Update quantities and review your order in one place.</p></div>
            <div><ShieldCheck className="mb-3 text-[#39734c]" /><h3 className="font-black text-[#21422e]">Built with care</h3><p className="mt-2 text-xs leading-5 text-[#748176]">Your cart is saved locally in this browser for the demo.</p></div>
          </section>
        </div>
      </main>
      <footer className="border-t border-[#e8ede6] bg-white py-7 text-center text-xs text-[#849087]">
        <p><span className="font-black text-[#174b35]">isoko.</span> · Rwanda's online market</p>
        <p className="mt-1">Built with React, Redux Toolkit & TanStack Query · Demo project</p>
      </footer>
      <CartDrawer />
    </div>
  );
}2