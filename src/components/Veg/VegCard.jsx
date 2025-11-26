import React from "react";

const VegCard = ({ data }) => {
  const { name, image, price, rating } = data;
  return (
    <>
      <div className="veg-card">
        <img src={image} alt={name} className="veg-img" />
        <p className="veg-card-name">
          <b>{name}</b>
        </p>
        <p className="veg-card-name">{price}</p>
        <p className="veg-card-name">rating-{rating}</p>
        <button className="add-cart"> add to cart</button>
      </div>
    </>
  );
};

export default VegCard;
