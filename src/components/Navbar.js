import React from "react";
import { useGlobalContext } from "../context/cartContext";

const Navbar = () => {
  const { amount } = useGlobalContext();

  return (
    <nav>
      <h2>🛒 Cart</h2>

      <div id="nav-cart-item-count">
        {amount}
      </div>
    </nav>
  );
};

export default Navbar;