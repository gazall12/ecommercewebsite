let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    document.getElementById("cartCount").innerText = cart.length;
    alert(name + " added to cart!");
}

function openCart() {
    document.getElementById("cartPopup").style.right = "0px";
    displayCart();
}

function closeCart() {
    document.getElementById("cartPopup").style.right = "-400px";
}

function displayCart() {
    let cartItemsDiv = document.getElementById("cartItems");
    cartItemsDiv.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price;
        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <strong>${item.name}</strong><br>
                Price: ₹${item.price}
            </div>
        `;
    });

    document.getElementById("totalAmount").innerText = total;
}
