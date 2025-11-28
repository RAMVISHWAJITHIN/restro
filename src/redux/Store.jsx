import { configureStore } from "@reduxjs/toolkit";
import CartSlice from "./CartSlice"; // this is already the reducer

export const store = configureStore({
  reducer: {
    cart: CartSlice, // ❗ use directly, NOT CartSlice.reducer
  },
});
