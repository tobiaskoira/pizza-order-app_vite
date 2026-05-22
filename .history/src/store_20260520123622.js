import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/user/userSlice";
impo

const store = configureStore({
  reducer: {
     user: userReducer,
    cart: cartReducer,
    orders: ordersReducer,
    pizzas: pizzasReducer,
    toppings: toppingsReducer,
    status: statusReducer,
    },
});

export default store;