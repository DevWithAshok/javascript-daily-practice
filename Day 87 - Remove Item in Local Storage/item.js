let nameEl = document.getElementById("name");
let inputValue = document.getElementById("inputValue");
let saveBtn = document.getElementById("saveBtn");
let resetBtn = document.getElementById("resetBtn");
saveBtn.onclick = function() {
    localStorage.setItem("name", inputValue.value);
    nameEl.textContent = inputValue.value;
};
resetBtn.onclick = function() {
    nameEl.textContent = "Varun";
    inputValue.value = "";
    localStorage.removeItem("name");
};
