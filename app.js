const products=[
{id:1,name:'Bình gốm An Nhiên',type:'Gốm thủ công',category:'Nhà cửa',price:289000,old:350000,label:'BÁN CHẠY',image:'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=85'},
{id:2,name:'Đèn bàn Nắng',type:'Ánh sáng ấm áp',category:'Nhà cửa',price:459000,old:0,label:'MỚI',image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85'},
{id:3,name:'Túi tote Everyday',type:'Canvas tự nhiên',category:'Phụ kiện',price:159000,old:0,label:'YÊU THÍCH',image:'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85'},
{id:4,name:'Khay gỗ Mộc',type:'Gỗ tự nhiên',category:'Nhà cửa',price:219000,old:260000,label:'-16%',image:'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=85'},
{id:5,name:'Nến thơm Thư Thái',type:'Hương gỗ & trà trắng',category:'Chăm sóc',price:189000,old:0,label:'BÁN CHẠY',image:'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=800&q=85'},
{id:6,name:'Bình nước Daily',type:'Thủy tinh cao cấp',category:'Nhà cửa',price:199000,old:0,label:'MỚI',image:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85'},
{id:7,name:'Túi đeo Mini',type:'Tối giản mỗi ngày',category:'Phụ kiện',price:329000,old:390000,label:'-15%',image:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85'},
{id:8,name:'Bộ chăm sóc tay',type:'Dưỡng ẩm dịu nhẹ',category:'Chăm sóc',price:249000,old:0,label:'QUÀ TẶNG',image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85'}
];
const money=value=>new Intl.NumberFormat('vi-VN').format(value)+'₫';
let activeCategory='Tất cả';
let cart=JSON.parse(localStorage.getItem('moc-market-cart')||'{}');
const $=selector=>document.querySelector(selector);
function renderProducts(){
 const query=$('#searchInput').value.trim().toLocaleLowerCase('vi');
 const list=products.filter(p=>(activeCategory==='Tất cả'||p.category===activeCategory)&&(p.name+' '+p.type).toLocaleLowerCase('vi').includes(query));
 $('#productGrid').innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img loading="lazy" src="${p.image}" alt="${p.name}"><span class="product-label">${p.label}</span><button class="favorite" aria-label="Yêu thích" onclick="toggleFavorite(this)">♡</button></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.type}</p></div><div class="product-price">${money(p.price)}${p.old?`<del>${money(p.old)}</del>`:''}</div></div><button class="add-button" onclick="addToCart(${p.id})">＋ THÊM VÀO GIỎ</button></article>`).join(''):'<div class="empty-state">Không tìm thấy sản phẩm phù hợp. Bạn thử tìm bằng từ khóa khác nhé.</div>';
}
function toggleFavorite(button){button.textContent=button.textContent==='♡'?'♥':'♡';button.style.color=button.textContent==='♥'?'#9c655a':''}
function saveCart(){localStorage.setItem('moc-market-cart',JSON.stringify(cart));renderCart()}
function addToCart(id){cart[id]=(cart[id]||0)+1;saveCart();showToast('Đã thêm sản phẩm vào giỏ hàng')}
function changeQuantity(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];saveCart()}
function removeFromCart(id){delete cart[id];saveCart()}
function renderCart(){
 const entries=Object.entries(cart).filter(([,qty])=>qty>0);
 const count=entries.reduce((sum,[,qty])=>sum+qty,0);
 let total=0;
 $('#cartCount').textContent=count;$('#drawerCount').textContent='('+count+')';
 $('#cartItems').innerHTML=entries.length?entries.map(([id,qty])=>{const p=products.find(item=>item.id===Number(id));total+=p.price*qty;return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><strong>${p.name}</strong><small>${money(p.price)}</small><div class="quantity"><button onclick="changeQuantity(${id},-1)" aria-label="Giảm">−</button><span>${qty}</span><button onclick="changeQuantity(${id},1)" aria-label="Tăng">＋</button></div></div><button class="remove-item" onclick="removeFromCart(${id})">Xóa</button></div>`}).join(''):'<div class="empty-cart">Giỏ hàng của bạn đang trống.<br>Hãy khám phá vài món đồ xinh nhé!</div>';
 $('#subtotal').textContent=money(total);$('#checkoutTotal').textContent=money(total);
}
function openCart(){$('#cartDrawer').classList.add('open');$('#overlay').classList.add('visible')}
function closeCart(){$('#cartDrawer').classList.remove('open');$('#overlay').classList.remove('visible')}
function openCheckout(){if(!Object.keys(cart).length){showToast('Giỏ hàng đang trống');return}closeCart();$('#checkoutModal').classList.add('open')}
function closeCheckout(){$('#checkoutModal').classList.remove('open')}
let toastTimer;
function showToast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400)}
$('#categories').addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(!button)return;activeCategory=button.dataset.category;document.querySelectorAll('.category').forEach(item=>item.classList.toggle('active',item===button));renderProducts()});
$('#searchInput').addEventListener('input',renderProducts);
$('#searchToggle').addEventListener('click',()=>{$('#searchInput').focus();$('#products').scrollIntoView({behavior:'smooth'})});
$('#cartToggle').addEventListener('click',openCart);$('#closeCart').addEventListener('click',closeCart);$('#overlay').addEventListener('click',closeCart);
$('#checkoutBtn').addEventListener('click',openCheckout);$('#closeCheckout').addEventListener('click',closeCheckout);
$('#checkoutModal').addEventListener('click',event=>{if(event.target===$('#checkoutModal'))closeCheckout()});
$('#menuToggle').addEventListener('click',openCart);
$('#checkoutForm').addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 const lines=Object.entries(cart).map(([id,qty])=>{const p=products.find(item=>item.id===Number(id));return p.name+' × '+qty+' — '+money(p.price*qty)});
 const total=Object.entries(cart).reduce((sum,[id,qty])=>sum+products.find(p=>p.id===Number(id)).price*qty,0);
 const order={code:'MOC-'+Date.now().toString().slice(-7),customer:data.get('name'),phone:data.get('phone'),address:data.get('address'),note:data.get('note'),items:lines,total,createdAt:new Date().toISOString()};
 const history=JSON.parse(localStorage.getItem('moc-market-orders')||'[]');history.push(order);localStorage.setItem('moc-market-orders',JSON.stringify(history));
 cart={};saveCart();event.currentTarget.reset();closeCheckout();
 alert('CẢM ƠN BẠN ĐÃ ĐẶT HÀNG!\n\nMã đơn: '+order.code+'\nKhách hàng: '+order.customer+'\nSố điện thoại: '+order.phone+'\n\n'+lines.join('\n')+'\n\nTổng cộng: '+money(total)+'\n\nĐây là đơn hàng demo được lưu trên trình duyệt, chưa gửi đến cửa hàng.');
 showToast('Đã tạo đơn hàng mẫu thành công!');
});
renderProducts();renderCart();