// form.js
import { db } from "./script.js";
import {
  ref,
  push,
  set,
  update,
  remove,
  onValue,
  get,
  child
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

/* -------------------------
   DOM references
   ------------------------- */
const codeInput = document.getElementById("productCode");
const checkBtn = document.getElementById("checkBtn");
const saveProductBtn = document.getElementById("saveProductBtn");
const resultBox = document.getElementById("result");
const dbOutput = document.getElementById("dbOutput");
const demoUsersPre = document.getElementById("demoUsersPre");

// Admin form elements
const userForm = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const userIdInput = document.getElementById("userId");
const userTableBody = document.getElementById("userTableBody");

// Camera
const scanBtn = document.getElementById("scanBtn");
const closeCameraBtn = document.getElementById("closeCamera");
let stream;

/* -------------------------
   Products: load codes from DB
   ------------------------- */
let realCodes = [];

// Subscribe to /products and keep realCodes updated
const productsRef = ref(db, "products/");
onValue(productsRef, (snapshot) => {
  realCodes = [];
  const raw = snapshot.val();
  if (raw) {
    // snapshot is an object of pushed keys; each should have .code
    Object.keys(raw).forEach(k => {
      const item = raw[k];
      if (item && item.code) realCodes.push(item.code.toString().toUpperCase());
    });
  }
  // show pretty JSON in dbOutput
  dbOutput.textContent = JSON.stringify(raw, null, 2) || "No products yet.";
  console.log("Loaded product codes:", realCodes);
});

/* -------------------------
   Product check logic
   ------------------------- */
checkBtn.addEventListener("click", () => {
  const code = codeInput.value.trim().toUpperCase();

  if (code === "") {
    showResult("⚠️ Please enter a product code.", "#fff3cd", "#856404");
    return;
  }

  if (realCodes.length === 0) {
    showResult("⚠️ Product list loading... try again in a moment.", "#fff3cd", "#856404");
    return;
  }

  if (realCodes.includes(code)) {
    showResult("✅ Product is REAL.", "#d4edda", "#155724");
  } else {
    showResult("❌ Product is FAKE.", "#f8d7da", "#721c24");
  }
});

function showResult(text, bg, color) {
  resultBox.textContent = text;
  resultBox.style.backgroundColor = bg;
  resultBox.style.color = color;
  resultBox.style.border = "1px solid #ccc";
}

/* -------------------------
   Save product to DB
   ------------------------- */
saveProductBtn.addEventListener("click", async () => {
  const code = codeInput.value.trim();
  if (!code) {
    alert("Enter a product code before saving.");
    return;
  }

  const productRef = ref(db, "products/");
  const newRef = push(productRef);
  const status = realCodes.includes(code.toUpperCase()) ? "REAL" : "FAKE";

  set(newRef, {
    code: code,
    status: status,
    timestamp: Date.now()
  })
  .then(() => {
    alert("Product saved to database (" + status + ").");
    codeInput.value = "";
  })
  .catch(err => alert("Error saving product: " + err));
});

/* -------------------------
   Admin CRUD (admin/)
   ------------------------- */
// Listen for admin changes and render table
const adminRef = ref(db, "admin/");
onValue(adminRef, (snapshot) => {
  userTableBody.innerHTML = "";
  const raw = snapshot.val();
  if (!raw) {
    userTableBody.innerHTML = `<tr><td colspan="3" style="padding:8px;border:1px solid #ccc;">No admin users</td></tr>`;
    return;
  }
  Object.keys(raw).forEach(key => {
    const u = raw[key];
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td style="padding:8px;border:1px solid #ccc;">${escapeHtml(u.name)}</td>
      <td style="padding:8px;border:1px solid #ccc;">${escapeHtml(u.email)}</td>
      <td style="padding:8px;border:1px solid #ccc;">
        <button class="button" data-edit="${key}">Edit</button>
        <button class="button" data-delete="${key}">Delete</button>
      </td>
    `;
    userTableBody.appendChild(tr);
  });

  // wire up edit/delete buttons (delegation)
  userTableBody.querySelectorAll('button[data-edit]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-edit');
      const user = raw[id];
      nameInput.value = user.name;
      emailInput.value = user.email;
      userIdInput.value = id;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });

  userTableBody.querySelectorAll('button[data-delete]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-delete');
      if (confirm("Delete this admin user?")) {
        remove(ref(db, "admin/" + id));
      }
    };
  });
});

// Submit admin form (add or update)
userForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const userId = userIdInput.value;

  if (!name || !email) {
    alert("Provide name and email.");
    return;
  }

  if (userId) {
    // update
    update(ref(db, "admin/" + userId), { name, email })
      .then(() => {
        alert("Admin updated.");
        userForm.reset();
        userIdInput.value = "";
      })
      .catch(err => alert("Update failed: " + err));
  } else {
    const newRef = push(ref(db, "admin/"));
    set(newRef, { name, email })
      .then(() => {
        alert("Admin saved.");
        userForm.reset();
      })
      .catch(err => alert("Save failed: " + err));
  }
});

document.getElementById("resetForm").addEventListener("click", () => {
  userForm.reset();
  userIdInput.value = "";
});

/* -------------------------
   Demo users display (reads /users/)
   ------------------------- */
const usersRef = ref(db, "users/");
onValue(usersRef, (snapshot) => {
  const val = snapshot.val();
  demoUsersPre.textContent = val ? JSON.stringify(val, null, 2) : "No demo users found.";
});

/* -------------------------
   Camera handling (basic)
   ------------------------- */
scanBtn.addEventListener("click", async () => {
  document.getElementById("camera-container").style.display = "block";
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    const cam = document.getElementById("camera");
    cam.srcObject = stream;
    cam.play();
  } catch (err) {
    alert("Camera access denied or not available.");
    console.error(err);
  }
});

closeCameraBtn.addEventListener("click", () => {
  document.getElementById("camera-container").style.display = "none";
  if (stream) {
    stream.getTracks().forEach(t => t.stop());
  }
});

/* -------------------------
   Utility: simple escape to prevent injection in the tiny table
   ------------------------- */
function escapeHtml(str) {
  if (!str) return "";
  return str.toString()
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
