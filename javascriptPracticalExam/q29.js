const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000
    },
    {
        id: 2,
        name: "Mobile",
        price: 20000
    },
    {
        id: 3,
        name: "Headphones",
        price: 2000
    },
    {
        id: 4,
        name: "Keyboard",
        price: 1500
    }
];

const productList = document.getElementById("productList");
const cartList = document.getElementById("cartList");
const totalPrice = document.getElementById("totalPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {

    productList.innerHTML = "";

    products.forEach((product) => {

        productList.innerHTML += `
            <div class="product">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;

    });
}

function addToCart(productId) {

    const product = products.find((item) => item.id === productId);

    const existingProduct = cart.find((item) => item.id === productId);

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();

    displayCart();
}

function removeFromCart(productId) {

    cart = cart.filter((item) => item.id !== productId);

    saveCart();

    displayCart();
}

function calculateTotal() {

    return cart.reduce((total, item) => {

        return total + (item.price * item.quantity);

    }, 0);

}

function displayCart() {

    cartList.innerHTML = "";

    if (cart.length === 0) {

        cartList.innerHTML = "<p>Your cart is empty!</p>";

    }

    cart.forEach((item) => {

        cartList.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Subtotal: ₹${item.price * item.quantity}</p>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>
        `;

    });

    totalPrice.textContent = calculateTotal();

}

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}

displayProducts();

displayCart();