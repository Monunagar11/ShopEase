
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../Features/Cart/CartSlice';
import productReducer from '../Features/Product/ProductSlice'
import userReducer from '../Features/User/UserSlice'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
    user: userReducer,
  },
});
