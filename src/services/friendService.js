import { unFriendUser, fetchFriends, fetchPendingRequests, sendFriendRequest, rejectFriendRequest, acceptFriendRequest, cancelFriendRequest, fetchUsersToAddFriend, checkUnreadMessages, markMessagesAsRead } from "../firebase/fireStoreFunctions";


export const FriendsThatUserCanAdd = async (currentUserId, currentFriends = []) => {
    try {
        return await fetchUsersToAddFriend(currentUserId, currentFriends)
    } catch (error) {
        console.log(error);
    }
};

export const cancelUserFriendRequest = async (fromUserId, toUserId) => {
    try {
        return await cancelFriendRequest(fromUserId, toUserId)
    } catch (error) {
        console.log(error);

    }
};

export const acceptUserFriendRequest = async (fromUserId, toUserId) => {
    try {
        return await acceptFriendRequest(fromUserId, toUserId)
    } catch (error) {
        console.error("Error accepting friend request:", error);
    }
};

export const rejectUserFriendRequest = async (fromUserId, toUserId) => {
    try {
        return await rejectFriendRequest(fromUserId, toUserId)
    } catch (error) {
        console.error("Error rejecting friend request:", error);
        return false;
    }
};

export const sendUserFriendRequest = async (fromUserId, toUserId) => {
    try {
        return await sendFriendRequest(fromUserId, toUserId)
    } catch (error) {
        console.error("Error sending friend request:", error);
    }
};

export const fetchUserPendingRequests = async (userId) => {
    try {
        return await fetchPendingRequests(userId)
    } catch (error) {
        console.error("Error fetching pending requests:", error);
    }
};

export const fetchUserFriends = async (authUserId) => {

    try {
        return await fetchFriends(authUserId)
    } catch (error) {
        console.error("Error fetching friends:", error);
    }
};


export const removeUserFriend = async (userId, friendId) => {

    try {
        return await unFriendUser(userId, friendId)
    } catch (error) {
        console.log(error);

    }
}

export const checkUserUnreadMessages = async (uid, friendId) => {
    try {
        return await checkUnreadMessages(uid, friendId)
    } catch (error) {
        console.log(error);
    }
}


