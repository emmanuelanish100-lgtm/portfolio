// Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-analytics.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDJ02ZV2VrJFz8NiaqmfhzeG9SLlHTW7AM",
  authDomain: "my-html-firebase-site.firebaseapp.com",
  databaseURL: "https://my-html-firebase-site-default-rtdb.firebaseio.com",
  projectId: "my-html-firebase-site",
  storageBucket: "my-html-firebase-site.firebasestorage.app",
  messagingSenderId: "33014970473",
  appId: "1:33014970473:web:90f96f309ab3d604408af8",
  measurementId: "G-4YEJMYPD9Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const database = getDatabase(app);

// Form reference
const contactForm = document.getElementById("contactForm");

// Submit event
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields");
    return;
  }

  // Push data to Firebase
  const feedbackRef = ref(database, "feedbacks");

  push(feedbackRef, {
    name: name,
    email: email,
    message: message,
    timestamp: new Date().toISOString()
  })
  .then(() => {
    alert("✅ Message sent successfully!");
    contactForm.reset();
  })
  .catch((error) => {
    alert("❌ Error sending message");
    console.error(error);
  });
});
