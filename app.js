const products=[
{id:1,name:"Wireless Headphones",category:"Tech",price:1499,emoji:"🎧",desc:"Clear sound for everyday listening."},
{id:2,name:"Smart Watch",category:"Tech",price:2199,emoji:"⌚",desc:"A simple companion for your day."},
{id:3,name:"Desk Lamp",category:"Home",price:799,emoji:"💡",desc:"Warm light for work and study."},
{id:4,name:"Travel Backpack",category:"Accessories",price:1199,emoji:"🎒",desc:"Roomy, practical and lightweight."},
{id:5,name:"Coffee Mug",category:"Home",price:299,emoji:"☕",desc:"Your favourite drink, your way."},
{id:6,name:"Classic Sunglasses",category:"Accessories",price:599,emoji:"🕶️",desc:"A clean look for sunny days."}
];
let cart=JSON.parse(localStorage.getItem("shoplite-cart")||"{}");
let wishlist=JSON.parse(localStorage.getItem("shoplite-wishlist")||"[]");
const $=id=>document.getElementById(id);
const money=n=>"₹"+n.toLocaleString("en-IN");
function save(){localStorage.setItem("shoplite-cart",JSON.stringify(cart));localStorage.setItem("shoplite-wishlist",JSON.stringify(wishlist))}
function renderProducts(){
 let list=products.filter(p=>( $("categoryFilter").value==="all"||p.category===$("categoryFilter").value)&&(`${p.name} ${p.category}`.toLowerCase().includes($("searchInput").value.toLowerCase())));
 if($("sortSelect").value==="low")list.sort((a,b)=>a.price-b.price);
 if($("sortSelect").value==="high")list.sort((a,b)=>b.price-a.price);
 $("resultCount").textContent=`${list.length} product${list.length===1?"":"s"}`;
 $("productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-art">${p.emoji}</div><div class="product-info"><div class="product-meta"><span class="category">${p.category}</span><button class="heart ${wishlist.includes(p.id)?"active":""}" onclick="toggleWish(${p.id})" aria-label="Toggle wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div><h3>${p.name}</h3><p>${p.desc}</p><div class="buy-row"><span class="price">${money(p.price)}</span><button class="add-button" onclick="addToCart(${p.id})">＋ Add</button></div></div></article>`).join(""):`<p class="empty">No products found. Try another search.</p>`;
}
function renderCart(){
 const entries=Object.entries(cart).filter(([id,q])=>q>0);
 $("cartCount").textContent=entries.reduce((s,[id,q])=>s+q,0);
 $("cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `<div class="cart-item"><div class="cart-emoji">${p.emoji}</div><div class="cart-item-info"><strong>${p.name}</strong><small>${money(p.price)} each</small><div class="quantity"><button onclick="changeQty(${id},-1)" aria-label="Decrease quantity">−</button><span>${q}</span><button onclick="changeQty(${id},1)" aria-label="Increase quantity">＋</button></div></div><strong>${money(p.price*q)}</strong></div>`}).join(""):`<div class="empty">Your cart is empty.<br><br>Find something you love!</div>`;
 $("cartTotal").textContent=money(entries.reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0));
}
function addToCart(id){cart[id]=(cart[id]||0)+1;save();renderCart();showToast("Added to your cart!")}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];save();renderCart()}
function toggleWish(id){wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();renderProducts();showToast(wishlist.includes(id)?"Saved to wishlist":"Removed from wishlist")}
function showToast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$("toast").classList.remove("show"),1900)}
function openCart(){$("cartPanel").classList.add("open");$("overlay").classList.add("show");$("cartPanel").setAttribute("aria-hidden","false")}
function closeCart(){$("cartPanel").classList.remove("open");$("overlay").classList.remove("show");$("cartPanel").setAttribute("aria-hidden","true")}
$("searchInput").addEventListener("input",renderProducts);
$("categoryFilter").addEventListener("change",renderProducts);
$("sortSelect").addEventListener("change",renderProducts);
$("cartToggle").addEventListener("click",openCart);
$("cartClose").addEventListener("click",closeCart);
$("overlay").addEventListener("click",closeCart);
$("checkoutButton").addEventListener("click",()=>{if(!Object.keys(cart).length){showToast("Your cart is empty");return}alert("Thank you! This is a demo checkout. No payment was taken.");cart={};save();renderCart();closeCart()});
renderProducts();renderCart();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(err=>console.log("Service worker registration failed:",err)))}
