import React, { useState, useEffect } from "react";
import { subscribeToMessages} from "../../firebase/fireStoreFunctions";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { setMessages, sendMessageThunk, deleteMessageThunk } from "../../store/chatSlice";
import { markUserMessagesAsRead } from "../../services/chatService";

const Chat = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  const friend = location.state?.friend || null;
  const authUser = location.state?.authUser || null;
  
  
  const [message, setMessage] = useState("");

  const messages = useSelector((state) => state.chat.conversations[friend?.id] || []);


  useEffect(() => {

    const unsubscribe = subscribeToMessages(
      authUser.uid,
      friend.id,
      (msgs) => {
        dispatch(setMessages({ friendId: friend.id, messages: msgs }));
      }
    );
    markUserMessagesAsRead(authUser.uid, friend.id);

    return () => unsubscribe();
  }, [friend, authUser, dispatch]);

  const handleSend = async () => {
    if (!message.trim()) return;

    try {

      const res = await dispatch(sendMessageThunk({ myId: authUser.uid, friendId: friend.id, text: message }))
      if(res){
        toast.success("message sent")
        setMessage("");
      }
      
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  if (!friend || !authUser) {
    return (
      <div className="w-full h-screen flex justify-center items-center bg-black text-white text-2xl">
        No chat selected. Please go back and select a friend.
      </div>
    );
  }
  const handleMsgDelete = async (usermsg) => {
    const res = await dispatch(deleteMessageThunk({myId: authUser.uid,friendId: friend.id,messageObj: usermsg}))
    if (res) {
      toast.success("msg deleted successfully")
    }
  }
 return (
  <div className="w-full min-h-screen bg-[#0a0a0a] flex justify-center items-center">
    <div className="w-full max-w-2xl bg-[#111] border border-[#1f1f1f] rounded-2xl flex flex-col overflow-hidden" style={{ height: '75vh' }}>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-3 p-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-2 ${msg.senderId === authUser.uid ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[70%] px-4 py-3 rounded-2xl text-base leading-relaxed ${
                msg.senderId === authUser.uid
                  ? "bg-white text-black rounded-br-sm"
                  : "bg-[#1f1f1f] text-white rounded-bl-sm"
              }`}
            >
              <span className={`block text-xs font-semibold mb-1 uppercase tracking-widest ${msg.senderId === authUser.uid ? "text-[#888]" : "text-[#555]"}`}>
                {msg.senderId === authUser.uid ? "Me" : friend.fullName}
              </span>
              {msg.text}
            </div>

            {msg.senderId === authUser.uid && (
              <button
                onClick={() => handleMsgDelete(msg)}
                className="text-[#333] hover:text-red-500 text-lg transition-colors pb-1"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="border-t border-[#1f1f1f] flex items-center gap-3 px-5 py-4">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-[#0a0a0a] border border-[#222] rounded-xl px-5 py-3 text-white text-base outline-none placeholder:text-[#333] focus:border-[#444] transition-colors"
        />
        <button
          onClick={handleSend}
          className="bg-white text-black text-sm font-bold px-6 py-3 rounded-xl hover:opacity-85 active:opacity-70 transition-opacity"
        >
          Send
        </button>
      </div>

    </div>
  </div>
);
};

export default Chat;
