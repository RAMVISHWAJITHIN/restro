import { createSlice } from "@reduxjs/toolkit";
import React from "react";

const initialState = {
  cartItems: [],
};
const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.cartItems.find(
        (item) => item._id === action.payload._id
      );
      if (!existingItem) {
        state.cartItems.push(action.payload);
      }
    },
  },
});

export const { addToCart } = CartSlice.actions;
export default CartSlice.reducer;
