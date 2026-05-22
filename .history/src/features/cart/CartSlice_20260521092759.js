import { createSlice } from "@reduxjs/toolkit";
const initialState={
  cart: [
  
  ],

};  

const cartSlice = createSlice({
  name: "cart",
  initialState,
    reducers: {
        addItem: (state, action) => {
            state.cart.push(action.payload);
        },
        deleteItem: (state, action) => {
            state.cart = state.cart.filter((item) => item.pizzaId !== action.payload);
        },
        increaseItemQuantity: (state, action) => {
            const item = state.cart.find((item) => item.pizzaId === action.payload);
            if (item) {
                item.quantity += 1;
                item.totalPrice = item.quantity * item.unitPrice;
            }
        },
        decreaseItemQuantity: (state, action) => {
            const item = state.cart.find((item) => item.pizzaId === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
                item.totalPrice = item.quantity * item.unitPrice;
            }
            if(item.quantity === 0)cartSlice.caseReducers.deleteItem(state, { payload: action.payload });
        },
         clearCart: (state) => {
            state.cart = [];
        },
        getCurrentQuantityById: (state) => (pizzaId) => {
            const item = state.cart.find((item) => item.pizzaId === pizzaId);
            return item ? item.quantity : 0;
        }
    },
});

export const { addItem, deleteItem, increaseItemQuantity, decreaseItemQuantity, clearCart, getCurrentQuantityById } = cartSlice.actions;
export default cartSlice.reducer;