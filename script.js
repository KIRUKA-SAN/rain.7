const nameInput = document.querySelector("#name");
const priceInput = document.querySelector("#price");
const imgInput = document.querySelector("#img");
const categoryInput = document.querySelector("#category");
const commentInput = document.querySelector("#comment");

const addBtn = document.querySelector("#read");
const container = document.querySelector(".container");

addBtn.addEventListener("click", () => {
    if (!nameInput.value.trim()) return;

    const product = {
        id: Date.now(),
        name: nameInput.value,
        price: priceInput.value,
        img: imgInput.value,
        category: categoryInput.value,
        comment: commentInput.value
    };

    const data = JSON.parse(localStorage.getItem("pink")) || [];
    data.push(product);
    localStorage.setItem("pink", JSON.stringify(data));

    clear();
    render();
});

function render() {
    container.innerHTML = "";
    const data = JSON.parse(localStorage.getItem("pink")) || [];

    data.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${item.img}">
            <h2>${item.name}</h2>
            <p>${item.price}</p>
            <p>${item.category}</p>
            <p>${item.comment}</p>
            <button class="del">Delete</button>
        `;

        card.querySelector(".del").onclick = () => {
            deleteItem(item.id);
        };

        container.append(card);
    });
}

function deleteItem(id) {
    let data = JSON.parse(localStorage.getItem("pink")) || [];
    data = data.filter(el => el.id !== id);
    localStorage.setItem("pink", JSON.stringify(data));
    render();
}

function clear() {
    nameInput.value = "";
    priceInput.value = "";
    imgInput.value = "";
    categoryInput.value = "";
    commentInput.value = "";
}

render();
