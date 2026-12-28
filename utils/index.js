import EventBus from './EventBus';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.FIREBASE_DATABASE_URL,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
};

const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId,
);

let db = null;
let auth = null;

if (typeof window !== 'undefined' && isFirebaseConfigured) {
  const firebase = require('firebase/app');
  require('firebase/firestore');
  require('firebase/auth');
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  db = firebase.firestore();
  auth = firebase.auth();
}

const snapshotToArray = querySnapshot => {
  if (!querySnapshot || !querySnapshot.docs) {
    return [];
  }
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

const getUnvisitedPlaces = async () => {
  if (!db) {
    return [];
  }
  try {
    const querySnapshot = await db
      .collection('places')
      .where('visited', '==', 'No')
      .get();
    const placesArr = snapshotToArray(querySnapshot);
    return placesArr;
  } catch (e) {
    console.error('Error fetching unvisited places:', e);
    return [];
  }
};

const getVisitedPlaces = async () => {
  if (!db) {
    return [];
  }
  try {
    const querySnapshot = await db
      .collection('places')
      .where('visited', '==', 'Yes')
      .get();
    const placesArr = snapshotToArray(querySnapshot);
    return placesArr;
  } catch (e) {
    console.error('Error fetching visited places:', e);
    return [];
  }
};

/* eslint-disable */
const slugify = str => {
  const a = 'àáâäæãåāăąçćčđďèéêëēėęěğǵḧîïíīįìłḿñńǹňôöòóœøōõőṕŕřßśšşșťțûüùúūǘůűųẃẍÿýžźż·/_,:;';
  const b = 'aaaaaaaaaacccddeeeeeeeegghiiiiiilmnnnnoooooooooprrsssssttuuuuuuuuuwxyyzzz------';
  const p = new RegExp(a.split('').join('|'), 'g');

  return str
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(p, c => b.charAt(a.indexOf(c))) // Replace special characters
    .replace(/&/g, '-and-') // Replace & with 'and'
    .replace(/[^\w\-]+/g, '') // Remove all non-word characters
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
};
/* eslint-enable */

const addPlace = async place => {
  if (!db) {
    console.warn('Firebase is not configured. Set variables in .env to add places.');
    return;
  }
  try {
    await db
      .collection('places')
      .doc(place.id ? place.id : slugify(place.name))
      .set(place);
  } catch (e) {
    console.error('Error adding place:', e);
  }
};

const deletePlace = async place => {
  if (!db) {
    console.warn('Firebase is not configured. Set variables in .env to delete places.');
    return;
  }
  try {
    await db
      .collection('places')
      .doc(place.id)
      .delete();
  } catch (e) {
    console.error('Error deleting place:', e);
  }
};

const defaultTags = {
  type: {
    adventure: false,
    beach: false,
    city: false,
    ski: false,
  },
  temperature: {
    hot: false,
    cold: false,
    temperate: false,
  },
  flight: {
    long: false,
    medium: false,
    short: false,
  },
};

const defaultTagField = {
  type: '',
  temperature: '',
  flight: '',
};

const defaultPlace = {
  name: '',
  description: '',
  img: '',
  visited: 'No',
  visitedDate: '',
  tags: defaultTagField,
};

const getPlacesByTags = async tagsToQuery => {
  if (!db) {
    return [];
  }
  try {
    let query = db.collection('places').where('visited', '==', 'No');

    for (const key in tagsToQuery) {
      const value = tagsToQuery[key];
      if (value) {
        query = query.where(`tags.${key}`, '==', value);
      }
    }

    const querySnapshot = await query.get();
    const places = snapshotToArray(querySnapshot);
    return places;
  } catch (e) {
    console.error('Error querying places:', e);
    return [];
  }
};

const login = async ({ email, password }) => {
  if (!auth) {
    console.warn('Firebase Auth is not configured.');
    return;
  }
  try {
    await auth.signInWithEmailAndPassword(email, password);
  } catch (e) {
    const { code, message } = e;
    console.error('Login error:', code, message);
  }
};

const logout = async () => {
  if (!auth) {
    return;
  }
  try {
    await auth.signOut();
  } catch (e) {
    const { code, message } = e;
    console.error('Logout error:', code, message);
  }
};

export {
  EventBus,
  db,
  auth,
  isFirebaseConfigured,
  login,
  logout,
  snapshotToArray,
  defaultTags,
  defaultTagField,
  defaultPlace,
  addPlace,
  deletePlace,
  getPlacesByTags,
  getUnvisitedPlaces,
  getVisitedPlaces,
};
