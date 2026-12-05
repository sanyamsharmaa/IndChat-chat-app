// firebaseAdmin.js
import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const keyPath = process.env.NODE_ENV === 'production'
  ? '/etc/secrets/serviceAccountKey.json'
  : path.join(__dirname, 'serviceAccountKey.json');

let isInitialized = false;

if (fs.existsSync(keyPath)) {
  try {
    const rawData = fs.readFileSync(keyPath, 'utf8');
    const serviceAccount = JSON.parse(rawData);

    // Check if the file still has placeholder text
    if (serviceAccount.private_key && !serviceAccount.private_key.includes('REPLACE_WITH_YOUR_PRIVATE_KEY')) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
      isInitialized = true;
      console.log('Firebase Admin initialized successfully.');
    } else {
      console.warn('⚠️ Warning: backend/services/serviceAccountKey.json contains placeholder values. Push notifications will be disabled until valid Firebase credentials are added.');
    }
  } catch (err) {
    console.error('⚠️ Firebase Admin initialization failed:', err.message);
  }
} else {
  console.warn('⚠️ Warning: backend/services/serviceAccountKey.json not found. Push notifications will be disabled.');
}

export { isInitialized };
export default admin;
