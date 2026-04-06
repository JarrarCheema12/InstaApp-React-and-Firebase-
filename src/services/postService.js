import { fetchPosts, createPost, deletePost, editPost, fetchMyPosts } from "../firebase/fireStoreFunctions";

export const fetchAllPosts = async () => {
  try {
    return await fetchPosts()
  } catch (error) {
    console.log(error);

  }
};

export const createUserPost = async (text, authUser) => {
  try {
    return await createPost(text, authUser)
  } catch (error) {
    console.log(error);
  }
};

export const deleteUserPost = async (postId) => {
  try {
    return await deletePost(postId)
  } catch (error) {
    console.log(error);

  }
};

export const editUserPost = async (postId, newText) => {
  try {
    return await editPost(postId, newText)
  } catch (error) {
    console.log(error);

  }
};

export const fetchUserPosts = async (userId) => {
  try {
    return await fetchMyPosts(userId)
  } catch (error) {
    console.log(error);

  }
};