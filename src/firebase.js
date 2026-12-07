import { initializeApp, getApps } from "firebase/app";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { getFirestore, collection, doc, getDoc, setDoc, addDoc, query, orderBy, onSnapshot, serverTimestamp, updateDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFunctions, httpsCallable } from "firebase/functions";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
const configured = Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);
const app = configured ? (getApps()[0] || initializeApp(config)) : null;
export const firebaseReady = configured;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const storage = app ? getStorage(app) : null;
export const functions = app ? getFunctions(app) : null;

export function setupRecaptcha(containerId) {
  if (!auth) throw new Error("Firebase is not configured. Add VITE_FIREBASE_* values.");
  return new RecaptchaVerifier(auth, containerId, { size: "invisible" });
}
export async function requestPhoneOtp(phoneNumber, verifier) {
  if (!auth) throw new Error("Firebase is not configured.");
  return signInWithPhoneNumber(auth, phoneNumber, verifier);
}
export async function saveUserProfile(user, displayName) {
  if (!db || !user) throw new Error("Sign in first.");
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid, phoneNumber: user.phoneNumber || null,
    displayName: displayName || "SAIF VC User",
    photoURL: user.photoURL || null, status: "active",
    createdAt: serverTimestamp(), lastSeen: serverTimestamp()
  }, { merge: true });
}
export function listenToUsers(callback) {
  if (!db) throw new Error("Firebase is not configured.");
  return onSnapshot(collection(db, "users"), snap => callback(snap.docs.map(d => ({ id:d.id, ...d.data() }))));
}
export function listenToMessages(chatId, callback) {
  if (!db) throw new Error("Firebase is not configured.");
  return onSnapshot(query(collection(db, "chats", chatId, "messages"), orderBy("createdAt", "asc")),
    snap => callback(snap.docs.map(d => ({ id:d.id, ...d.data() }))));
}
export async function sendChatMessage(chatId, text) {
  if (!db || !auth?.currentUser) throw new Error("Sign in before sending messages.");
  const chatRef = doc(db, "chats", chatId);
  const chatSnap = await getDoc(chatRef);
  if (!chatSnap.exists()) throw new Error("Chat does not exist or you are not a member.");
  await addDoc(collection(chatRef, "messages"), {
    senderId: auth.currentUser.uid, text, type: "text", createdAt: serverTimestamp()
  });
  await updateDoc(chatRef, { lastMessage: text, updatedAt: serverTimestamp() });
}
export async function uploadChatFile(chatId, file) {
  if (!storage || !auth?.currentUser) throw new Error("Sign in before uploading.");
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const fileRef = ref(storage, `chat-media/${chatId}/${auth.currentUser.uid}/${Date.now()}-${safeName}`);
  await uploadBytes(fileRef, file, { contentType: file.type });
  return getDownloadURL(fileRef);
}
export async function setUserSuspended(uid, suspended) {
  if (!functions) throw new Error("Firebase is not configured.");
  return httpsCallable(functions, "setUserSuspended")({ uid, suspended });
}
