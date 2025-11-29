import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload; // item = { _id: 1, name: "Pizza", price: 200 }
      const existingItem = state.cartItems.find((i) => i._id === item._id);
      if (existingItem) {
        existingItem.quantity += 1; // If already exists just increase qty
      } else {
        state.cartItems.push({ ...item, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((i) => i._id !== action.payload);
    },
    increaseQty: (state, action) => {
      const item = state.cartItems.find((i) => i._id === action.payload);
      if (item) item.quantity += 1;
    },
    decreaseQty: (state, action) => {
      const item = state.cartItems.find((i) => i._id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else {
        // if qty will become 0, remove the item
        state.cartItems = state.cartItems.filter(
          (i) => i._id !== action.payload
        );
      }
    },
  },
});

export const { addToCart, removeFromCart, increaseQty, decreaseQty } =
  CartSlice.actions;
export default CartSlice.reducer;

// const initialState = {
//   wishlist: [],
// };

// toggleWishlist(state, action) {
//   const item = action.payload;
//   const existingItem = state.wishlist.find((i) => i._id === item._id);

//   if (existingItem) {
//     state.wishlist = state.wishlist.filter((i) => i._id !== item._id);
//   } else {
//     state.wishlist.push({ ...item });
//   }
// }
// for reset or clearing cart
// clearCart(state,action){
//   state.wishlist=wishlist;
// }
// or
// clearCart(state) {
//   return initialState;   // resets complete slice
// }

// -------
// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   user: null,     // user details (name, email, role...)
//   token: null,    // JWT token
//   isLoggedIn: false,
// };

// const AuthSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     loginSuccess(state, action) {
//       state.user = action.payload.user;
//       state.token = action.payload.token;
//       state.isLoggedIn = true;
//     },
//     logout(state) {
//       state.user = null;
//       state.token = null;
//       state.isLoggedIn = false;
//     },
//   },
// });

// export const { loginSuccess, logout } = AuthSlice.actions;
// export default AuthSlice.reducer;
