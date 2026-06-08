const { initializeApp } = require("firebase/app");
const { getFirestore, collection, getDocs, doc, updateDoc } = require("firebase/firestore");

const firebaseConfig = {
  apiKey: "AIzaSyCcsHKSyQ60ZbjVIJ33TOzi5T-4qwyZTLU",
  authDomain: "playstation-29e34.firebaseapp.com",
  projectId: "playstation-29e34",
  storageBucket: "playstation-29e34.firebasestorage.app",
  messagingSenderId: "959914316916",
  appId: "1:959914316916:web:e167e6e85055823a2b2d21"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function main() {
  console.log("Resetting all rooms to free...");
  const roomsCol = collection(db, "rooms");
  const snap = await getDocs(roomsCol);
  
  for (const roomDoc of snap.docs) {
    const data = roomDoc.data();
    console.log(`Resetting room: ${data.name} (ID: ${roomDoc.id})`);
    await updateDoc(doc(db, "rooms", roomDoc.id), {
      isBusy: false,
      sessionId: null,
      sessionStartedAt: null
    });
  }
  console.log("All rooms reset successfully!");
}

main().catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
