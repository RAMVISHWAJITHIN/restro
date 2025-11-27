import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/CartSlice";
const VegCard = ({ data }) => {
  const { name, image, price, rating } = data;
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };
  return (
    <>
      <div className="veg-card">
        <img src={image} alt={name} className="veg-img" />
        <p className="veg-card-name">
          <b>{name}</b>
        </p>
        <p className="veg-card-name">{price}</p>
        <p className="veg-card-name">rating-{rating}</p>
        <button className="add-cart" onClick={() => handleAddToCart(data)}>
          {" "}
          add to cart
        </button>
      </div>
    </>
  );
};

export default VegCard;
