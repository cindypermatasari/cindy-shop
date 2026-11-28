// Cindy Shop - katalog demo. Ubah nomor WhatsApp di bawah bila diperlukan.
const WHATSAPP_NUMBER = "6285211776402";
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
let activeCategory = "Semua";
let cart = JSON.parse(localStorage.getItem("cindyShopCart") || "[]");
const $ = s => document.querySelector(s);
const grid = $("#productGrid"), pills = $("#categoryPills");
const categories = ["Semua", ...new Set(PRODUCTS.map(p=>p.category))];

function renderCategories(){
  pills.innerHTML = categories.map(c=>`<button class="category-pill ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
  pills.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;renderCategories();renderProducts()}));
}
function productVisual(p){
  const tone=(p.id-1)%4;
  return `<div class="product-visual" data-tone="${tone}"><span class="visual-label">${p.category.replace(" & "," &<br>")}</span><button class="quick-add" data-add="${p.id}">+ Keranjang</button></div>`;
}
function filteredProducts(){
  const q=$("#searchInput").value.trim().toLowerCase();
  let list=PRODUCTS.filter(p=>(activeCategory==="Semua"||p.category===activeCategory) && (p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
  const sort=$("#sortSelect").value;
  if(sort==="low")list.sort((a,b)=>a.price-b.price);
  if(sort==="high")list.sort((a,b)=>b.price-a.price);
  if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function renderProducts(){
  const list=filteredProducts();
  $("#resultCount").textContent=`Menampilkan ${list.length} dari ${PRODUCTS.length} produk`;
  grid.innerHTML=list.map(p=>`<article class="product-card"><div onclick="openProduct(${p.id})">${productVisual(p).replaceAll(`data-add="${p.id}"`,`data-add="${p.id}"`)}</div><div class="product-info" onclick="openProduct(${p.id})"><span class="product-category">${p.category}</span><h3 class="product-name">${p.name}</h3><span class="product-price">${rupiah(p.price)}</span></div></article>`).join("");
  grid.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();addToCart(Number(b.dataset.add))}));
}
function saveCart(){localStorage.setItem("cindyShopCart",JSON.stringify(cart));renderCart()}
function addToCart(id,size="All Size",color="Cream"){
  const p=PRODUCTS.find(x=>x.id===id); if(!p)return;
  const key=`${id}-${size}-${color}`; const item=cart.find(x=>x.key===key);
  if(item)item.qty++;else cart.push({key,id,size,color,qty:1});
  saveCart();showToast(`${p.name} ditambahkan ke keranjang`);
}
function renderCart(){
  $("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  const el=$("#cartItems");
  if(!cart.length){el.innerHTML='<div class="empty-cart">Keranjangmu masih kosong.<br>Yuk, temukan produk favoritmu.</div>'}
  else el.innerHTML=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `<div class="cart-row"><div class="cart-thumb">CS</div><div><h4>${p.name}</h4><small>${x.size} · ${x.color} · ${rupiah(p.price)}</small><div class="qty-controls"><button data-qty="${x.key}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${x.key}" data-delta="1">+</button></div></div><button class="remove-btn" data-remove="${x.key}">Hapus</button></div>`}).join("");
  $("#cartTotal").textContent=rupiah(cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0));
  el.querySelectorAll("[data-qty]").forEach(b=>b.onclick=()=>{const x=cart.find(i=>i.key===b.dataset.qty);x.qty+=Number(b.dataset.delta);if(x.qty<1)cart=cart.filter(i=>i!==x);saveCart()});
  el.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart=cart.filter(i=>i.key!==b.dataset.remove);saveCart()});
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#overlay").classList.add("show");$("#cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show");$("#cartDrawer").setAttribute("aria-hidden","true")}
function checkout(){
  if(!cart.length){showToast("Keranjang masih kosong");return}
  const lines=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `- ${p.name} | ${x.size} | ${x.color} | ${x.qty} x ${rupiah(p.price)} = ${rupiah(p.price*x.qty)}`});
  const total=cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);
  const msg=`Halo Cindy Shop, saya ingin memesan:%0A${encodeURIComponent(lines.join("\n"))}%0A%0ATotal sementara: ${encodeURIComponent(rupiah(total))}%0A%0AMohon konfirmasi stok, ongkir, dan metode pembayaran.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank","noopener");
}
function openProduct(id){
  const p=PRODUCTS.find(x=>x.id===id);if(!p)return;
  $("#dialogContent").innerHTML=`<div class="dialog-layout"><div class="product-visual" data-tone="${(p.id-1)%4}"><span class="visual-label">${p.category}</span></div><div><span class="product-category">${p.category}</span><h2>${p.name}</h2><strong>${rupiah(p.price)}</strong><p>${p.description}</p><label>Ukuran<select id="productSize">${p.sizes.map(s=>`<option>${s}</option>`).join("")}</select></label><label>Warna<select id="productColor">${p.colors.map(s=>`<option>${s}</option>`).join("")}</select></label><button class="primary-btn" id="dialogAdd">Tambah ke keranjang ↗</button></div></div>`;
  $("#productDialog").showModal();
  $("#dialogAdd").onclick=()=>{addToCart(p.id,$("#productSize").value,$("#productColor").value);$("#productDialog").close()};
}
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
$("#searchInput").addEventListener("input",renderProducts);
$("#sortSelect").addEventListener("change",renderProducts);
$("#resetFilters").onclick=()=>{$("#searchInput").value="";$("#sortSelect").value="featured";activeCategory="Semua";renderCategories();renderProducts()};
$("#openCart").onclick=openCart;$("#closeCart").onclick=closeCart;$("#overlay").onclick=closeCart;$("#checkoutBtn").onclick=checkout;
$("#closeDialog").onclick=()=>$("#productDialog").close();
$("#contactWhatsapp").href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo Cindy Shop, saya ingin bertanya tentang produk.")}`;
$("#year").textContent=new Date().getFullYear();
$("#menuToggle").onclick=()=>$(".desktop-nav").classList.toggle("open");
$("#searchToggle").onclick=()=>{$("#searchInput").focus();$("#catalog").scrollIntoView({behavior:"smooth"})};
renderCategories();renderProducts();renderCart();
window.openProduct=openProduct;
