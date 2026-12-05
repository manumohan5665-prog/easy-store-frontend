import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: { items: [] },
    reducers: {
        addToCart(state, action) {
            const { _id, name, price, image } = action.payload;
            const existing = state.items.find((item) => item._id === _id);

            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ _id, name, price, image, quantity: 1 });
            }
        },
        setQuantity(state, action) {
            const { id, quantity } = action.payload;
            const item = state.items.find((item) => item._id === id);

            if (item && Number.isSafeInteger(quantity) && quantity >= 1) {
                item.quantity = quantity;
            }
        },
        removeFromCart(state, action) {
            state.items = state.items.filter((item) => item._id !== action.payload);
        },
        clearCart(state) {
            state.items = [];
        },
        clearCart(state) {
            state.items = [];
        },
    },
});

export const { addToCart, setQuantity, removeFromCart, clearCart } =
    cartSlice.actions;
export default cartSlice.reducer;