let searchInput = document.getElementById("searchInput");
let searchResults = document.getElementById("searchResults");
let spinner = document.getElementById("spinner");

function inputResult(jsonData) {
    console.log(searchInput.value);
    searchResults.textContent = "";
    spinner.classList.remove("d-none");
    for (let i of jsonData) {
        spinner.classList.add("d-none");
        let div = document.createElement("div");
        let p_1 = document.createElement("p");
        let span_1 = document.createElement("span");
        let p_2 = document.createElement("p");
        let span_2 = document.createElement("span");
        div.id = "newBlock";
        p_1.id = "bikeName";
        span_1.id = "spanBike";
        p_2.id = "cityName";
        span_2.id = "spanCity";
        p_1.textContent = "Bike name:";
        span_1.textContent = i.name;
        span_2.textContent = i.city;
        p_2.textContent = "City:";
        div.classList.add("border");
        p_1.appendChild(span_1);
        p_2.appendChild(span_2);
        div.appendChild(p_1);
        div.appendChild(p_2);
        searchResults.appendChild(div);
    }
}

function createAndAppendElements(jsonData) {
    for (let i of jsonData) {
        let div = document.createElement("div");
        let p_1 = document.createElement("p");
        let span_1 = document.createElement("span");
        let p_2 = document.createElement("p");
        let span_2 = document.createElement("span");
        div.id = "newBlock";
        p_1.id = "bikeName";
        span_1.id = "spanBike";
        p_2.id = "cityName";
        span_2.id = "spanCity";
        p_1.textContent = "Bike name:";
        span_1.textContent = i.name;
        span_2.textContent = i.city;
        p_2.textContent = "City:";
        div.classList.add("border");
        p_1.appendChild(span_1);
        p_2.appendChild(span_2);
        div.appendChild(p_1);
        div.appendChild(p_2);
        searchResults.appendChild(div);
    }
}
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        let option = {
            method: "GET"
        };
        let url = "https://apis.ccbp.in/city-bikes?bike_name=" + String(searchInput.value);
        fetch(url, option)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                inputResult(jsonData);
            });
    }

});
let option = {
    method: "GET"
};
let url = "https://apis.ccbp.in/city-bikes?bike_name=";
fetch(url, option)
    .then(function(response) {
        return response.json();
    })
    .then(function(jsonData) {
        createAndAppendElements(jsonData);
        console.log(jsonData);
    });
