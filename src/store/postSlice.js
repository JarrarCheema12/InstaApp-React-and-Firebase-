import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAllPosts as fetchAllPostsService, createUserPost as createPostService, editUserPost as EditPostService, deleteUserPost as DeletePostService, fetchUserPosts as fetchMyPostsService } from "../services/postService";


export const fetchAllPosts = createAsyncThunk("users/fetchPosts",
    async (thunkAPI) => {
        try {
            const res = await fetchAllPostsService()
            return res
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message)
        }
    }
)

export const createUserPost = createAsyncThunk(
    "posts/createPost",
    async ({ text, authUser }, thunkAPI) => {
        try {
            const res = await createPostService(text, authUser);
            return res;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const EditUserPost = createAsyncThunk(
    "posts/editPost",
    async ({ postId, newText }, thunkAPI) => {
        try {
            await EditPostService(postId, newText);
            return { postId, newText };
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const DeleteUserPost = createAsyncThunk(
    "posts/deletePost",
    async ({ postId }, thunkAPI) => {
        try {
            await DeletePostService(postId);
            return postId;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const fetchUserPosts = createAsyncThunk(
    "posts/fetchMyPosts",
    async (uid, thunkAPI) => {
        try {
            const res = await fetchMyPostsService(uid)
            return res
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message)
        }
    }
)



const postSlice = createSlice({
    name: "posts",
    initialState: {
        allPosts: [],
        myPosts: [],
        loading: true,
        error: null
    },
    reducers: {
    },
    extraReducers: (builder) => {
        builder.addCase(fetchAllPosts.pending, (state) => {
            state.error = null
            state.loading = true
        })
            .addCase(fetchAllPosts.fulfilled, (state, action) => {
                state.allPosts = action.payload
                state.loading = false
            })
            .addCase(fetchAllPosts.rejected, (state, action) => {
                state.error = action.payload
                state.loading = false
            })
        builder.addCase(EditUserPost.fulfilled, (state, action) => {
            state.allPosts = state.allPosts.map(post =>
                post.id === action.payload.postId
                    ? { ...post, text: action.payload.newText }
                    : post
            );

            state.myPosts = state.myPosts.map(post =>
                post.id === action.payload.postId
                    ? { ...post, text: action.payload.newText }
                    : post
            );
        });
        builder.addCase(createUserPost.fulfilled, (state, action) => {
            state.allPosts.unshift(action.payload)
            state.myPosts.unshift(action.payload)
        })
        builder.addCase(DeleteUserPost.fulfilled, (state, action) => {
            state.allPosts = state.allPosts.filter(post => post.id !== action.payload);
            state.myPosts = state.myPosts.filter(post => post.id !== action.payload);

        })
        builder.addCase(fetchUserPosts.fulfilled, (state, action) => {
            state.myPosts = action.payload
            state.loading = false
        })


    }
})

export const { setAllPosts, addPost, setMyPosts } = postSlice.actions;
export default postSlice.reducer; 