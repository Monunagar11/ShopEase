import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';


const API_URL = 'https://fakestoreapi.com/carts';

export const fetchCart = createAsyncThunk('cart/fetchCart', async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const addToCart = createAsyncThunk('cart/addToCart', async (product) => {
  const response = await axios.post(API_URL, product);
  return response.data;
});

export const removeFromCart = createAsyncThunk('cart/removeFromCart', async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});


const CartSlice = createSlice({
    name:'cart',
    initialState:{
        items:[],
        status:'Idle',
        error:null,
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchCart.fulfilled,(state,action)=>{
            state.items = action.payload;
            state.status = "succeeded";
        })

        .addCase(addToCart.fulfilled,(state,action)=>{
            return {
                ...state,
                items: [...state.items, action.payload], // ✅ return only
            };
        })

        .addCase(removeFromCart.fulfilled,(state,action)=>{
            state.items = state.items.filter((item)=>item.id !== action.payload)
        })

        .addMatcher(
           (action)=>action.type.startsWith('cart/') && action.type.endsWith('pending'),
           (state)=>{
                state.status = "loading";
           }
        )
        .addMatcher(
           (action)=>action.type.startsWith('cart/') && action.type.endsWith('rejected'),
            (state,action)=>{
                state.status="failed",
                state.error = action.error.message
            }

        )
    },
})

export default CartSlice.reducer;