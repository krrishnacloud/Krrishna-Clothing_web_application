const searchInput = document.getElementById("search")

if(searchInput){

searchInput.addEventListener("keyup", function(){

let value = searchInput.value.toLowerCase()

fetch("data/products.json")

.then(res => res.json())

.then(products => {

let container = document.getElementById("product-list")

if(!container) return

container.innerHTML=""

products
.filter(p => p.name.toLowerCase().includes(value))
.forEach(product => {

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

})

})

