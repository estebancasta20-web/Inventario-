const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_DOMINIO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_BUCKET",
  messagingSenderId: "NUMERO",
  appId: "ID"
};

firebase.initializeApp(firebaseConfig);
db = firebase.firestore();
