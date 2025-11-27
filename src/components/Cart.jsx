import React from "react";
import { useSelector } from "react-redux";
const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);

  return (
    <>
      <div>
        <div>
          {cartItems.map((i) => (
            <div>{i.name}</div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Cart;
