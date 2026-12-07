# SAIF VC Firebase backend setup

This repository now contains a Firebase integration layer for phone OTP, user profiles, Firestore chat streams, media uploads, and a protected admin suspension function. It is not live until a Firebase project is configured and deployed.

## 1. Create Firebase project
1. Create a project at https://console.firebase.google.com/
2. Add a Web app and copy its config into Vercel Environment Variables using the names in `.env.example`.
3. Enable Authentication > Sign-in method > Phone.
4. Add your Vercel production and preview domains under Authentication > Settings > Authorized domains.
5. Create a Firestore database and enable Storage.

## 2. Deploy rules and Cloud Function
Install Firebase CLI, sign in, select your project, then run:
```bash
npm install
npm install --prefix functions
npx firebase-tools use YOUR_FIREBASE_PROJECT_ID
npx firebase-tools deploy --only firestore:rules,storage,functions
```

## 3. Admin security
The admin callable function checks the Firebase custom claim `admin: true`. Grant it only from a trusted server/Admin SDK environment, never from the browser:
```js
await getAuth().setCustomUserClaims('FIREBASE_UID', { admin: true });
```
Then sign out and sign in again to refresh the user's ID token. Never put service-account credentials in Vercel client variables or commit them to GitHub.

## 4. Client integration
Import functions from `src/firebase.js`. Phone OTP uses `setupRecaptcha()` and `requestPhoneOtp()`; verify the returned confirmation result with the OTP entered by the user, then call `saveUserProfile(auth.currentUser, displayName)`. Use `listenToMessages(chatId, callback)`, `sendChatMessage(chatId, text)`, and `uploadChatFile(chatId, file)` for chat data.

## Important limitations
- Real-time chat requires chat documents with a `members` array containing Firebase UIDs.
- This initial backend is not end-to-end encrypted. Firestore rules are access control, not E2EE.
- Cloud Functions deployment may require the Firebase project to be on the Blaze billing plan.
- Add App Check, abuse/rate limits, OTP costs controls, moderation, backups, and production monitoring before public launch.
