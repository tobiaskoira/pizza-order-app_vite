import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/user/userSlice";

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