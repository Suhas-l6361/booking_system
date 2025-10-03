import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDlm0T-Fr33m5L7Td-IixUuwTz8Lyd7kMo",
    authDomain: "project-892f5.firebaseapp.com",
    projectId: "project-892f5",
    storageBucket: "project-892f5.firebasestorage.app",
    messagingSenderId: "265228221098",
    appId: "1:265228221098:web:be8c2c734b94a100c42ed3"
  };
  

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth();

  document.getElementById('signIn').addEventListener('submit',function(event){
    event.preventDefault();
    const emailSignin=document.getElementById('email').value;
    const password=document.getElementById('password').value;
  createUserWithEmailAndPassword(auth, emailSignin, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    alert("Created user");
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert("user already exists");
    // ..
  });
  })