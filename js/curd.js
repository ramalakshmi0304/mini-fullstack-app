import { url } from '../js/metadata.js';

const nameInput = document.getElementById("name");
const addBtn = document.getElementById("addbtn");
const list = document.getElementById("list");

// Add data
addBtn.onclick = function () {
    const n = nameInput.value.trim();

    if (n === "") {
        alert("Please enter a name!");
        return;
    }

    fetch(`${url}.json`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: n })
    })
    .then(() => {
        nameInput.value = "";
        loadData();
    })
    .catch(err => console.log("Error:", err));
};

// Load data
function loadData() {
    fetch(`${url}.json`)
        .then(res => res.json())
        .then(data => {
            list.innerHTML = "";
            for (let key in data) {
                list.innerHTML += `<li>${data[key].name}</li>`;
            }
        })
        .catch(err => console.log("Error:", err));
}

loadData();


