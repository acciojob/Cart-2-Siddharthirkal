import React from "react";
import CartItem from "./CartItem";
import { useGlobalContext } from "../context/cartContext";

const CartContainer = () => {
  const {
    cart,
    total,
    clearCart,
  } = useGlobalContext();

  if (cart.length === 0) {
    return (
      <section>
        <h2>
          Cart is currently empty
        </h2>
      </section>
    );
  }

  return (
    <section>
      <div id="cart-items-list">
        {cart.map((item) => {
          return (
            <CartItem
              key={item.id}
              {...item}
            />
          );
        })}
      </div>

      <h3 id="cart-total-amount">
        Total: ₹{total}
      </h3>

      <button
        id="clear-all-cart"
        onClick={clearCart}
      >
        Clear Cart
      </button>
    </section>
  );
};

export default CartContainer;