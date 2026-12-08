let saveBtn = document.getElementById("saveBtn");
let textarea = document.getElementById("textarea");
saveBtn.onclick = function() {
    if (textarea.value !== "") {
        localStorage.setItem("yourStory", textarea.value);
    }
};
