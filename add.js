let age;
let voterMessage;

document.getElementById("checkVoterBtn").addEventListener("click", function() {
  checkVoterEligibility();
});

function checkVoterEligibility() {
  age = Number(document.getElementById("age").value);

  if (age >= 18) {
    voterMessage = "You are eligible to vote.";
  } else if (age >= 0 && age < 18) {
    voterMessage = "You are not eligible to vote yet.";
  } else {
    voterMessage = "Please enter a valid age.";
  }

  document.getElementById("voterResult").innerHTML =
    "Age: " + age + "<br>" + voterMessage;
}

function add() {
  let a = 5, b = 6;
  let c = a + b;
  return c;
}
function displaySum() {
  const total = add();
  document.getElementById("toggleText1").innerHTML = "Sum: " + total;
}

function subtract() {
  let a = 2, b = 3;
  return a - b;
}
function displaySub() {
  document.getElementById("toggleText2").innerHTML = "Difference: " + subtract();
}

function multiply() {
  let a = 2, b = 3;
  return a * b;
}
function displayMul() {
  document.getElementById("toggleText3").innerHTML = "Product: " + multiply();
}

function divide() {
  let a = 6, b = 3;
  return a / b;
}
function displayDiv() {
  document.getElementById("toggleText4").innerHTML = "Quotient: " + divide();
}





