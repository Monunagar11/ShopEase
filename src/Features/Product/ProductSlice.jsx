import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios, { Axios } from "axios";

const API_URL = 'https://fakestoreapi.com/products'

export const fetchAllProducts = createAsyncThunk("products/FetchAllProducts",async()=>{
        const response = await axios.get(API_URL);
        return response.data;
})

export const fetchProductById = createAsyncThunk("products/fetchById", async(id)=>{
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
})

export const addToProduct = createAsyncThunk('products/addToProduct', async (product) => {
  const response = await axios.post(API_URL, product);
  return response.data;
});

// export const updateProductById = createAsyncThunk("products/updateById", async(id,product)=>{
//         const response = await axios.post(`${API_URL}/${id}`);
//         return response.data;
// })

export const removeFromProduts = createAsyncThunk('products/removeFromProduts', async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const ProductSlice = createSlice({
    name:"products",
    initialState:{
        items:[],
        status:"Idle",
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchAllProducts.fulfilled,(state,action)=>{
                state.items = action.payload;
                state.status = "succeeded";
            })

            .addCase(fetchProductById.fulfilled,(state,action)=>{
                state.items = action.payload;
                state.status = "succeeded";
            })

            .addCase(addToProduct.fulfilled,(state,action)=>{
               return {
                ...state,
                items: [...state.items, action.payload], // ✅ return only
            }
            })

            .addCase(removeFromProduts.fulfilled,(state,action)=>{
                        state.items = state.items.filter((item)=>item.id !== action.payload)
                    })

            .addMatcher(
                (action)=>{action.type.startsWith("products") && action.type.endsWith("pending"),
                    (state)=>{
                        state.status = "loading"
                    }
                }
            )

            .addMatcher(
                (action)=>{action.type.startsWith("products") && action.type.endsWith("rejected"),
                    (state,action)=>{
                        state.status = "failed";
                        state.error = action.error.message;
                    }
                }
            )
    }
})

export default ProductSlice.reducer;