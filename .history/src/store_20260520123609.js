import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/user/userSlice";

const store = configureStore({
  reducer: {
     user: userReducer,
    cart: cartReducer,
    orders: ordersReducer,
    pizzas: pizzasReducer,
    },
});

export default store;