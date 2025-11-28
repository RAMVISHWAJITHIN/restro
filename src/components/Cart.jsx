import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increaseQty, decreaseQty } from "../redux/CartSlice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <h3>No items added yet.</h3>
      ) : (
        cartItems.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "15px",
            }}
          >
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button onClick={() => dispatch(decreaseQty(item._id))}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(increaseQty(item._id))}>+</button>
            </div>

            <button
              onClick={() => dispatch(removeFromCart(item._id))}
              style={{
                marginTop: "8px",
                background: "red",
                color: "#fff",
                padding: "5px",
              }}
            >
              Remove
            </button>
          </div>
        ))
      )}

      {cartItems.length > 0 && <h2>Total: ₹{totalAmount}</h2>}
    </div>
  );
};

export default Cart;
