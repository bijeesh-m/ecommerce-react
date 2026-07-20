import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";
import productReducer from "../features/products/productSlice";
import cartReducer from "../features/cart/cartSlice";



const store = configureStore({
    reducer: {
        counter: counterReducer,
        products: productReducer,
        cart: cartReducer
    }
})


export default store;