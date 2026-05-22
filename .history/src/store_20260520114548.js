import { configureStore } from "@reduxjs/toolkit";
import

const store = configureStore({
  reducer: {
     user: userReducer,},
});