(() => {
 const cfg=window.STORE_CONFIG||{}, products=window.PRODUCTS||[];
 const $=s=>document.querySelector(s), money=n=>`${cfg.currency||"S/"} ${Number(n).toFixed(2)}`;
 let cart=JSON.parse(localStorage.getItem("casanova-cart")||"{}"), category="Todos", query="", sort="featured";
 const grid=$("#productGrid"), filters=$("#categoryFilters"), drawer=$("#cartDrawer"), overlay=$("#overlay");
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function save(){localStorage.setItem("casanova-cart",JSON.stringify(cart));renderCart();}
 function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
 function renderFilters(){const cats=["Todos",...new Set(products.map(p=>p.category))];filters.innerHTML=cats.map(c=>`<button class="filter ${category===c?"active":""}" data-category="${esc(c)}">${esc(c)}</button>`).join("");}
 function renderProducts(){
  let list=products.filter(p=>(category==="Todos"||p.category===category)&&(`${p.name} ${p.description} ${p.category}`).toLowerCase().includes(query));
  if(sort==="low")list.sort((a,b)=>a.price-b.price);else if(sort==="high")list.sort((a,b)=>b.price-a.price);else if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));else list.sort((a,b)=>Number(b.featured)-Number(a.featured));
  grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-photo"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('no-image')">${p.badge?`<span class="product-badge">${esc(p.badge)}</span>`:""}<button class="quick-add" data-add="${p.id}" aria-label="Agregar ${esc(p.name)}">+</button></div><div class="product-details"><small>${esc(p.category)}</small><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="price-row"><strong>${money(p.price)}</strong>${p.oldPrice?`<del>${money(p.oldPrice)}</del>`:""}</div></div></article>`).join("");
  $("#emptyState").classList.toggle("hidden",list.length!==0);
 }
 function renderCart(){
  const entries=Object.entries(cart).map(([id,qty])=>({p:products.find(p=>p.id===Number(id)),qty})).filter(x=>x.p);
  const count=entries.reduce((n,x)=>n+x.qty,0),total=entries.reduce((n,x)=>n+x.p.price*x.qty,0);
  $("#cartCount").textContent=count;$("#cartTotal").textContent=money(total);
  $("#cartItems").innerHTML=entries.length?entries.map(({p,qty})=>`<div class="cart-item"><img src="${esc(p.image)}" alt=""><div class="cart-item-info"><b>${esc(p.name)}</b><small>${money(p.price)}</small><div class="qty"><button data-qty="${p.id}" data-delta="-1" aria-label="Quitar uno">−</button><span>${qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Agregar uno">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Eliminar">×</button></div>`).join(""):'<div class="cart-empty"><span>♡</span><h3>Tu carrito está vacío</h3><p>Agrega productos que te gusten y aparecerán aquí.</p></div>';
  $("#checkoutBtn").disabled=!entries.length;$("#clearCart").disabled=!entries.length;
 }
 function openCart(){drawer.classList.add("open");overlay.classList.remove("hidden");drawer.setAttribute("aria-hidden","false");document.body.classList.add("locked");}
 function closeCart(){drawer.classList.remove("open");overlay.classList.add("hidden");drawer.setAttribute("aria-hidden","true");document.body.classList.remove("locked");}
 function whatsapp(text){const number=String(cfg.whatsapp||"").replace(/\D/g,"");if(!number||number==="51999999999"){toast("Configura tu número de WhatsApp en assets/config.js");return;}window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`,"_blank","noopener");}
 document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");if(add){const id=Number(add.dataset.add);cart[id]=(cart[id]||0)+1;save();toast("Producto agregado al carrito");}
  const qty=e.target.closest("[data-qty]");if(qty){const id=qty.dataset.qty;cart[id]=(cart[id]||0)+Number(qty.dataset.delta);if(cart[id]<=0)delete cart[id];save();}
  const rem=e.target.closest("[data-remove]");if(rem){delete cart[rem.dataset.remove];save();}
  const cat=e.target.closest("[data-category]");if(cat){category=cat.dataset.category;renderFilters();renderProducts();}
 });
 $("#searchInput").addEventListener("input",e=>{query=e.target.value.toLowerCase().trim();renderProducts();});
 $("#sortSelect").addEventListener("change",e=>{sort=e.target.value;renderProducts();});
 $("#openCart").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);
 $("#clearCart").addEventListener("click",()=>{cart={};save();});
 $("#checkoutBtn").addEventListener("click",()=>{
  const lines=Object.entries(cart).map(([id,qty])=>{const p=products.find(x=>x.id===Number(id));return p?`• ${p.name} x ${qty} — ${money(p.price*qty)}`:"";}).filter(Boolean);
  const total=Object.entries(cart).reduce((n,[id,q])=>n+(products.find(p=>p.id===Number(id))?.price||0)*q,0);
  whatsapp(`Hola, quiero realizar este pedido:\n${lines.join("\n")}\n\nTOTAL: ${money(total)}\n\nPor favor, confirmen disponibilidad, entrega y medios de pago.`);
 });
 $("#contactWhatsApp").addEventListener("click",()=>whatsapp(cfg.welcomeMessage||"Hola, quisiera información."));
 $("#storeName").textContent=cfg.name||"TIENDA";$("#footerStoreName").textContent=cfg.name||"TIENDA";$("#footerName").textContent=cfg.name||"Tienda";$("#year").textContent=new Date().getFullYear();
 renderFilters();renderProducts();renderCart();
})();