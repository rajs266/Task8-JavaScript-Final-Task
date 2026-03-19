let allProducts = [];
let mySelection = [];

function getItems() {
    let url = "https://fakestoreapi.com/products";

    fetch(url)
    .then((data) => {
        return data.json();
    })
    .then((jsData) => {
        allProducts = jsData;
        displayUI(allProducts);
        document.getElementById("loader").style.display = "none";
    })
    .catch((error) => {
        document.getElementById("loader").style.display = "none";
        document.getElementById("error-msg").style.display = "block";
    });
}

function displayUI(list) {
    let container = document.getElementById("products-box");
    container.innerHTML = "";

    list.forEach((c, i, t) => {
        let { id, title, price, image, rating } = c;

        let cardDiv = document.createElement("div");
        cardDiv.className = "card";
        cardDiv.innerHTML = `
            <img src="${image}">
            <p><b>${title.slice(0, 35)}...</b></p>
            <p style="color: #2980b9; font-size: 18px;">$${price}</p>
            <p>Rating: ${rating.rate}</p> 
            <button class="add-btn" onclick="addToCart(${id})">Add to Cart</button>
        `;
        container.appendChild(cardDiv);
    });
}

function filterNow() {
    let sValue = document.getElementById("find-input").value.toLowerCase();
    let cValue = document.getElementById("cat-list").value;

    let result = allProducts.filter((c, i, t) => {
        let nameMatch = c.title.toLowerCase().includes(sValue);
        let catMatch = (cValue === "all" || c.category === cValue);
        return nameMatch && catMatch;
    });
    displayUI(result);
}

function sortItems(mode) {
    let copy = [...allProducts];
    if(mode === 1) {
        copy.sort((a, b) => a.price - b.price);
    } else {
        copy.sort((a, b) => b.price - a.price);
    }
    displayUI(copy);
}

function addToCart(id) {
    let found = allProducts.find((c) => c.id === id);
    mySelection.push(found);
    updateCartUI();
}

function removeItem(index) {
    mySelection.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById("cart-count").innerText = mySelection.length;
    let listArea = document.getElementById("cart-items");
    listArea.innerHTML = "";
    let overAllTotal = mySelection.reduce((acc, c, i, t) => {
        return acc + c.price;
    }, 0);

    document.getElementById("final-total").innerText = "$" + overAllTotal.toFixed(2);

    mySelection.forEach((c, i) => {
        let row = document.createElement("div");
        row.className = "cart-row";
        row.innerHTML = `
            <span>${c.title.slice(0, 15)}...</span>
            <span>$${c.price}</span>
            <button class="btn-del" onclick="removeItem(${i})">Remove</button>
        `;
        listArea.appendChild(row);
    });
}

getItems();