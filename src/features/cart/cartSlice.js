import { createSelector, createSlice } from "@reduxjs/toolkit";

const COUPONS = {
  MURAKOZE10: 0.1,
  ISOKO20: 0.2,
};

const initialState = {
  items: [],
  coupon: null,
  couponError: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    itemAdded(state, action) {
      const { id, title, price, thumbnail, stock } = action.payload;
      const safeStock = Math.max(0, Number(stock) || 0);
      if (safeStock < 1) return;

      const existing = state.items.find((item) => item.id === id);
      if (existing) {
        if (existing.qty < existing.stock) existing.qty += 1;
      } else {
        state.items.push({
          id,
          title,
          price: Number(price) || 0,
          thumbnail,
          stock: safeStock,
          qty: 1,
        });
      }
    },
    quantityChanged(state, action) {
      const { id, qty } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (!item) return;
      const nextQty = Number(qty);
      if (!Number.isFinite(nextQty) || nextQty <= 0) {
        state.items = state.items.filter((entry) => entry.id !== id);
      } else {
        item.qty = Math.min(Math.floor(nextQty), item.stock);
      }
    },
    itemRemoved(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    couponSubmitted(state, action) {
      const code = String(action.payload || "").trim().toUpperCase();
      if (COUPONS[code]) {
        state.coupon = code;
        state.couponError = null;
      } else {
        state.couponError = code
          ? `"${code}" is not a valid coupon.`
          : "Enter a coupon code.";
      }
    },
    couponRemoved(state) {
      state.coupon = null;
      state.couponError = null;
    },
    couponErrorCleared(state) {
      state.couponError = null;
    },
    cartCleared() {
      return initialState;
    },
  },
});

export const {
  itemAdded,
  quantityChanged,
  itemRemoved,
  couponSubmitted,
  couponRemoved,
  couponErrorCleared,
  cartCleared,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state) => state.cart.items;
export const selectCoupon = (state) => state.cart.coupon;
export const selectCouponError = (state) => state.cart.couponError;

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((total, item) => total + item.qty, 0)
);

export const selectSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((total, item) => total + item.price * item.qty, 0)
);

export const selectDiscount = createSelector(
  [selectSubtotal, selectCoupon],
  (subtotal, coupon) => Math.round(subtotal * (COUPONS[coupon] || 0))
);

export const selectDeliveryFee = createSelector(
  [selectSubtotal],
  (subtotal) => (subtotal === 0 || subtotal >= 50000 ? 0 : 2500)
);

export const selectTotal = createSelector(
  [selectSubtotal, selectDiscount, selectDeliveryFee],
  (subtotal, discount, delivery) => Math.max(0, subtotal - discount + delivery)
);