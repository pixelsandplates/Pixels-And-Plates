const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore');
initializeApp();
function emailForMobile(mobile) { const n=String(mobile||'').replace(/\D/g,''); if(!/^91[6-9]\d{9}$/.test(n)) throw new HttpsError('invalid-argument','Valid Indian mobile number required.'); return n+'@login.pixelsandplates.app'; }
exports.adminResetCustomerPassword = onCall({ region: 'asia-south1', enforceAppCheck: false }, async (request) => {
  if (!request.auth || request.auth.token.admin !== true) throw new HttpsError('permission-denied','Admin access required.');
  const email=emailForMobile(request.data.mobile); const password=String(request.data.newPassword||'');
  if(password.length<8) throw new HttpsError('invalid-argument','Password must be at least 8 characters.');
  try { const user=await getAuth().getUserByEmail(email); await getAuth().updateUser(user.uid,{password}); await getFirestore().collection('customers').doc(user.uid).set({passwordUpdatedAt: new Date()}, {merge:true}); return {message:'Customer password reset successfully.'}; }
  catch(e){ if(e.code==='auth/user-not-found') throw new HttpsError('not-found','Customer account not found.'); throw e; }
});
