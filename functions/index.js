const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

initializeApp();
const db = getFirestore();

exports.setUserSuspended = onCall(async (request) => {
  if (!request.auth || request.auth.token.admin !== true) {
    throw new HttpsError("permission-denied", "Administrator access required.");
  }
  const { uid, suspended } = request.data || {};
  if (typeof uid !== "string" || typeof suspended !== "boolean") {
    throw new HttpsError("invalid-argument", "uid and suspended are required.");
  }
  if (uid === request.auth.uid && suspended) {
    throw new HttpsError("failed-precondition", "You cannot suspend your own admin account.");
  }
  await getAuth().updateUser(uid, { disabled: suspended });
  await db.collection("users").doc(uid).set({
    status: suspended ? "suspended" : "active",
    updatedAt: FieldValue.serverTimestamp()
  }, { merge: true });
  return { success: true, uid, suspended };
});
