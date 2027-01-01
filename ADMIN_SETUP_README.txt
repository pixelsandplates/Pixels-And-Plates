PIXELS AND PLATES — MOBILE + PASSWORD ACCOUNT SYSTEM

What is included:
- Login with 10-digit Indian mobile number + password (no SMS OTP).
- Register with full name, mobile number and password.
- Firebase Auth uses a deterministic internal email alias for each mobile number. Customers do not enter or receive email.
- Firestore stores customer name/mobile under their Firebase UID.
- Admin password reset callable Cloud Function (admin custom claim required).

IMPORTANT BEFORE DEPLOYMENT
1. This update is not live until all files are uploaded to the GitHub repository root and committed.
2. The web client login and registration use Firebase Email/Password provider already enabled in your project.
3. Deploy Firestore rules from this ZIP using Firebase CLI: firebase deploy --only firestore:rules
4. Admin password reset requires Cloud Functions deployment and a Blaze billing account: firebase deploy --only functions. Do not deploy until billing is understood.
5. Create/assign the admin custom claim securely from a trusted local Admin SDK environment. Never put a service-account key in the website or GitHub. Example one-time trusted script (run only on your own secured computer with service account credentials):
   const admin=require('firebase-admin'); admin.initializeApp({credential:admin.credential.cert(require('./service-account.json'))}); admin.auth().getUserByEmail('91YOUR10DIGITS@login.pixelsandplates.app').then(u=>admin.auth().setCustomUserClaims(u.uid,{admin:true}));
   Replace YOUR10DIGITS with the admin's Indian mobile number without +91. Keep service-account.json private and delete it from any shared machine after use.
6. Until the function is deployed and admin claim assigned, the admin reset panel will not appear and password reset cannot be used.

SECURITY NOTES
- Passwords are managed by Firebase Authentication and are never stored in Firestore.
- Firestore rules allow each customer to read their own profile; admin claim permits admin profile access.
- The mobile-to-email alias is a technical mapping, not a real email address. Do not use Firebase email password reset; use the admin callable function.
- Existing bookings/reviews remain device-local demo data; this does not sync them to customer accounts.
- Keep the Firestore rules in this ZIP deployed before using customer profile data.
