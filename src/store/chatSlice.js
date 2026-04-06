import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { sendUserMessage as sendUserMessageService, deleteUserMessage as deleteUserMessageService, UsersubscribeToMessages } from "../services/chatService";

export const sendMessageThunk = createAsyncThunk(
  "chat/sendMessage",
  async ({ myId, friendId, text }, thunkAPI) => {
    try {
      const message = await sendUserMessageService(myId, friendId, text);
      return { friendId, message };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteMessageThunk = createAsyncThunk(
  "chat/deleteMessage",
  async ({ myId, friendId, messageObj }, thunkAPI) => {
    try {
      await deleteUserMessageService(myId, friendId, messageObj);
      return { friendId, messageId: messageObj.id };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);


const chatSlice = createSlice({
  name: "chat",
  initialState: {
    conversations: {},
    loading: true,
  },
  reducers: {
    setMessages: (state, action) => {
      const { friendId, messages } = action.payload;
      state.conversations[friendId] = messages;
      state.loading = false;
    },
  },

});

export const { setMessages, addMessage, delMessage } = chatSlice.actions;
export default chatSlice.reducer;
