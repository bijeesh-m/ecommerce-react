import { createSlice } from "@reduxjs/toolkit";



const initialState = {
    data: [],
    loading: true,
}

const productSlice = createSlice({
    name: "products",
    initialState: initialState,
    reducers: {
        addProducts: ((state, action) => {
            state.data = action.payload;
            state.loading = false;
        }),
        deleteProduct: ((state, action) => {
            console.log(action.payload);
            state.data = state.data.filter((product) => product.id !== action.payload)
        })
    }
})


export const { addProducts, deleteProduct } = productSlice.actions;
export default productSlice.reducer
