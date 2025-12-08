// Firebase Setup
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAUo4hnPrEBTfhHN6zfSvSsnvC56MvotIQ",
  authDomain: "fake-product-detection-a-ae674.firebaseapp.com",
  databaseURL: "https://fake-product-detection-a-ae674-default-rtdb.firebaseio.com",
  projectId: "fake-product-detection-a-ae674",
  storageBucket: "fake-product-detection-a-ae674.appspot.com",
  messagingSenderId: "303484259356",
  appId: "1:303484259356:web:80cf5095127e8be347a3d9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Reference to products in DB
const productsRef = ref(db, 'products');

// Add Product
document.getElementById("addProductBtn").addEventListener("click", () => {
    const name = document.getElementById("productName").value.trim();
    const owner = document.getElementById("owner").value.trim();
    const status = document.getElementById("status").value;

    if (!name || !owner || !status) return alert("All fields are required!");

    push(productsRef, { productName: name, owner, status });

    document.getElementById("productName").value = "";
    document.getElementById("owner").value = "";
    document.getElementById("status").value = "";
});

// Display Products
const productList = document.getElementById("productList");

onValue(productsRef, (snapshot) => {
    productList.innerHTML = "";
    snapshot.forEach(child => {
        const data = child.val();
        const li = document.createElement("li");
        li.textContent = `${data.productName} | Owner: ${data.owner} | Status: ${data.status}`;
        productList.appendChild(li);
    });
});
