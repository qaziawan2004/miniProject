// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBoIBD1KHiJhZO2n3GWQS9aUByzwxY4b4g",
  authDomain: "raatonkimhnat.firebaseapp.com",
  projectId: "raatonkimhnat",
  storageBucket: "raatonkimhnat.firebasestorage.app",
  messagingSenderId: "15757145019",
  appId: "1:15757145019:web:69dbfde47ba09d00360a9e",
  measurementId: "G-NX7DVFR6DK"
};

let emailEl = document.getElementById("email");
let passwordEl = document.getElementById("password");
let userNameEl = document.getElementById("user-name");
let message = document.getElementById("message");
let auth = firebase.auth();
const db = firebase.firestore();

function signUp() {
  auth
    .createUserWithEmailAndPassword(emailEl.value, passwordEl.value)
    .then((userCredential) => {
      // Signed in
      var user = userCredential.user;
      // ...
      //   console.log(user);
      localStorage.setItem("displayName", userNameEl.value);
      message.innerHTML = "User Created Successfully";
      message.style.color = "green";
      redirectToTodo();
    })
    .catch((error) => {
      var errorCode = error.code;
      var errorMessage = error.message;

      // ..
      message.innerHTML = errorCode + " " + errorMessage;
      message.style.color = "red";
    });
}

function signIn() {
  auth
    .signInWithEmailAndPassword(emailEl.value, passwordEl.value)
    .then((userCredential) => {
      // Signed in
      var user = userCredential.user;
      // ...
      //   console.log(user.uid);
      localStorage.setItem("displayName", userNameEl.value);
      message.innerHTML = "Signed in Successfully";
      message.style.color = "green";
      redirectToTodo();
    })
    .catch((error) => {
      var errorCode = error.code;
      var errorMessage = error.message;
      message.innerHTML = errorCode + " " + errorMessage;
      message.style.color = "red";
    });
}

function signOut() {
  localStorage.removeItem("displayName");
  auth
    .signOut()
    .then(() => {
      // Sign-out successful.
      window.location.href = "./index.html";
    })
    .catch((error) => {
      // An error happened.
      console.log(error);
    });
}

function redirectToTodo() {
  localStorage.setItem("uid", JSON.stringify(auth.currentUser));
  window.location.href = "./home.html";
}



// --- SIGN IN ---
function signIn() {
  auth.signInWithEmailAndPassword(emailEl.value, passwordEl.value)
    .then(() => {
      localStorage.setItem("displayName", userNameEl.value);
      message.innerHTML = "✅ Signed in successfully!";
      message.style.color = "green";

      setTimeout(() => {
        window.location.href = "home.html";
      }, 1000);
    })
    .catch((error) => {
      message.innerHTML = "❌ " + error.message;
      message.style.color = "red";
    });
}
