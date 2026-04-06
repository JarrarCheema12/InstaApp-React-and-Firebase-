import { sendMessage, subscribeToMessages, deleteMessage, markMessagesAsRead } from "../firebase/fireStoreFunctions";


export const sendUserMessage = async (myId, friendId, text) => {
  try {
    return await sendMessage(myId, friendId, text)
  } catch (error) {
    console.log(error);

  }
};

export const UsersubscribeToMessages = (myId, friendId, callback) => {
  try {
    return subscribeToMessages(myId, friendId, callback)
  } catch (error) {
    console.log(error);

  }
};

export const deleteUserMessage = async (myId, friendId, messageObj) => {
  try {
    return await deleteMessage(myId, friendId, messageObj)
  } catch (error) {
    console.log(error);
  }
}

export const markUserMessagesAsRead = async (uid, friendId) => {
  try {
    return await markMessagesAsRead(uid, friendId)
  } catch (error) {
    console.log(error);
  }
}
