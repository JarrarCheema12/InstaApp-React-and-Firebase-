import { db } from "./firebase";
import { collection, deleteDoc, getDoc, setDoc, addDoc, getDocs, query, orderBy, where, updateDoc, doc, arrayUnion, arrayRemove, serverTimestamp, onSnapshot } from "firebase/firestore";


export const createPost = async (text, authUser) => {
  const docRef = await addDoc(collection(db, "posts"), {
    userId: authUser.uid,
    username: authUser.username,
    text,
    likes: [],
    createdAt: serverTimestamp()
  });

  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) throw new Error("Post not found after creation");

  return {
    id: docSnap.id,
    ...docSnap.data(),
    createdAt: convertTimestamp(docSnap.createdAt)
  };
};

export const fetchPosts = async () => {
  const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), createdAt: convertTimestamp(doc.createdAt) }));
};

export const deletePost = async (postId) => {
  try {
    await deleteDoc(doc(db, "posts", postId));
    console.log("Post deleted successfully");
  } catch (error) {
    console.error("Error deleting post:", error);
    throw error;
  }
};

export const editPost = async (postId, newText) => {
  try {
    const postRef = doc(db, "posts", postId);
    await updateDoc(postRef, {
      text: newText,
    });
    console.log("Post updated successfully");
  } catch (error) {
    console.error("Error updating post:", error);
    throw error;
  }
};

export const fetchMyPosts = async (userId) => {
  const q = query(
    collection(db, "posts"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), createdAt: convertTimestamp(doc.createdAt) }));
};

export const toggleLikePost = async (postId, userId, isLiked) => {
  const postRef = doc(db, "posts", postId)

  await updateDoc(postRef, {
    likes: isLiked
      ? arrayRemove(userId)
      : arrayUnion(userId)
  })
}

export const addComment = async (postId, authUser, text) => {
  await addDoc(collection(db, "comments"), {
    postId,
    userId: authUser.uid,
    username: authUser.username,
    text,
    likes: [],
    createdAt: serverTimestamp(),
  })
}

export const fetchComments = async (postId) => {
  const q = query(
    collection(db, "comments"),
    where("postId", "==", postId),
    orderBy("createdAt", "asc")
  )

  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }))
}
export const deleteComment = async (commentId) => {
  try {
    const commentRef = doc(db, "comments", commentId);
    await deleteDoc(commentRef);
  } catch (error) {
    console.log("Error deleting comment:", error);
  }
};

export const toggleLikeComment = async (commentId, userId, isLiked) => {
  const commentRef = doc(db, "comments", commentId)

  await updateDoc(commentRef, {
    likes: isLiked
      ? arrayRemove(userId)
      : arrayUnion(userId)
  })
}

export const fetchUsersToAddFriend = async (
  currentUserId,
  currentFriends = []
) => {
  try {

    const usersSnap = await getDocs(collection(db, "users"));
    const users = usersSnap.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    const reqSnap = await getDocs(
      query(
        collection(db, "friendRequests"),
        where("status", "==", "pending")
      )
    );

    const sentRequests = [];
    const receivedRequests = [];

    reqSnap.docs.forEach(doc => {
      const data = doc.data();
      if (data.from === currentUserId) {
        sentRequests.push(data.to);
      }
      if (data.to === currentUserId) {
        receivedRequests.push(data.from);
      }
    });


    return users
      .filter(user =>
        user.id !== currentUserId &&
        !currentFriends.includes(user.id) &&
        !receivedRequests.includes(user.id) // jinhone tumhein request bheji (wo Requests tab mein honge)
      )
      .map(user => ({
        ...user,
        requestSent: sentRequests.includes(user.id),
        createdAt: convertTimestamp(user.createdAt)


      }));

  } catch (error) {
    console.error("Error fetching users to add friend:", error);
    return [];
  }
};

export const cancelFriendRequest = async (fromUserId, toUserId) => {
  const q = query(
    collection(db, "friendRequests"),
    where("from", "==", fromUserId),
    where("to", "==", toUserId),
    where("status", "==", "pending")
  );

  const snapshot = await getDocs(q);

  await Promise.all(
    snapshot.docs.map(docSnap =>
      deleteDoc(doc(db, "friendRequests", docSnap.id))
    )
  );

  return true;
};

export const acceptFriendRequest = async (fromUserId, toUserId) => {
  try {

    const q = query(
      collection(db, "friendRequests"),
      where("status", "==", "pending"),
      where("from", "in", [fromUserId, toUserId]),
      where("to", "in", [fromUserId, toUserId])
    );
    const snapshot = await getDocs(q);
    await Promise.all(snapshot.docs.map(docSnap => deleteDoc(doc(db, "friendRequests", docSnap.id))));


    const fromRef = doc(db, "users", fromUserId);
    const toRef = doc(db, "users", toUserId);

    await updateDoc(fromRef, { friends: arrayUnion(toUserId) });
    await updateDoc(toRef, { friends: arrayUnion(fromUserId) });

    return true;
  } catch (error) {
    console.error("Error accepting friend request:", error);
    return false;
  }
};

export const rejectFriendRequest = async (fromUserId, toUserId) => {
  try {
    const q = query(
      collection(db, "friendRequests"),
      where("from", "==", fromUserId),
      where("to", "==", toUserId),
      where("status", "==", "pending")
    );
    const snapshot = await getDocs(q);
    await Promise.all(snapshot.docs.map(docSnap => deleteDoc(doc(db, "friendRequests", docSnap.id))));
    return true;
  } catch (error) {
    console.error("Error rejecting friend request:", error);
    return false;
  }
};




export const sendFriendRequest = async (fromUserId, toUserId) => {
  try {

    const q = query(
      collection(db, "friendRequests"),
      where("from", "==", fromUserId),
      where("to", "==", toUserId)
    );
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      console.log("Friend request already sent");
      return false;
    }

    await addDoc(collection(db, "friendRequests"), {
      from: fromUserId,
      to: toUserId,
      status: "pending",
      createdAt: serverTimestamp()
    });
    console.log("Friend request sent");
    return true;
  } catch (error) {
    console.error("Error sending friend request:", error);
    return false;
  }
};

export const fetchPendingRequests = async (userId) => {
  try {
    const q = query(
      collection(db, "friendRequests"),
      where("to", "==", userId),
      where("status", "==", "pending")
    );
    const snapshot = await getDocs(q);

    const requests = await Promise.all(snapshot.docs.map(async (docSnap) => {
      const data = docSnap.data();
      const fromUserRef = doc(db, "users", data.from);
      const fromUserSnap = await getDoc(fromUserRef);
      const username = fromUserSnap.exists() ? fromUserSnap.data().username : "Unknown";

      return {
        id: docSnap.id,
        from: data.from,
        to: data.to,
        status: data.status,
        createdAt: data.createdAt?.toMillis() || null,
        username,
      };
    }));

    return requests;
  } catch (error) {
    console.error("Error fetching pending requests:", error);
    return [];
  }
};

export const fetchFriends = async (authUserId) => {
  try {
    const userSnap = await getDoc(doc(db, "users", authUserId));
    if (!userSnap.exists()) return [];

    const friendIds = userSnap.data().friends || [];
    if (friendIds.length === 0) return [];

    const friends = await Promise.all(
      friendIds.map(async (id) => {
        const snap = await getDoc(doc(db, "users", id));
        if (!snap.exists()) return null;

        const data = snap.data();

        return {
          id: snap.id,
          ...data,
          createdAt: convertTimestamp(data.createdAt)
        };
      })
    );

    return friends.filter(Boolean);
  } catch (error) {
    console.error("Error fetching friends:", error);
    return [];
  }
};


export const unFriendUser = async (userId, friendId) => {
  try {
    const userRef = doc(db, "users", userId)
    const FriendRef = doc(db, "users", friendId)

    await updateDoc(userRef, {
      friends: arrayRemove(friendId)
    })

    await updateDoc(FriendRef, {
      friends: arrayRemove(userId)
    })

    return true
  } catch (error) {
    console.log(error);
    return false
  }
}

export const sendMessage = async (myId, friendId, text) => {
  const chatId = [myId, friendId].sort().join("_");
  const chatRef = doc(db, "chats", chatId);

  const chatSnap = await getDoc(chatRef);

  const messageObj = {
    id: Date.now() + "_" + Math.floor(Math.random() * 10000),
    senderId: myId,
    text,
    createdAt: Date.now(),
    read: false
  };

  if (chatSnap.exists()) {
    await updateDoc(chatRef, {
      messages: arrayUnion(messageObj),
    });
  } else {
    await setDoc(chatRef, {
      users: [myId, friendId],
      messages: [messageObj],
      createdAt: Date.now(),
    });
  }
  return messageObj
};

export const subscribeToMessages = (myId, friendId, callback) => {
  const chatId = [myId, friendId].sort().join("_");
  const chatRef = doc(db, "chats", chatId);
  return onSnapshot(chatRef, (docSnap) => {
    if (docSnap.exists()) {
      callback(docSnap.data().messages || []);
    } else {
      callback([]);
    }
  });
};

export const deleteMessage = async (myId, friendId, messageObj) => {
  const chatId = [myId, friendId].sort().join("_")
  const chatRef = doc(db, "chats", chatId)


  try {
    await updateDoc(chatRef, {
      messages: arrayRemove(messageObj)
    })
    return true
  } catch (error) {
    console.log(error);
    return false
  }

}

export const markMessagesAsRead = async (myId, friendId) => {
  const chatId = [myId, friendId].sort().join("_");
  const chatRef = doc(db, "chats", chatId);
  const chatSnap = await getDoc(chatRef);

  if (chatSnap.exists()) {
    const messages = chatSnap.data().messages;
    const updatedMessages = messages.map(msg =>
      msg.senderId !== myId ? { ...msg, read: true } : msg
    );

    await updateDoc(chatRef, { messages: updatedMessages });
  }
};

export const checkUnreadMessages = async (myId, friendId) => {
  const chatId = [myId, friendId].sort().join("_");
  const chatRef = doc(db, "chats", chatId);
  const chatSnap = await getDoc(chatRef);

  if (!chatSnap.exists()) return false;

  const messages = chatSnap.data().messages || [];
  return messages.some(msg => !msg.read && msg.senderId !== myId);
};

export const createStory = async (text, authUser) => {
  const docRef = await addDoc(collection(db, "stories"), {
    userId: authUser.uid,
    username: authUser.username,
    text,
    viewers: [],
    createdAt: serverTimestamp(),
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
  });

  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) throw new Error("Story not found after creation");

  const data = docSnap.data();

  return {
    id: docSnap.id,
    ...data,
    createdAt: convertTimestamp(data.createdAt),
    expiresAt: convertTimestamp(data.expiresAt),
  };

};

export const fetchStories = async () => {
  const q = query(collection(db, "stories"), where("expiresAt", ">", new Date()), orderBy("expiresAt"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => {
    const data = doc.data();

    return {
      id: doc.id,
      ...data,
      createdAt: convertTimestamp(data.createdAt),
      expiresAt: convertTimestamp(data.expiresAt),
    };
  });
};

export const deleteStory = async (storyId) => {
  try {
    await deleteDoc(doc(db, "stories", storyId));
    console.log("Story deleted successfully");
  } catch (error) {
    console.error("Error deleting post:", error);
    throw error;
  }
};

export const fetchMyStories = async (userId) => {
  const q = query(
    collection(db, "stories"),
    where("userId", "==", userId),
    where("expiresAt", ">", new Date()), orderBy("expiresAt"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => {
    const data = doc.data();

    return {
      id: doc.id,
      ...data,
      createdAt: convertTimestamp(data.createdAt),
      expiresAt: convertTimestamp(data.expiresAt),
    };
  });
};

export const fetchSingleStory = async (storyId, authUser) => {
  const docRef = doc(db, "stories", storyId);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    throw new Error("Story not found");
  }

  const data = docSnap.data();

  if (authUser && data.userId !== authUser.uid) {
    await updateDoc(docRef, {
      viewers: arrayUnion(authUser.uid),
    });
  }

  return {
    id: docSnap.id,
    ...data,
    createdAt: convertTimestamp(data.createdAt),
    expiresAt: convertTimestamp(data.expiresAt),
  };
};





const convertTimestamp = (timestamp) => {
  if (!timestamp) return null;

  if (typeof timestamp.toMillis === "function") {
    return timestamp.toMillis();
  }

  if (typeof timestamp === "number") {
    return timestamp;
  }

  if (typeof timestamp === "string") {
    return new Date(timestamp).getTime();
  }

  return null;
};
