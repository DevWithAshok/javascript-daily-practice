let message = document.getElementById("message");
let place = document.getElementById("place");
let submitBtn = document.getElementById("submitBtn");
let fav = document.getElementById("fav");
submitBtn.onclick = function(event) {
    event.preventDefault();
    let selectedEl = document.querySelector('input[name="things"]:checked');
    place.textContent = selectedEl.value;
};
