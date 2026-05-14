const reducer = (state, action) => {
  switch (action.type) {
    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
      };

    case "REMOVE_ITEM":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.id !== action.payload
        ),
      };

    case "INCREASE":
      const increasedCart = state.cart.map((item) => {
        if (item.id === action.payload) {
          return {
            ...item,
            amount: item.amount + 1,
          };
        }
        return item;
      });

      return {
        ...state,
        cart: increasedCart,
      };

    case "DECREASE":
      const decreasedCart = state.cart
        .map((item) => {
          if (item.id === action.payload) {
            return {
              ...item,
              amount: item.amount - 1,
            };
          }
          return item;
        })
        .filter((item) => item.amount > 0);

      return {
        ...state,
        cart: decreasedCart,
      };

    case "GET_TOTALS":
      let { total, amount } = state.cart.reduce(
        (cartTotal, cartItem) => {
          const { price, amount } = cartItem;

          cartTotal.total += price * amount;
          cartTotal.amount += amount;

          return cartTotal;
        },
        {
          total: 0,
          amount: 0,
        }
      );

      return {
        ...state,
        total,
        amount,
      };

    default:
      return state;
  }
};

export default reducer;