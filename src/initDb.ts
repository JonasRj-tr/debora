import { doc, setDoc } from 'firebase/firestore';
import { db } from './lib/firebase';

const initDb = async () => {
  const settingsRef = doc(db, 'settings', 'global');
  await setDoc(settingsRef, {
    whatsappNumber: '5511999999999',
    instagramUrl: 'https://instagram.com/deborasemis',
    facebookUrl: 'https://facebook.com/deborasemis',
    logoUrl: 'https://imgur.com/25baf441-3307-453a-b8f7-4d1c929ce589'
  }, { merge: true });
};

initDb();
