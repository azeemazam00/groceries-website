import { createSlice } from '@reduxjs/toolkit';

export const productsSlice = createSlice({
  name: 'products',
  initialState: [],
  reducers: {
    setProducts: (state, action) => action.payload,
    addProduct: (state, action) => [...state, action.payload],
    // Add more reducers for update and delete
  },
});

export const { setProducts, addProduct } = productsSlice.actions;
export default productsSlice.reducer;
