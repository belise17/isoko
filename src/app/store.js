import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import uiReducer from "../features/ui/uiSlice";

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("isoko-cart"));
    if (saved && Array.isArray(saved.items)) return saved;
  } catch {
    // Ignore invalid or unavailable localStorage data.
  }
  return undefined;
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
  },
  preloadedState: {
    cart: loadCart(),
  },
});

store.subscribe(() => {
  try {
    localStorage.setItem("isoko-cart", JSON.stringify(store.getState().cart));
  } catch {
    // The app remains usable if browser storage is unavailable.
  }
});