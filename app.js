const form = document.getElementById("orderForm");
const table = document.getElementById("ordersTable");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput();
    const phone = phoneInput();
    const type = typeInput();
    const price = priceInput();

    table.innerHTML += `
        <tr>
            <td>${name}</td>
            <td>${phone}</td>
            <td>${type}</td>
            <td>${price}</td>
            <td>جديد</td>
        </tr>
    `;

    form.reset();
});

function nameInput() {
    return document.getElementById("name").value;
}
function phoneInput() {
    return document.getElementById("phone").value;
}
function typeInput() {
    return document.getElementById("type").value;
}
function priceInput() {
    return document.getElementById("price").value;
}