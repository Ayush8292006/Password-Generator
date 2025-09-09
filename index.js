// fetch data 
const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");

const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const CopyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numberCheck = document.querySelector("#numbers");
const symbolCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateButton");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
const historyList = document.getElementById("password-history");
const symbols = '~!@#$%^&*()_-+={[}]|";:"<,>.?/';

let password = "";
let passwordLength = 10;
let checkCount = 0;
handleSlider();

// set password length 
function handleSlider() {
  inputSlider.value = passwordLength;
  lengthDisplay.innerHTML = passwordLength;
}

// set strength circle color
function setIndicator(color) {
  indicator.style.backgroundColor = color;
}

function getRandInteger(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}
function generateRandomNumber() {
  return getRandInteger(0, 10);
}
function generateLowerCase() {
  return String.fromCharCode(getRandInteger(97, 123));
}
function generateUpperCase() {
  return String.fromCharCode(getRandInteger(65, 91));
}
function generateSymbol() {
  const randNum = getRandInteger(0, symbols.length);
  return symbols.charAt(randNum);
}

function calcStrength() {
  let hasUpper = uppercaseCheck.checked;
  let hasLower = lowercaseCheck.checked;
  let hasNum = numberCheck.checked;
  let hasSym = symbolCheck.checked;

  if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
    setIndicator("#0f0"); // strong
  } else if ((hasLower || hasUpper) && (hasNum || hasSym) && passwordLength >= 6) {
    setIndicator("#ff0"); // medium
  } else {
    setIndicator("#f00"); // weak
  }
}

async function copyContent() {
  try {
    await navigator.clipboard.writeText(passwordDisplay.value);
    copyMsg.innerText = "copied";
  } catch (e) {
    copyMsg.innerText = "Failed";
  }
  copyMsg.classList.add("active");
  setTimeout(() => copyMsg.classList.remove("active"), 2000);
}

function shufflePassword(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array.join("");
}

function handleCheckBoxChange() {
  checkCount = 0;
  allCheckBox.forEach((checkbox) => {
    if (checkbox.checked) checkCount++;
  });
  if (passwordLength < checkCount) {
    passwordLength = checkCount;
    handleSlider();
  }
}
allCheckBox.forEach((checkbox) => checkbox.addEventListener("change", handleCheckBoxChange));
inputSlider.addEventListener("input", (e) => {
  passwordLength = e.target.value;
  handleSlider();
});
CopyBtn.addEventListener("click", () => {
  if (passwordDisplay.value) copyContent();
});

// Generate Button 
generateBtn.addEventListener("click", () => {
  if (checkCount <= 0) return;
  if (passwordLength < checkCount) {
    passwordLength = checkCount;
    handleSlider();
  }

  password = "";
  let funcArr = [];
  if (uppercaseCheck.checked) funcArr.push(generateUpperCase);
  if (lowercaseCheck.checked) funcArr.push(generateLowerCase);
  if (numberCheck.checked) funcArr.push(generateRandomNumber);
  if (symbolCheck.checked) funcArr.push(generateSymbol);

  for (let i = 0; i < funcArr.length; i++) password += funcArr[i]();
  for (let i = 0; i < passwordLength - funcArr.length; i++) {
    let randIndex = getRandInteger(0, funcArr.length);
    password += funcArr[randIndex]();
  }

  password = shufflePassword(Array.from(password));
  passwordDisplay.value = password;
  calcStrength();

  // 🔹 Add to history with Hide/Unhide + Delete buttons
  const li = document.createElement("li");

  const passSpan = document.createElement("span");
  passSpan.textContent = password;

  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "Hide";
  toggleBtn.classList.add("toggle-btn");

  toggleBtn.addEventListener("click", () => {
    if (passSpan.style.visibility === "hidden") {
      passSpan.style.visibility = "visible";
      toggleBtn.textContent = "Hide";
    } else {
      passSpan.style.visibility = "hidden";
      toggleBtn.textContent = "Unhide";
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", () => li.remove());

  li.appendChild(passSpan);
  li.appendChild(toggleBtn);
  li.appendChild(deleteBtn);
  historyList.prepend(li);
});
