import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { HiOutlineShoppingCart } from "react-icons/hi2";
import lunch from "../assets/lunch.png";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate();
  const totalItems = useSelector((state) =>
    state.cart.cartItems.reduce((acc, item) => acc + item.quantity, 0)
  );
  return (
    <>
      <div className="container">
        <div className="food-logo">
          <img
            src={lunch}
            alt="logo"
            width={60}
            height={50}
            className="lunch-logo"
            onClick={() => navigate("/")}
          />
        </div>
        <div className="nav">
          <select className="select1" defaultValue="">
            <option value="" disabled>
              Menu
            </option>
            <option value="veg">Veg</option>
            <option value="nonveg">Non-veg</option>
          </select>

          <Link to="/specials" className="nav-link">
            Specials
          </Link>
          <Link to="/cart" className="nav-link">
            <HiOutlineShoppingCart size={24} className="cart" />
            Cart ({totalItems})
          </Link>

          <Link to="/login" className="nav-link">
            Login
          </Link>
          <Link to="/signin" className="nav-link">
            new user
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
