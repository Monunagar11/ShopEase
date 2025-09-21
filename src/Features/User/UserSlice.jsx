import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = 'https://fakestoreapi.com/users';

export const fetchAllUsers = createAsyncThunk("users/fetchAllUsers", async()=>{
            const response = await axios.get(API_URL);
            return response.data;
});

export const fetchUserById = createAsyncThunk("users/fetchUserById" , async(id)=>{
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data;
})

export const addUser = createAsyncThunk("users/addUser", async(user)=>{
            const response = await axios.post(API_URL,user);
            return response.data;
})

export const updateUser = createAsyncThunk("users/updateUser", async(id,user)=>{
            const response = await axios.put(`${API_URL}/${id}`,user);
            return response.data;
})

export const deleteUser = createAsyncThunk("users/deleteUser", async(id)=>{
            await axios.delete(`${API_URL}/${id}`);
            return id;
})

const UserSlice = createSlice({
    name:'user',
    initialState:{
        users:[],
        state:"Idle",
        error:null
    },
    reducers:{},
    extraReducers: (builder)=>{
        builder
            .addCase(fetchAllUsers.fulfilled,(state,action)=>{
                state.users = action.payload;
                state.status = "succeeded";
            })

            .addCase(fetchUserById.fulfilled,(state,action)=>{
                state.users = action.payload;
                state.status = "succeeded";
            })

            .addCase(addUser.fulfilled,(state,action)=>{
                return{
                    ...state,
                     users: [...state.users, action.payload]
                }
            })

            // need to implement
            .addCase(updateUser.fulfilled,(state,action)=>{
                return{
                    ...state,
                     users: [...state.users, action.payload]
                }
            })

            .addCase(deleteUser.fulfilled,(state,action)=>{
                    state.users = state.users.filter((user)=>user.id !== action.payload)
                })

            .addMatcher(
                (action)=>{action.type.startsWith("users") && action.type.endsWith("pending"),
                    (state)=>{
                        state.status = "loading"
                    }
                }
            )

            .addMatcher(
                (action)=>{action.type.startsWith("users") && action.type.endsWith("rejected"),
                    (state,action)=>{
                        state.status = "failed";
                        state.error = action.error.message;
                    }
                }
            )
    }
})

export default UserSlice.reducer;