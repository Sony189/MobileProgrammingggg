// Keep reference to current camera stream
let currentStream = null;

// Switch between screens
function go(screenId) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

// ========= PRODUCT CODE CHECK =========
function checkProduct() {
  const input = document.getElementById("productCode");
  const code = input.value.trim().toUpperCase();

  if (!code) {
    alert("Please enter a product code.");
    return;
  }

  // Simple fake rule: if code contains "FAKE" -> fake product
  if (code.includes("FAKE")) {
    go("fake");
  } else {
    go("genuine");
  }
}

// ========= CAMERA HANDLING =========

// start camera & go to scan screen
async function openScanner() {
  go("scan");

  const video = document.getElementById("camera");

  // stop any previous stream
  stopCameraStream();

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Camera API not supported in this browser.");
    go("home");
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" }, // rear camera on phones
      audio: false,
    });

    currentStream = stream;
    video.srcObject = stream;
  } catch (err) {
    console.error(err);
    alert("Unable to access camera. Please check permissions.");
    go("home");
  }
}

// stop only the stream (helper)
function stopCameraStream() {
  if (currentStream) {
    currentStream.getTracks().forEach((track) => track.stop());
    currentStream = null;
  }

  const video = document.getElementById("camera");
  if (video) {
    video.srcObject = null;
  }
}

// button: stop camera + go back home
function stopCamera() {
  stopCameraStream();
  go("home");
}

// simulate scan result (until real barcode logic is added)
function mockScan() {
  // stop camera but stay on result screen
  stopCameraStream();

  const isFake = Math.random() < 0.5;
  if (isFake) {
    go("fake");
  } else {
    go("genuine");
  }
}


