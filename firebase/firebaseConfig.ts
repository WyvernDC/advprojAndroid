// firebase/firebaseConfig.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { getReactNativePersistence } = require("@firebase/auth/dist/rn/index.js");
 
const firebaseConfig = {
  apiKey: "AIzaSyCHSJ0NTnajOBkhl_oymIDBGqwbiVc44Fs",
  authDomain: "expofirebaseauth-1e5cf.firebaseapp.com",
  databaseURL: "https://expofirebaseauth-1e5cf-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "expofirebaseauth-1e5cf",
  storageBucket: "expofirebaseauth-1e5cf.firebasestorage.app",
  messagingSenderId: "1063136711882",
  appId: "1:1063136711882:web:55fc8dd09fd263a8779033",
};

// Prevent re-initializing on hot reload
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Create Firebase Auth instance
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export default app;