import
const intialState={
  items: [],

};  

const cartSlice = createSlice({
  name: "cart",
  initialState,
    reducers: {
        addItem: (state, action) => {
            state.items.push(action.payload);
        }
    },
});