import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { signup as signUpService, login as loginService } from "../services/authService";

export const signUpUser = createAsyncThunk(
    "auth/signUpUser",
    async (userData, thunkAPI) => {
        try {
            const res = await signUpService(userData)
            return res
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message)
        }
    }
)

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (userData, thunkAPI) => {
        try {
            const res = await loginService(userData)
            return res
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message)
        }
    }
)

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        loading: false,
        error: null
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
            state.loading = false
        },
        clearUser: (state, action) => {
            state.user = null
            state.loading = false
            state.error = null
        },
    },
    extraReducers: (builder) => {
        builder.addCase(signUpUser.pending, (state) => {
            state.loading = true
            state.error = null
        })
            .addCase(signUpUser.fulfilled, (state, action) => {
                state.user = action.payload
                state.loading = false
            })
            .addCase(signUpUser.rejected, (state, action) => {
                state.error = action.payload
                state.loading = false
            }),
            builder.addCase(loginUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
                .addCase(loginUser.fulfilled, (state, action) => {
                    state.user = action.payload
                    state.loading = false
                })
                .addCase(loginUser.rejected, (state, action) => {
                    state.error = action.payload
                    state.loading = false
                })
    }
})

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer; 