import { auth, db } from "../firebase/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";


export const signup = async ({ fullName, userName, password }) => {
  try {
    const email = `${userName}@insta.com`;

    const res = await createUserWithEmailAndPassword(auth, email, password);

    const userData = {
      uid: res.user.uid,
      fullName,
      username: userName,
      email,
      createdAt: Date.now(),
      friends: [],
    };

    await setDoc(doc(db, "users", res.user.uid), userData);

    return userData;

  } catch (error) {
    throw error
  }
};


export const login = async ({ userName, password }) => {
  try {
    const email = `${userName}@insta.com`;
    const res = await signInWithEmailAndPassword(auth, email, password);
    const userDocRef = doc(db, "users", res.user.uid);
    const userDoc = await getDoc(userDocRef);

    return { uid: res.user.uid, ...userDoc.data() };
  }
  catch (error) {
    throw error
  }

};
