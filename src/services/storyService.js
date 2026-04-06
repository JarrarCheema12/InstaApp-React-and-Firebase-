import { createStory, fetchStories, deleteStory, fetchMyStories, fetchSingleStory } from "../firebase/fireStoreFunctions";


export const createUserStory = async (text, authUser) => {
  try {
    return await createStory(text, authUser)
  } catch (error) {
    console.log(error);

  }
};

export const fetchUserStories = async () => {
  try {
    return await fetchStories()
  } catch (error) {
    console.log(error);

  }
};

export const deleteUserStory = async (storyId) => {
  try {
    return await deleteStory(storyId)
  } catch (error) {
    console.log(error);

  }
};

export const fetchSingleUserStories = async (userId) => {
  try {
    return await fetchMyStories(userId)
  } catch (error) {
    console.log(error);

  }
};

export const fetchUserSingleStory = async (storyId, authUser) => {
  try {
    console.log("here");

    return await fetchSingleStory(storyId, authUser)
  } catch (error) {
    console.log(error);

  }
};