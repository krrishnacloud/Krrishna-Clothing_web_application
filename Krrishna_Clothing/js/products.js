fetch("data/products.json")

.then(res => res.json())

.then(products => {

let container = document.getElementById("product-list")

if(!container) return

products.forEach(product => {

container.innerHTML += `

<div class="product">

<img src="${product.image}">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button onclick="addToCart(${product.id})">
Add to Cart
</button>

</div>

`

})

