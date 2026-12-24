import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import { auth } from "../firebase";

// Register a new user
export const registerUser = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Login an existing user
export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Logout the current user
export const logoutUser = () => {
  return signOut(auth);
};

// Check whether a user is logged in
export const listenToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, callback);
};