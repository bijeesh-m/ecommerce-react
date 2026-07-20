import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    products: [],
}
const cartSlice = createSlice({
    name: "cart",
    initialState: initialState,
    reducers: {
        addToCart: (state, action) => {

            const product = action.payload

            const isItem = state.products.find((item) => {
                return item.product.id === product.id
            })

            if (isItem) {
                isItem.quantity += 1
            } else {
                state.products.push({ product: action.payload, quantity: 1, id: Date.now() })
            }

        },

        increaseQuantity: (state, action) => {
            console.log(action.payload);

            state.products = state.products.map((item) => {
                if (item.id === action.payload && item.quantity < 10) {
                    item.quantity += 1
                }

                return item
            })

        },
        decreaseQuantity: (state, action) => {
            state.products = state.products.map((item) => {
                if (item.id === action.payload && item.quantity > 1) {
                    item.quantity -= 1
                }
                return item
            })

        },

        deleteItem: (state, action) => {
            state.products = state.products.filter((item) => item.id !== action.payload)
        }

    }
})

export const { addToCart, increaseQuantity, decreaseQuantity, deleteItem } = cartSlice.actions
export default cartSlice.reducer