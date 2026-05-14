import React from "react";
import { useGlobalContext } from "../context/cartContext";

const CartItem = ({ id, title, price, amount }) => {
  const {
    removeItem,
    increase,
    decrease,
  } = useGlobalContext();

  return (
    <article>
      <h4>{title}</h4>

      <p id={`cart-item-price-${id}`}>
        ₹{price}
      </p>

      <div>
        <button
          id={`increment-btn-${id}`}
          onClick={() => increase(id)}
        >
          +
        </button>

        <span id={`cart-amount-${id}`}>
          {amount}
        </span>

        <button
          id={`decrement-btn-${id}`}
          onClick={() => decrease(id)}
        >
          -
        </button>
      </div>

      <button onClick={() => removeItem(id)}>
        Remove
      </button>
    </article>
  );
};

export default CartItem;