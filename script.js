// DATA PRODUK
const products = [
  {
    id:1,
    title:"RELATIONSIT",
    price:100000,
    img:"p1.jpg",
    desc:"Kaos premium dengan printing high-detail."
  },
  {
    id:2,
    title:"001",
    price:100000,
    img:"p2.jpg",
    desc:"Kaos premium dengan printing high-detail."
  },
  {
    id:3,
    title:"002",
    price:100000,
    img:"p3.jpg",
    desc:"Kaos premium dengan printing high-detail."
  },
  {
    id:4,
    title:"003",
    price:100000,
    img:"p3.jpg",
    desc:"Kaos premium dengan printing high-detail."
  }
];

// RENDER PRODUK
const productGrid = document.querySelector("#productGrid");
products.forEach(p=>{
  productGrid.innerHTML += `
    <div class="product-card" onclick="openModal(${p.id})">
      <img src="${p.img}">
      <div class="product-meta">
        <h3 class="product-title">${p.title}</h3>
        <p class="product-price">Rp ${p.price.toLocaleString()}</p>
      </div>
    </div>
  `;
});

// MODAL
const modal = document.querySelector("#productModal");
const closeModalBtn = document.querySelector("#closeModal");

function openModal(id){
  const p = products.find(x=>x.id===id);
  document.querySelector("#modalImg").src = p.img;
  document.querySelector("#modalTitle").textContent = p.title;
  document.querySelector("#modalPrice").textContent = "Rp " + p.price.toLocaleString();
  document.querySelector("#modalDesc").textContent = p.desc;
  document.querySelector("#addToCartBtn").setAttribute("data-id", p.id);
  modal.classList.remove("hidden");
}
closeModalBtn.onclick = ()=> modal.classList.add("hidden");
modal.onclick = e => { if(e.target === modal) modal.classList.add("hidden"); };

// CART SYSTEM
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
const cartDrawer = document.querySelector("#cartDrawer");
const openCart = document.querySelector("#openCart");
const closeCart = document.querySelector("#closeCart");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");

openCart.onclick = ()=> cartDrawer.classList.add("show");
closeCart.onclick = ()=> cartDrawer.classList.remove("show");

// ADD TO CART
document.querySelector("#addToCartBtn").onclick = function(){
  const id = Number(this.getAttribute("data-id"));
  const qty = Number(document.querySelector("#modalQty").value);
  const product = products.find(p=>p.id===id);

  // cek apakah sudah ada
  let item = cart.find(c=>c.id===id);
  if(item){
    item.qty += qty;
  } else {
    cart.push({id:product.id,title:product.title,price:product.price,img:product.img,qty:qty});
  }

  saveCart();
  renderCart();
  modal.classList.add("hidden");
  cartDrawer.classList.add("show");
};

// RENDER CART
function renderCart(){
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item=>{
    total += item.price * item.qty;
    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}">
        <div>
          <p>${item.title}</p>
          <p>Rp ${(item.price * item.qty).toLocaleString()}</p>
          <div style="margin-top:5px;">
            <button onclick="updateQty(${item.id}, -1)">-</button>
            <span style="margin:0 8px;">${item.qty}</span>
            <button onclick="updateQty(${item.id}, 1)">+</button>
            <button onclick="removeItem(${item.id})" style="margin-left:10px;color:red;">x</button>
          </div>
        </div>
      </div>
    `;
  });

  cartTotal.textContent = "Rp " + total.toLocaleString();
}

// UPDATE QTY
function updateQty(id,delta){
  let item = cart.find(c=>c.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(c=>c.id!==id);
  saveCart();
  renderCart();
}

// REMOVE ITEM
function removeItem(id){
  cart = cart.filter(c=>c.id!==id);
  saveCart();
  renderCart();
}

// SAVE CART TO LOCALSTORAGE
function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

renderCart();
document.querySelector("#year").textContent = new Date().getFullYear();
