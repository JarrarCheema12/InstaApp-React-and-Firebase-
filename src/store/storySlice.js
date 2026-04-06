import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createUserStory as createUserStoryService, fetchUserStories as fetchUserStoriesService, deleteUserStory as deleteUserStoryService, fetchSingleUserStories as fetchSingleUserStoriesService, fetchUserSingleStory as fetchUserSingleStoryService } from "../services/storyService";


export const fetchAllStories = createAsyncThunk("users/fetchStories",
    async (thunkAPI) => {
        try {
            const res = await fetchUserStoriesService()
            return res
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message)
        }
    }
)

export const createUserStory = createAsyncThunk(
    "posts/createStory",
    async ({ text, authUser }, thunkAPI) => {
        try {
            const res = await createUserStoryService(text, authUser);
            return res;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);


export const DeleteUserStory = createAsyncThunk(
    "posts/deleteStory",
    async ({ storyId }, thunkAPI) => {
        try {
            await deleteUserStoryService(storyId);
            return storyId;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const fetchUserStories = createAsyncThunk(
    "posts/fetchMyStories",
    async (uid, thunkAPI) => {
        try {
            const res = await fetchSingleUserStoriesService(uid)
            return res
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message)
        }
    }
)

export const fetchOneStory = createAsyncThunk(
    "stories/fetchOne",
    async ({ storyId, authUser }, thunkAPI) => {
        try {
            console.log(storyId);
            console.log(authUser);


            const res = await fetchUserSingleStoryService(storyId, authUser);
            console.log("here g");

            return res;
        } catch (error) {
            console.log(error);

            return thunkAPI.rejectWithValue(error.message);
        }
    }
);




const postSlice = createSlice({
    name: "stories",
    initialState: {
        allStories: [],
        myStories: [],
        singleStory: null,
        loading: true,
        error: null
    },
    reducers: {
    },
    extraReducers: (builder) => {
        builder.addCase(fetchAllStories.pending, (state) => {
            state.error = null
            state.loading = true
        })
            .addCase(fetchAllStories.fulfilled, (state, action) => {
                state.allStories = action.payload
                state.loading = false
            })
            .addCase(fetchAllStories.rejected, (state, action) => {
                state.error = action.payload
                state.loading = false
            })

        builder.addCase(createUserStory.fulfilled, (state, action) => {
            state.allStories.unshift(action.payload)
            state.myStories.unshift(action.payload)
        })
        builder.addCase(DeleteUserStory.fulfilled, (state, action) => {
            state.allStories = state.allStories.filter(story => story.id !== action.payload);
            state.myStories = state.myStories.filter(story => story.id !== action.payload);

        })
        builder.addCase(fetchUserStories.fulfilled, (state, action) => {
            state.myStories = action.payload
            state.loading = false
        })
        builder
            .addCase(fetchOneStory.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchOneStory.fulfilled, (state, action) => {
                state.singleStory = action.payload;
                state.loading = false;
            })
            .addCase(fetchOneStory.rejected, (state, action) => {
                state.error = action.payload;
                state.loading = false;
            });
    }
})

export default postSlice.reducer; 