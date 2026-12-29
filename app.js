const STORE_KEY = 'cetakEmpireCOTS';
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');

const seed = {
  customers: [
    {Customer_ID:'C001', Full_Name:'Nur Aisyah', Email:'aisyah@example.com', Password:'customer123', Contact_Number:'012-345 6789', Address:'12 Jalan Mawar, Shah Alam, Selangor', Registered_Date:'2026-10-08'},
    {Customer_ID:'C002', Full_Name:'Ahmad Zulkifli', Email:'ahmad@example.com', Password:'customer123', Contact_Number:'013-700 4421', Address:'34 Jalan Kenanga, Klang', Registered_Date:'2026-11-12'}
  ],
  users: [
    {id:'U001', role:'staff', login:'staff', password:'staff123', name:'Hafiz Rahman', email:'hafiz@cetakempire.com', phone:'013-888 1200', active:true},
    {id:'U002', role:'owner', login:'owner', password:'owner123', name:'Encik Zamri', email:'owner@cetakempire.com', phone:'019-222 4567', active:true},
    {id:'U003', role:'staff', login:'sara', password:'staff123', name:'Sara Lee', email:'sara@cetakempire.com', phone:'017-555 9001', active:true}
  ],
  session: null,
  orders: [
    {id:'CE-2026-1001', customerId:'C001', customer:'Nur Aisyah', product:'Corporate Flyers', quantity:500, size:'A5 (148 x 210 mm)', material:'Art Card 260gsm', colour:'Full colour — 4C', printing:'Double-sided', finishing:'Matte lamination', instructions:'Use the approved logo and leave 3mm bleed.', file:{name:'cetak_empire_flyers.ai', type:'application/postscript'}, date:'2026-12-18', status:'In Production', assigned:'U001', quotation:{product:300, production:520, additional:80, discount:50, tax:51, remarks:'50% deposit is acceptable.', preparedBy:'U001', date:'2026-12-19'}, accepted:true, expected:'2026-12-24', fulfilment:{method:'Collection', address:'Cetak Empire, 88 Jalan Utama, Shah Alam', readyDate:'', instructions:'Please bring this Order ID.', tracking:''}, history:[{status:'Order Submitted',date:'2026-12-18 09:12',remarks:'Order received.',by:'System'},{status:'Under Review',date:'2026-12-18 10:30',remarks:'Specifications checked.',by:'U001'},{status:'Awaiting Payment',date:'2026-12-19 11:05',remarks:'Quotation accepted by customer.',by:'U001'},{status:'Payment Verified',date:'2026-12-20 14:20',remarks:'Payment confirmed.',by:'U001'},{status:'In Production',date:'2026-12-20 15:10',remarks:'Printing process started.',by:'U001'}]},
    {id:'CE-2026-1002', customerId:'C001', customer:'Nur Aisyah', product:'Business Banners', quantity:2, size:'3 x 6 feet', material:'Tarpaulin 440gsm', colour:'Full colour', printing:'Front only', finishing:'Eyelets', instructions:'Two identical outdoor banners.', file:{name:'banner-design.pdf', type:'application/pdf'}, date:'2026-12-17', status:'Awaiting Payment', assigned:'U003', quotation:{product:180, production:420, additional:60, discount:0,tax:39.60,remarks:'Includes eyelets and trimming.',preparedBy:'U003',date:'2026-12-18'}, accepted:true, expected:'2026-12-23', fulfilment:{method:'Collection',address:'Cetak Empire, Shah Alam',readyDate:'',instructions:'',tracking:''}, history:[{status:'Order Submitted',date:'2026-12-17 13:20',remarks:'Order received.',by:'System'},{status:'Under Review',date:'2026-12-17 15:10',remarks:'Artwork received.',by:'U003'},{status:'Awaiting Payment',date:'2026-12-18 10:45',remarks:'Quotation approved for payment.',by:'U003'}]},
    {id:'CE-2026-1003', customerId:'C001', customer:'Nur Aisyah', product:'Corporate Shirt', quantity:30, size:'Mixed sizes', material:'Cotton combed 180gsm', colour:'Navy blue', printing:'Embroidery', finishing:'Embroidery on left chest', instructions:'Please match Pantone 296C.', file:{name:'shirt-logo.png',type:'image/png'}, date:'2026-12-15', status:'Amendment Required', assigned:'U001', quotation:null, accepted:false, expected:'', fulfilment:{method:'Collection',address:'Cetak Empire, Shah Alam',readyDate:'',instructions:'',tracking:''}, history:[{status:'Order Submitted',date:'2026-12-15 12:00',remarks:'Order received.',by:'System'},{status:'Amendment Required',date:'2026-12-16 09:30',remarks:'Please confirm size distribution and provide a vector logo.',by:'U001'}]},
    {id:'CE-2026-1004', customerId:'C002', customer:'Ahmad Zulkifli', product:'Stickers', quantity:1000, size:'75 x 75 mm', material:'Vinyl matte', colour:'Full colour', printing:'Single-sided', finishing:'Die-cut', instructions:'Individual sticker cut.', file:{name:'sticker-artwork.pdf',type:'application/pdf'}, date:'2026-12-12', status:'Completed', assigned:'U001', quotation:{product:480,production:220,additional:50,discount:30,tax:43.20,remarks:'Ready for dispatch.',preparedBy:'U001',date:'2026-12-12'}, accepted:true, expected:'2026-12-16', fulfilment:{method:'Delivery',address:'34 Jalan Kenanga, Klang',readyDate:'2026-12-16',instructions:'Contact recipient before delivery.',tracking:'JT123456789'}, history:[{status:'Order Submitted',date:'2026-12-12 08:10',remarks:'Order received.',by:'System'},{status:'Under Review',date:'2026-12-12 09:15',remarks:'Specifications complete.',by:'U001'},{status:'Awaiting Payment',date:'2026-12-12 11:00',remarks:'Quotation ready.',by:'U001'},{status:'Payment Verified',date:'2026-12-13 10:10',remarks:'Paid in full.',by:'U001'},{status:'In Production',date:'2026-12-13 14:30',remarks:'Production started.',by:'U001'},{status:'Ready for Collection',date:'2026-12-16 09:00',remarks:'Out for delivery.',by:'U001'},{status:'Completed',date:'2026-12-16 16:25',remarks:'Delivered and confirmed.',by:'U001'}]}
  ],
  payments: [
    {id:'PAY-1001-01', orderId:'CE-2026-1001', amount:451.10, date:'2026-12-20', method:'Online bank transfer', ref:'TXN-20261220-8831', proof:'bank_receipt_1001.pdf', status:'Verified', verifiedBy:'U001', verificationDate:'2026-12-20 14:20', remarks:'Payment received and matched.'},
    {id:'PAY-1004-01', orderId:'CE-2026-1004', amount:763.20, date:'2026-12-13', method:'DuitNow QR', ref:'DN-998812', proof:'duitnow_1004.png', status:'Verified', verifiedBy:'U001', verificationDate:'2026-12-13 10:10', remarks:'Verified successfully.'},
    {id:'PAY-1002-01', orderId:'CE-2026-1002', amount:349.60, date:'2026-12-20', method:'Online bank transfer', ref:'BT-442091', proof:'receipt_1002.png', status:'Pending Verification', verifiedBy:'', verificationDate:'', remarks:''}
  ],
  notifications: [
    {id:1,user:'C001',text:'Quotation is ready for CE-2026-1002.',time:'2026-12-18 10:45',read:false},
    {id:2,user:'C001',text:'Amendment requested for CE-2026-1003.',time:'2026-12-16 09:30',read:false},
    {id:3,user:'C001',text:'CE-2026-1001 is now in production.',time:'2026-12-20 15:10',read:false}
  ],
  supportChats: [],
  feedback: []
};

let state = loadState();
let route = location.hash.slice(1) || 'home';
let modal = null;
let routeParams = {};
let pendingProduct = null;
let ownerDashboardTab = 'overview';
let ownerFilters = {from:'',to:'',period:'monthly',product:'',orderStatus:'',paymentStatus:''};

function loadState(){
  try {
    const stored=JSON.parse(localStorage.getItem(STORE_KEY));
    const base=stored ? stored : structuredClone(seed);
    base.customers=base.customers || seed.customers;
    base.customers.forEach(c=>{
      if(!c.Registered_Date&&!c.RegisteredDate){
        c.Registered_Date=c.Customer_ID==='C001'?'2026-10-08':c.Customer_ID==='C002'?'2026-11-12':'';
      }
    });
    base.users=base.users || seed.users;
    base.users=base.users.filter(u=>u.role&&u.role!==''&&!['customer','C001','C002'].includes(u.role));
    base.orders=base.orders || seed.orders;
    base.payments=base.payments || seed.payments;
    base.statusUpdates=base.statusUpdates || [];
    base.designFiles=base.designFiles || [];
    base.notifications=base.notifications || [];
    base.supportChats=base.supportChats || [];
    base.feedback=base.feedback || [];
    base.orders.forEach(o=>{
      o.Customer_ID=o.Customer_ID||o.customerId||'C001';
      o.Assigned_To=o.Assigned_To||o.assigned||null;
      o.customerId=o.Customer_ID;
      o.assigned=o.Assigned_To;
    });
    base.orders.forEach(o=>{
      const existing=base.statusUpdates.filter(s=>s.Order_ID===o.id);
      if(!existing.length&&(o.history||[]).length){
        let previous=null;
        o.history.forEach((h,i)=>{
          base.statusUpdates.push({Status_Update_ID:`SU-${o.id}-${i+1}`,Order_ID:o.id,Updated_By:h.by==='System'?null:h.by||null,Previous_Status:previous,New_Status:h.status,Update_DateTime:h.date||h.datetime||'',Remarks:h.remarks||''});
          previous=h.status;
        });
      }
      const files=base.designFiles.filter(f=>f.Order_ID===o.id);
      if(!files.length&&o.file){
        base.designFiles.push({Design_File_ID:`DF-${o.id}-01`,Order_ID:o.id,File_Name:o.file.name,File_Type:o.file.type||'',File_Location:o.file.location||null,Upload_Date:o.date||'',Data_URL:o.file.dataURL||''});
      }
    });
    base.payments.forEach(p=>{
      p.Payment_ID=p.Payment_ID||p.id;
      p.Order_ID=p.Order_ID||p.orderId;
      p.Payment_Status=p.Payment_Status||p.status;
      p.Verified_By=p.Verified_By||p.verifiedBy||null;
      p.Verification_Date=p.Verification_Date||p.verificationDate||'';
      p.Verification_Remarks=p.Verification_Remarks||p.remarks||'';
    });
    return base;
  } catch { return structuredClone(seed); }
}
function save(){ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function esc(v=''){ return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c])); }
function rm(v){ return Number(v).toLocaleString('en-MY',{style:'currency',currency:'MYR'}); }
function toast(msg){ const el=document.createElement('div'); el.className='toast'; el.textContent=msg; $('#toast-root').appendChild(el); setTimeout(()=>el.remove(),3000); }
function nav(routeName){ location.hash=routeName; }
function findOrder(id){ return state.orders.find(o=>o.id===id); }
function currentUser(){
  if(!state.session) return null;
  const staffOrOwner=state.users.find(u=>u.id===state.session);
  if(staffOrOwner) return staffOrOwner;
  const c=state.customers.find(x=>x.Customer_ID===state.session);
  return c ? {id:c.Customer_ID, role:'customer', name:c.Full_Name, email:c.Email, phone:c.Contact_Number, address:c.Address} : null;
}
function findCustomer(id){ return state.customers.find(c=>c.Customer_ID===id); }
function customerName(id){ return findCustomer(id)?.Full_Name || 'Unknown customer'; }
function quoteTotal(q){ return q ? q.product+q.production+q.additional-q.discount+(q.tax||0) : 0; }
function paidTotal(orderId){ return state.payments.filter(p=>p.orderId===orderId&&p.status==='Verified').reduce((n,p)=>n+p.amount,0); }
function badge(status){ const s=status.toLowerCase(); const cls=s.includes('cancel')||s.includes('reject')||s.includes('amend')?'red':s.includes('await')||s.includes('verification')?'amber':s.includes('production')||s.includes('completed')?'blue':''; return `<span class="badge ${cls}">${esc(status)}</span>`; }

function loginPage(mode='login'){
  const isRegister=mode==='register', isForgot=mode==='forgot';
  app.innerHTML=`<main class="login-page"><section class="login-brand"><div class="brand-lockup"><div class="brand-mark">CE</div><div><div class="brand-name">Cetak Empire</div><small>Printing • Packaging • Creative</small></div></div><div><h1>Every print.<br>Every update.</h1><p>A single place to submit, approve and track your printing orders from artwork to delivery.</p></div><div class="login-footer">Customer Order Tracking System © 2026</div></section><section class="login-panel"><div class="auth-card">${isRegister?registrationHTML():isForgot?forgotHTML():loginHTML()}</div></section></main>`;
}
function loginHTML(){ return `<h2>Welcome back</h2><p class="subtitle">Sign in to your Cetak Empire account.</p><form id="loginForm"><div class="field"><label>Email address / Username</label><input name="login" type="text" autocomplete="username" required></div><div class="field"><label>Password</label><div class="password-wrap"><input name="password" type="password" autocomplete="current-password" required><button type="button" data-action="toggle-password">Show</button></div></div><div class="check-row"><label><input type="checkbox" checked> Remember me</label><button type="button" class="text-button" data-route="forgot">Forgot password?</button></div><button class="btn btn-primary btn-block">Sign In</button></form><div style="text-align:center;margin-top:16px;font-size:13px">New customer? <button class="text-button" data-route="register">Create an account</button></div>`; }
function registrationHTML(){ return `<h2>Create account</h2><p class="subtitle">Join Cetak Empire for easy order tracking.</p><form id="registerForm"><div class="field"><label>Full name</label><input name="name" required></div><div class="form-row"><div class="field"><label>Email address</label><input name="email" type="email" required></div><div class="field"><label>Contact number</label><input name="phone" required></div></div><div class="form-row"><div class="field"><label>Password</label><input name="password" type="password" minlength="6" required></div><div class="field"><label>Confirm password</label><input name="confirm" type="password" required></div></div><div class="field"><label>Address</label><textarea name="address" required></textarea></div><div class="check-row"><label><input type="checkbox" name="terms" required> I agree to the terms and conditions</label></div><button class="btn btn-primary btn-block">Create account</button></form><div style="text-align:center;margin-top:16px;font-size:13px">Already have an account? <button class="text-button" data-route="login">Sign in</button></div>`; }
function forgotHTML(){ return `<h2>Reset password</h2><p class="subtitle">Enter your registered email address.</p><form id="forgotForm"><div class="field"><label>Email address</label><input name="email" type="email" required></div><button class="btn btn-primary btn-block">Send reset instructions</button></form><div style="text-align:center;margin-top:16px"><button class="text-button" data-route="login">← Back to sign in</button></div>`; }

function publicPage(){
  app.innerHTML=`<div class="public-site"><header class="public-header"><button class="brand-lockup public-brand" data-route="home"><span class="brand-mark">CE</span><span><strong>Cetak Empire</strong><small>Printing & Creative Solutions</small></span></button><nav class="public-nav"><button data-route="home">Home</button><button data-route="public-catalogue">Services</button><button data-route="home" data-jump="contact">Contact</button></nav><div class="public-actions"><button class="btn btn-outline" data-route="login">Sign In</button><button class="btn btn-primary" data-route="register">Register</button></div></header>
  <section class="public-hero"><div><span class="public-eyebrow">Professional printing, made simple</span><h1>Make every impression<br><em>count.</em></h1><p>From banners and corporate shirts to stickers and flyers, Cetak Empire delivers quality printwork with clear tracking from artwork to collection.</p><div class="public-hero-actions"><button class="btn btn-primary" data-route="public-catalogue">Explore services</button><button class="btn btn-outline" data-jump="contact">Contact us</button></div></div><div class="public-hero-art"><div class="print-sheet sheet-one">CE</div><div class="print-sheet sheet-two">PRINT</div><div class="print-sheet sheet-three">DESIGN</div></div></section>
  <section class="public-section"><div class="public-section-head"><div><span class="public-eyebrow">Our printing services</span><h2>Built for business.<br>Ready for every occasion.</h2></div><button class="text-button" data-route="public-catalogue">View all services →</button></div><div class="public-services">${products.map((p,i)=>`<article class="public-service"><div class="product-art ${p.cls}">${esc(p.category)}</div><div class="public-service-body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div><strong>From ${rm(p.start)}</strong><button class="text-button" data-public-product="${i}">Order now →</button></div></div></article>`).join('')}</div></section>
  <section class="public-contact" id="contact"><div><span class="public-eyebrow">Visit Cetak Empire</span><h2>Let’s bring your next print project to life.</h2></div><div class="contact-grid"><div><strong>Address</strong><p>88 Jalan Utama, Shah Alam, Selangor</p></div><div><strong>Phone</strong><p>03-5521 8899</p></div><div><strong>Email</strong><p>hello@cetakempire.com</p></div></div></section></div>`;
}

function publicCatalogue(){
  app.innerHTML=`<div class="public-site"><header class="public-header"><button class="brand-lockup public-brand" data-route="home"><span class="brand-mark">CE</span><span><strong>Cetak Empire</strong><small>Printing & Creative Solutions</small></span></button><nav class="public-nav"><button data-route="home">Home</button><button data-route="public-catalogue">Services</button><button data-route="home" data-jump="contact">Contact</button></nav><div class="public-actions"><button class="btn btn-outline" data-route="login">Sign In</button><button class="btn btn-primary" data-route="register">Register</button></div></header><section class="public-section catalogue-public"><div class="public-section-head"><div><span class="public-eyebrow">Printing catalogue</span><h2>Choose your print service</h2></div></div><div class="public-services">${products.map((p,i)=>`<article class="public-service"><div class="product-art ${p.cls}">${esc(p.category)}</div><div class="public-service-body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="detail-grid"><div class="detail-item"><span>Sizes</span><strong>${esc(p.sizes)}</strong></div><div class="detail-item"><span>Materials</span><strong>${esc(p.materials)}</strong></div></div><div style="margin-top:12px"><strong>From ${rm(p.start)}</strong><button class="text-button" data-public-product="${i}" style="float:right">Order now →</button></div></div></article>`).join('')}</div></section></div>`;
}

function shell(content){
  const u=currentUser();
  const isCustomer=u.role==='customer';
  const navItems=isCustomer
    ? [['dashboard','Dashboard','⌂'],['catalogue','Catalogue','▦'],['orders','My Orders','▤'],['notifications','Notifications','◉'],['support','Support & Feedback','?'],['profile','Profile','○']]
    : u.role==='staff'
      ? [['staff-dashboard','Dashboard','⌂'],['staff-orders','Orders','▤'],['payments','Payments','RM'],['notifications','Notifications','◉']]
      : [['owner-dashboard','Dashboard','⌂'],['manage-orders','Manage Orders','▤'],['staff-management','Staff Accounts','♙'],['reports','Reports','▥'],['notifications','Notifications','◉']];
  app.innerHTML=`<div class="app-shell"><header class="topbar"><button class="icon-btn mobile-menu" data-action="menu">☰</button><div class="topbar-brand"><div class="brand-mark">CE</div><span>Cetak Empire</span></div><div class="topbar-actions"><button class="icon-btn" data-route="notifications" title="Notifications">◉</button><div class="avatar">${esc(u.name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</div><div class="user-menu"><strong>${esc(u.name)}</strong><small>${u.role[0].toUpperCase()+u.role.slice(1)}</small></div></div></header><div class="layout"><aside class="sidebar" id="sidebar">${navItems.map(n=>`<button class="nav-item ${route===n[0]?'active':''}" data-route="${n[0]}"><span class="nav-icon">${n[2]}</span>${n[1]}</button>`).join('')}<button class="nav-item" data-action="logout"><span class="nav-icon">↪</span>Logout</button></aside><main class="main">${content}</main></div></div>`;
}

function pageHead(title,subtitle,action=''){ return `<div class="page-head"><div><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div>${action}</div>`; }
function customerOrders(){ const u=currentUser(); return state.orders.filter(o=>o.customerId===u.id); }

function render(){
  if(!currentUser()){
    state.session=null;
    if(['home','public-catalogue'].includes(route)){ route==='public-catalogue'?publicCatalogue():publicPage(); bindEvents(); return; }
    if(!['login','register','forgot'].includes(route)) route='home';
    if(route==='home'){publicPage();bindEvents();return;}
    loginPage(route); bindEvents(); return;
  }
  const u=currentUser();
  if(u.role!=='customer'&&route==='support'){
    route=u.role==='staff'?'staff-dashboard':'owner-dashboard';
  }
  if(u.role==='customer' && ['staff-dashboard','staff-orders','staff-review','payments'].includes(route)){route='dashboard';}
  if(u.role==='staff' && ['owner-dashboard','manage-orders','staff-management','reports'].includes(route)){route='staff-dashboard';}
  if(u.role==='owner' && ['staff-dashboard','staff-orders','staff-review','payments'].includes(route)){route='owner-dashboard';}
  if(u.role==='customer' && ['orderdetail','tracking','payment','order','orderconfirm','orders','profile'].includes(route)){
    if(['orderdetail','tracking','payment'].includes(route)&&routeParams.id){
      const o=findOrder(routeParams.id);
      if(o&&(o.Customer_ID||o.customerId)!==u.id){route='orders';routeParams={};}
    }
  }
  const views={
    dashboard:customerDashboard, catalogue, product:productDetail, order:newOrder, orderconfirm:orderConfirm,
    orders:myOrders, orderdetail:orderDetails, tracking:trackingPage, payment:paymentPage,
    notifications, support:supportPage, profile,
    'staff-dashboard':staffDashboard, 'staff-orders':staffOrders, 'staff-review':staffReview,
    payments:staffPayments, 'owner-dashboard':ownerDashboard, 'manage-orders':ownerOrders,
    'staff-management':staffManagement, reports
  };
  const fn=views[route] || (u.role==='customer'?customerDashboard:u.role==='staff'?staffDashboard:ownerDashboard);
  shell(fn());
  bindEvents();
  if(modal) openModal(modal);
}

function customerDashboard(){
  const orders=customerOrders();
  const progress=orders.filter(o=>!['Completed','Cancelled'].includes(o.status)).length;
  const awaiting=orders.filter(o=>o.status==='Awaiting Payment').length;
  const completed=orders.filter(o=>o.status==='Completed').length;
  const notices=state.notifications.filter(n=>n.user===currentUser().id&&!n.read).slice(0,3);
  return pageHead(`Good ${new Date().getHours()<12?'morning':'afternoon'}, ${currentUser().name.split(' ')[0]}`,'Here is the latest activity for your printing orders.',
    `<button class="btn btn-primary" data-route="catalogue">＋ Place new order</button>`)+
    `<div class="grid-4"><div class="stat-card"><div class="stat-label">Total orders</div><div class="stat-value">${orders.length}</div></div><div class="stat-card"><div class="stat-label">In progress</div><div class="stat-value">${progress}</div></div><div class="stat-card"><div class="stat-label">Awaiting payment</div><div class="stat-value">${awaiting}</div></div><div class="stat-card accent"><div class="stat-label">Completed</div><div class="stat-value">${completed}</div></div></div>
    <div class="grid-2 section-gap"><div class="card"><div class="card-head"><h3>Recent orders</h3><button class="text-button" data-route="orders">View all</button></div>${orderTable(orders.slice(-4).reverse(),true)}</div><div class="card"><div class="card-head"><h3>Notifications</h3><button class="text-button" data-route="notifications">View all</button></div><div class="notification-list">${notices.map(n=>`<div class="notification"><div class="notification-dot"></div><div><p>${esc(n.text)}</p><time>${esc(n.time)}</time></div></div>`).join('')||'<div class="empty">No new notifications</div>'}</div></div>`;
}

const products=[
  {name:'Business Banner',category:'Banner',cls:'banner',desc:'Durable indoor and outdoor banners in custom sizes.',start:80,sizes:'Custom, 3 x 6 ft',materials:'Tarpaulin, Canvas',colours:'Full colour, Single colour',finishing:'Eyelets, Binding'},
  {name:'Event Bunting',category:'Bunting',cls:'bunting',desc:'High-impact bunting for events and promotions.',start:25,sizes:'A3, A4, Custom',materials:'Art Card, PVC',colours:'Full colour',finishing:'Hanging hole, Lamination'},
  {name:'Corporate Shirt',category:'Corporate Shirt',cls:'shirt',desc:'Professional shirts and uniforms with branding.',start:38,sizes:'XS to 5XL',materials:'Cotton, Polyester',colours:'Navy, White, Custom',finishing:'Embroidery, Heat press'},
  {name:'Custom Sticker',category:'Sticker',cls:'sticker',desc:'Labels and stickers for products and packaging.',start:35,sizes:'Custom die-cut',materials:'Vinyl, Transparent PVC',colours:'Full colour',finishing:'Die-cut, Gloss / Matte'},
  {name:'Business Poster',category:'Poster',cls:'poster',desc:'Premium posters for indoor and outdoor display.',start:15,sizes:'A3, A2, A1',materials:'Art Paper, Synthetic',colours:'Full colour',finishing:'Lamination, Mounting'},
  {name:'Flyers & Leaflets',category:'Flyers and Leaflets',cls:'flyer',desc:'Sharp, cost-effective marketing materials.',start:45,sizes:'A5, A4, DL',materials:'Art Paper 128-260gsm',colours:'Full colour',finishing:'Fold, Trim, Lamination'}
];
function catalogue(){
  return pageHead('Product catalogue','Choose a printing product to begin a new order.')+
  `<div class="catalogue">${products.map((p,i)=>`<article class="product-card"><div class="product-art ${p.cls}">${esc(p.category)}</div><div class="product-body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="product-meta"><strong>from ${rm(p.start)}</strong><button class="btn btn-primary btn-sm" data-product="${i}">Order now</button></div></div></article>`).join('')}</div>`;
}

let selectedProduct=0;
function productDetail(){
  const p=products[selectedProduct];
  return pageHead(p.name,p.desc,`<button class="btn btn-outline" data-route="catalogue">Back</button>`)+
  `<div class="order-layout"><div class="card"><div class="product-art ${p.cls}" style="height:260px">${esc(p.category)}</div><div class="card-body"><h3 style="margin-top:0">Product details</h3><div class="spec-grid"><div class="detail-item"><span>Available sizes</span><strong>${esc(p.sizes)}</strong></div><div class="detail-item"><span>Materials</span><strong>${esc(p.materials)}</strong></div><div class="detail-item"><span>Colour options</span><strong>${esc(p.colours)}</strong></div><div class="detail-item"><span>Finishing</span><strong>${esc(p.finishing)}</strong></div></div></div></div><div class="card"><div class="card-head"><h3>Ready to print?</h3></div><div class="card-body"><p>Starting price</p><div class="quote-total">${rm(p.start)}</div><p style="color:var(--muted);font-size:13px">Estimated production: 3–5 working days after artwork approval and payment verification.</p><button class="btn btn-primary btn-block" data-route="order">Order now</button></div></div></div>`;
}

function newOrder(){
  const p=products[selectedProduct];
  return pageHead('Printing order','Provide the production specifications and upload your artwork.')+
  `<form id="orderForm" class="order-layout"><div class="card"><div class="card-head"><h3>Order specifications</h3></div><div class="card-body"><div class="form-row"><div class="field"><label>Product type *</label><select name="product" required>${products.map(x=>`<option ${x.name===p.name?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div class="field"><label>Quantity *</label><input name="quantity" type="number" min="1" value="100" required></div></div><div class="form-row"><div class="field"><label>Size / dimensions *</label><input name="size" placeholder="e.g. A5, 148 x 210 mm" required></div><div class="field"><label>Material / paper *</label><input name="material" placeholder="e.g. Art Card 260gsm" required></div></div><div class="form-row"><div class="field"><label>Colour preferences *</label><input name="colour" placeholder="Full colour, Pantone, etc." required></div><div class="field"><label>Printing specifications</label><input name="printing" placeholder="Single-sided / Double-sided"></div></div><div class="field"><label>Finishing requirements</label><input name="finishing" placeholder="Lamination, trimming, eyelets, etc."></div><div class="field"><label>Additional instructions</label><textarea name="instructions" placeholder="Add deadlines, artwork notes or special requirements"></textarea></div><div class="field"><label>Design file</label><div class="upload-zone"><strong>Upload artwork</strong><div style="color:var(--muted);font-size:12px;margin-top:4px">PDF, AI, PSD, PNG or JPG</div><input type="file" name="design" accept=".pdf,.ai,.psd,.png,.jpg,.jpeg"></div></div></div></div><aside><div class="card"><div class="card-head"><h3>Fulfilment</h3></div><div class="card-body"><div class="field"><label>Preferred method</label><select name="method"><option>Collection</option><option>Delivery</option></select></div><div class="field"><label>Delivery / collection address</label><textarea name="address">${esc(currentUser().address)}</textarea></div><div class="field"><label>Expected completion</label><input value="3–5 working days" readonly></div><button class="btn btn-primary btn-block" type="submit">Submit printing order</button></div></div></aside></form>`;
}

function orderConfirm(){
  const id=routeParams.id;
  const o=findOrder(id);
  if(!o) return '';
  return pageHead('Order submitted','Your printing order has been received.')+
  `<div class="card" style="max-width:760px;margin:auto"><div style="text-align:center;padding:32px 20px 18px"><div class="brand-mark" style="margin:auto;background:var(--green-100);color:var(--green-800)">✓</div><h2 style="font:800 24px Manrope;margin:14px 0 4px">Order confirmed</h2><span class="badge blue">${esc(o.status)}</span></div><div class="detail-grid card-body"><div class="detail-item"><span>Order ID</span><strong>${esc(o.id)}</strong></div><div class="detail-item"><span>Customer</span><strong>${esc(o.customer)}</strong></div><div class="detail-item"><span>Product</span><strong>${esc(o.product)}</strong></div><div class="detail-item"><span>Quantity</span><strong>${esc(o.quantity)}</strong></div><div class="detail-item"><span>Submitted specifications</span><strong>${esc(o.size)} · ${esc(o.material)}</strong></div><div class="detail-item"><span>Design file</span><strong>${esc(o.file?.name||'Not provided')}</strong></div></div><div class="modal-foot"><button class="btn btn-outline" data-route="dashboard">Back to dashboard</button><button class="btn btn-primary" data-route="orderdetail" data-order="${o.id}">View order details</button></div></div>`;
}

function orderTable(orders,compact=false){
  if(!orders.length) return '<div class="empty">No orders found</div>';
  const destination=currentUser()?.role==='staff'?'staff-review':'orderdetail';
  return `<div class="table-wrap"><table class="table"><thead><tr><th>Order</th><th>Product</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>${orders.map(o=>{
    const total=o.quotation?quoteTotal(o.quotation):0;
    return `<tr><td><strong>${esc(o.id)}</strong></td><td>${esc(o.product)}</td><td>${esc(o.date)}</td><td>${total?rm(total):'—'}</td><td>${badge(o.status)}</td><td><button class="text-button" data-route="${destination}" data-order="${o.id}">View</button></td></tr>`;
  }).join('')}</tbody></table></div>`;
}

let orderTab='All';
function myOrders(){
  let orders=customerOrders();
  const tabs=['All','Pending Review','Awaiting Payment','In Progress','Ready for Collection','Completed','Cancelled'];
  if(orderTab==='Pending Review') orders=orders.filter(o=>['Order Submitted','Under Review','Amendment Required'].includes(o.status));
  if(orderTab==='Awaiting Payment') orders=orders.filter(o=>o.status==='Awaiting Payment'||o.status==='Payment Verification');
  if(orderTab==='In Progress') orders=orders.filter(o=>o.status==='In Production');
  if(orderTab==='Ready for Collection') orders=orders.filter(o=>o.status==='Ready for Collection');
  if(orderTab==='Completed') orders=orders.filter(o=>o.status==='Completed');
  if(orderTab==='Cancelled') orders=orders.filter(o=>o.status==='Cancelled');
  return pageHead('My orders','View current and previous printing orders.')+
  `<div class="tabs">${tabs.map(t=>`<button class="tab ${orderTab===t?'active':''}" data-order-tab="${t}">${t}</button>`).join('')}</div><div class="card">${orderTable(orders)}</div>`;
}

function orderDetails(){
  const o=findOrder(routeParams.id);
  if(!o) return '<div class="empty">Order not found</div>';
  if(currentUser().role==='customer'&&o.Customer_ID!==currentUser().id){return '<div class="empty">You do not have permission to view this order.</div>';}
  const payments=state.payments.filter(p=>p.orderId===o.id);
  const total=o.quotation?quoteTotal(o.quotation):0, paid=paidTotal(o.id), balance=total-paid;
  const assigned=state.users.find(u=>u.id===o.assigned);
  return pageHead(`Order ${o.id}`,`Submitted ${o.date}`,`<button class="btn btn-outline" data-route="${currentUser().role==='customer'?'orders':'staff-orders'}">← Back</button>`)+
  `<div class="order-layout"><div><div class="card"><div class="card-head"><h3>Order information</h3>${badge(o.status)}</div><div class="detail-grid card-body"><div class="detail-item"><span>Product</span><strong>${esc(o.product)}</strong></div><div class="detail-item"><span>Quantity</span><strong>${esc(o.quantity)}</strong></div><div class="detail-item"><span>Size</span><strong>${esc(o.size)}</strong></div><div class="detail-item"><span>Material</span><strong>${esc(o.material)}</strong></div><div class="detail-item"><span>Colour</span><strong>${esc(o.colour)}</strong></div><div class="detail-item"><span>Printing</span><strong>${esc(o.printing)}</strong></div><div class="detail-item"><span>Finishing</span><strong>${esc(o.finishing)}</strong></div><div class="detail-item"><span>Assigned staff</span><strong>${assigned?esc(assigned.name):'Unassigned'}</strong></div></div><div class="detail-block"><strong>Additional instructions</strong><p style="color:var(--muted);margin-bottom:0">${esc(o.instructions||'None')}</p></div><div class="detail-block"><strong>Design file</strong>${o.file?`<div class="file-pill"><span>${esc(o.file.name)}</span><button class="btn btn-outline btn-sm" data-download="${esc(o.file.name)}">Download</button></div>`:'<p>Not provided</p>'}</div></div>
  ${o.quotation?`<div class="card section-gap"><div class="card-head"><h3>Quotation</h3><span class="badge ${o.accepted?'blue':'amber'}">${o.accepted?'Accepted':'Awaiting approval'}</span></div><div class="card-body"><div class="quotation"><div class="quote-row"><span>Product / unit pricing</span><strong>${rm(o.quotation.product)}</strong></div><div class="quote-row"><span>Printing & production</span><strong>${rm(o.quotation.production)}</strong></div><div class="quote-row"><span>Additional charges</span><strong>${rm(o.quotation.additional)}</strong></div><div class="quote-row"><span>Discount</span><strong>−${rm(o.quotation.discount)}</strong></div><div class="quote-row"><span>Tax</span><strong>${rm(o.quotation.tax)}</strong></div><div class="quote-row"><span>Total</span><strong class="quote-total">${rm(total)}</strong></div></div>${currentUser().role==='customer'&&!o.accepted?`<div style="display:flex;gap:8px;margin-top:14px"><button class="btn btn-primary" data-action="accept-quotation" data-order="${o.id}">Accept quotation</button><button class="btn btn-outline" data-action="open-amendment-customer" data-order="${o.id}">Request clarification</button></div>`:''}</div></div>`:'<div class="card section-gap"><div class="card-head"><h3>Quotation</h3></div><div class="empty">Quotation is pending staff review.</div></div>'}
  <div class="card section-gap"><div class="card-head"><h3>Payment history</h3>${total?`<button class="btn btn-primary btn-sm" data-payment="${o.id}">Make payment</button>`:''}</div>${payments.length?`<div class="table-wrap"><table class="table"><thead><tr><th>Payment ID</th><th>Date</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead><tbody>${payments.map(p=>`<tr><td>${esc(p.id)}</td><td>${esc(p.date)}</td><td>${rm(p.amount)}</td><td>${esc(p.method)}</td><td>${badge(p.status)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No payment records yet</div>'}</div></div>
  <aside><div class="card"><div class="card-head"><h3>Order tracking</h3></div><div class="card-body">${timeline(o)}</div></div>${total?`<div class="card section-gap"><div class="card-head"><h3>Payment summary</h3></div><div class="card-body"><div class="quotation"><div class="quote-row"><span>Total payable</span><strong>${rm(total)}</strong></div><div class="quote-row"><span>Paid</span><strong>${rm(paid)}</strong></div><div class="quote-row"><span>Outstanding</span><strong class="quote-total">${rm(Math.max(0,balance))}</strong></div></div></div></div>`:''}${currentUser().role==='customer'?`<div class="card section-gap"><div class="card-head"><h3>Actions</h3></div><div class="card-body"><button class="btn btn-outline btn-block" data-route="tracking" data-order="${o.id}">Track order</button><button class="btn btn-danger btn-block" style="margin-top:8px" data-action="cancel-order" data-order="${o.id}" ${['Completed','Cancelled','In Production','Payment Verified'].includes(o.status)?'disabled':''}>Request cancellation</button>${o.status==='Under Review'?`<button class="btn btn-primary btn-block" style="margin-top:8px" data-action="artwork-approve" data-order="${o.id}">Approve artwork</button>`:''}</div></div>`:''}</aside></div>`;
}

function timeline(o){
  const updates=(state.statusUpdates||[]).filter(s=>s.Order_ID===o.id).sort((a,b)=>String(a.Update_DateTime).localeCompare(String(b.Update_DateTime)));
  if(updates.length) return `<div class="timeline">${updates.map((s,i)=>{
    const current=i===updates.length-1;
    return `<div class="timeline-item ${current?'current':'done'}"><div class="timeline-node"></div><div class="timeline-copy"><strong>${esc(s.New_Status)}</strong><small>${esc(s.Update_DateTime||'')}</small>${s.Remarks?`<p>${esc(s.Remarks)}</p>`:''}</div></div>`;
  }).join('')}</div><div class="detail-item" style="margin-top:8px"><span>Expected completion</span><strong>${esc(o.expected||'To be confirmed')}</strong></div>`;
  const steps=['Order Submitted','Under Review','Payment Verified','In Production','Ready for Collection','Completed'];
  let current=Math.max(0,steps.indexOf(o.status));
  if(o.status==='Amendment Required'||o.status==='Awaiting Payment'||o.status==='Payment Verification') current=1;
  return `<div class="timeline">${steps.map((s,i)=>`<div class="timeline-item ${i<current?'done':i===current?'current':''}"><div class="timeline-node"></div><div class="timeline-copy"><strong>${esc(s)}</strong><small>${i<=current?(o.history.find(h=>h.status===s)?.date||'Pending'): 'Upcoming'}</small></div></div>`).join('')}</div><div class="detail-item" style="margin-top:8px"><span>Expected completion</span><strong>${esc(o.expected||'To be confirmed')}</strong></div>`;
}

function trackingPage(){ const o=findOrder(routeParams.id); if(!o) return '<div class="empty">Order not found</div>'; return pageHead(`Track order ${o.id}`,'Live production and fulfilment progress.')+`<div class="order-layout"><div class="card"><div class="card-body">${timeline(o)}</div></div><div class="card"><div class="card-head"><h3>Fulfilment</h3></div><div class="card-body"><div class="detail-item"><span>Method</span><strong>${esc(o.fulfilment.method)}</strong></div><br><div class="detail-item"><span>Address</span><strong>${esc(o.fulfilment.address)}</strong></div><br><div class="detail-item"><span>Ready date</span><strong>${esc(o.fulfilment.readyDate||'To be confirmed')}</strong></div><br><div class="detail-item"><span>Tracking number</span><strong>${esc(o.fulfilment.tracking||'Not available')}</strong></div></div></div></div>`; }

let paymentStep='summary';
function paymentPage(){
  const o=findOrder(routeParams.id);
  if(!o||!o.quotation) return '<div class="empty">No approved quotation for this order.</div>';
  const total=quoteTotal(o.quotation), paid=paidTotal(o.id), balance=Math.max(0,total-paid);
  return pageHead(`Payment · ${o.id}`,'Complete the quotation payment securely.')+
  `<div class="tabs"><button class="tab ${paymentStep==='summary'?'active':''}" data-payment-step="summary">1. Summary</button><button class="tab ${paymentStep==='submit'?'active':''}" data-payment-step="submit">2. Submit payment</button><button class="tab ${paymentStep==='history'?'active':''}" data-payment-step="history">3. Payment history</button></div>
  ${paymentStep==='summary'?`<div class="order-layout"><div class="card"><div class="card-head"><h3>Payment summary</h3></div><div class="card-body"><div class="quotation"><div class="quote-row"><span>Product</span><strong>${esc(o.product)} · Qty ${o.quantity}</strong></div><div class="quote-row"><span>Approved quotation</span><strong>${rm(total)}</strong></div><div class="quote-row"><span>Amount already paid</span><strong>${rm(paid)}</strong></div><div class="quote-row"><span>Outstanding balance</span><strong class="quote-total">${rm(balance)}</strong></div></div><h3 style="margin-top:24px">Accepted payment methods</h3><p style="color:var(--muted)">Online bank transfer, DuitNow QR or cash payment at the shop.</p><button class="btn btn-primary" data-payment-step="submit" ${balance<=0?'disabled':''}>Continue to submit payment</button></div></div><aside><div class="card"><div class="card-head"><h3>Bank instructions</h3></div><div class="card-body"><div class="detail-item"><span>Bank</span><strong>Maybank</strong></div><br><div class="detail-item"><span>Account name</span><strong>Cetak Empire Sdn. Bhd.</strong></div><br><div class="detail-item"><span>Account number</span><strong>5123 4567 8899</strong></div></div></div></aside></div>`:
  paymentStep==='submit'?`<form id="paymentForm" class="order-layout"><div class="card"><div class="card-head"><h3>Payment information</h3></div><div class="card-body"><div class="form-row"><div class="field"><label>Payment amount *</label><input name="amount" type="number" min="0.01" max="${balance}" step="0.01" value="${balance.toFixed(2)}" required></div><div class="field"><label>Payment date *</label><input name="date" type="date" value="${new Date().toISOString().slice(0,10)}" required></div></div><div class="form-row"><div class="field"><label>Payment method *</label><select name="method" required><option>Online bank transfer</option><option>DuitNow QR</option><option>Cash payment at shop</option><option>Other</option></select></div><div class="field"><label>Transaction reference</label><input name="ref" placeholder="Bank or transaction reference"></div></div><div class="field"><label>Payment proof *</label><div class="upload-zone"><strong>Upload receipt or screenshot</strong><input type="file" name="proof" accept="image/*,.pdf" required></div></div><button class="btn btn-primary btn-block" type="submit">Submit payment</button></div></div><aside><div class="card"><div class="card-head"><h3>Amount due</h3></div><div class="card-body"><div class="quote-total">${rm(balance)}</div></div></div></aside></form>`:
  `<div class="card">${paymentHistory(o.id)}</div>`}`;
}

function paymentHistory(orderId){
  const rows=state.payments.filter(p=>p.orderId===orderId);
  return rows.length?`<div class="table-wrap"><table class="table"><thead><tr><th>Payment ID</th><th>Date</th><th>Amount</th><th>Method</th><th>Status</th><th>Verified by</th></tr></thead><tbody>${rows.map(p=>`<tr><td>${esc(p.id)}</td><td>${esc(p.date)}</td><td>${rm(p.amount)}</td><td>${esc(p.method)}</td><td>${badge(p.status)}</td><td>${esc(p.verifiedBy||'—')}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No payment records</div>';
}

function notifications(){
  const u=currentUser();
  const rows=state.notifications.filter(n=>u.role==='customer'?n.user===u.id:true);
  return pageHead('Notifications','Updates on quotations, payments and order progress.')+
  `<div class="card"><div class="card-head"><h3>Activity</h3><button class="text-button" data-action="mark-read">Mark all as read</button></div><div class="notification-list">${rows.map(n=>`<div class="notification"><div class="notification-dot" style="${n.read?'opacity:.25':''}"></div><div><p>${esc(n.text)}</p><time>${esc(n.time)}</time></div></div>`).join('')||'<div class="empty">No notifications</div>'}</div></div>`;
}

function supportReply(message){
  const text=message.toLowerCase();
  if(text.includes('order')||text.includes('track')||text.includes('status')){
    return 'To track an order, open My Orders and select View beside the Order ID. You can also open Order Details to view its timeline, quotation and payment history.';
  }
  if(text.includes('payment')||text.includes('bank')||text.includes('duitnow')||text.includes('receipt')){
    return 'You can submit payment after accepting a quotation. Open the order, select Make payment, enter the amount and payment reference, then upload your receipt. The shop will verify the submission.';
  }
  if(text.includes('quotation')||text.includes('price')||text.includes('cost')){
    return 'Quotations appear under each order in the Order Details page. Review the breakdown, accept it, or use Request clarification to ask Cetak Empire a question.';
  }
  if(text.includes('artwork')||text.includes('design')||text.includes('file')){
    return 'Upload your artwork when submitting an order. The recommended formats are PDF, AI, PSD, PNG or JPG. Staff can request amendments before production begins.';
  }
  if(text.includes('cancel')){
    return 'You can submit a cancellation request from Order Details. Cancellation is subject to staff approval and may be unavailable once production has started.';
  }
  if(text.includes('delivery')||text.includes('collection')||text.includes('address')){
    return 'Collection and delivery details are shown on Order Details once fulfilment arrangements are updated. The standard collection address is 88 Jalan Utama, Shah Alam.';
  }
  if(text.includes('hello')||text.includes('hi')||text.includes('help')){
    return 'Hello! I can help with order tracking, quotations, payments, artwork, collection or general enquiries. What would you like assistance with?';
  }
  if(text.includes('contact')||text.includes('phone')||text.includes('email')){
    return 'You can contact Cetak Empire at hello@cetakempire.com or 03-5521 8899. Business visits are at 88 Jalan Utama, Shah Alam.';
  }
  return 'Thank you for your enquiry. Please include your Order ID and a short description of the issue. A staff member can assist from the order and payment records.';
}

function supportPage(){
  const u=currentUser();
  const messages=state.supportChats.filter(m=>m.userId===u.id);
  const seedMessages=[{sender:'assistant',text:`Hi ${esc(u.name.split(' ')[0])}! How can I help with your printing order?`,time:'Now'}];
  const chatMessages=messages.length?messages:seedMessages;
  return pageHead('Support & feedback','Ask a question or share feedback about Cetak Empire.')+
  `<div class="support-layout"><div class="card support-chat"><div class="card-head"><div><h3>Enquiry assistant</h3><small class="support-status">Automatic assistant</small></div><span class="badge blue">Online</span></div><div class="support-messages" id="supportMessages">${chatMessages.map(m=>`<div class="support-message ${m.sender==='user'?'user':''}"><div>${esc(m.text)}</div><time>${esc(m.time||'')}</time></div>`).join('')}</div><form id="supportChatForm" class="support-composer"><input name="message" maxlength="500" placeholder="Type your question..." autocomplete="off" required><button class="btn btn-primary" type="submit">Send</button></form></div>
  <aside><div class="card"><div class="card-head"><h3>Quick enquiries</h3></div><div class="support-prompts"><button class="support-prompt" data-support-prompt="Where can I track my order?">Track my order</button><button class="support-prompt" data-support-prompt="How do I submit payment?">Payment help</button><button class="support-prompt" data-support-prompt="How should I upload my artwork?">Artwork guidance</button><button class="support-prompt" data-support-prompt="What are the collection details?">Collection / delivery</button></div></div><div class="card section-gap"><div class="card-head"><h3>Send feedback</h3></div><form id="feedbackForm" class="card-body"><div class="field"><label>Rating</label><select name="rating" required><option value="">Choose a rating</option><option value="5">Excellent - 5 stars</option><option value="4">Good - 4 stars</option><option value="3">Average - 3 stars</option><option value="2">Poor - 2 stars</option><option value="1">Very poor - 1 star</option></select></div><div class="field"><label>Feedback</label><textarea name="message" maxlength="1000" placeholder="Tell us what went well or what we can improve." required></textarea></div><button class="btn btn-primary btn-block">Submit feedback</button></form></div></aside></div>`;
}

function profile(){
  const u=currentUser();
  return pageHead('My profile','View and update your personal information.')+
  `<form id="profileForm" class="card" style="max-width:720px"><div class="card-head"><h3>Personal details</h3></div><div class="card-body"><div class="form-row"><div class="field"><label>Full name</label><input name="name" value="${esc(u.name)}" required></div><div class="field"><label>Email address</label><input name="email" type="email" value="${esc(u.email)}" required></div></div><div class="form-row"><div class="field"><label>Contact number</label><input name="phone" value="${esc(u.phone)}" required></div><div class="field"><label>User ID</label><input value="${esc(u.id)}" readonly></div></div><div class="field"><label>Address</label><textarea name="address">${esc(u.address||'')}</textarea></div><button class="btn btn-primary">Save changes</button></div></form>`;
}

function staffDashboard(){
  const orders=state.orders;
  const stats=[['Total orders',orders.length],['Awaiting review',orders.filter(o=>['Order Submitted','Under Review'].includes(o.status)).length],['Amendments',orders.filter(o=>o.status==='Amendment Required').length],['In production',orders.filter(o=>o.status==='In Production').length],['Payments to verify',state.payments.filter(p=>p.status==='Pending Verification').length],['Ready',orders.filter(o=>o.status==='Ready for Collection').length]];
  return pageHead(`Staff workspace`,`Good morning, ${currentUser().name.split(' ')[0]}.`)+
  `<div class="grid-3">${stats.map(s=>`<div class="stat-card"><div class="stat-label">${s[0]}</div><div class="stat-value">${s[1]}</div></div>`).join('')}</div>
  <div class="card section-gap"><div class="card-head"><h3>Recent orders</h3><button class="text-button" data-route="staff-orders">View all orders</button></div>${orderTable(orders.slice(-6).reverse())}</div>`;
}

let staffFilter='';
function staffOrders(){
  let orders=state.orders.filter(o=>{
    const q=staffFilter.toLowerCase();
    return !q||o.id.toLowerCase().includes(q)||o.customer.toLowerCase().includes(q)||o.status.toLowerCase().includes(q)||o.date.includes(q);
  });
  return pageHead('Order management','Search, review and update customer printing orders.')+
  `<div class="filter-bar"><input id="staffSearch" value="${esc(staffFilter)}" placeholder="Search Order ID, customer, status or date"><select id="statusFilter"><option value="">All statuses</option>${['Order Submitted','Under Review','Amendment Required','Awaiting Payment','Payment Verification','Payment Verified','In Production','Ready for Collection','Completed','Cancelled'].map(s=>`<option>${s}</option>`).join('')}</select></div><div class="card">${orderTable(orders)}</div>`;
}

function staffReview(){
  const o=findOrder(routeParams.id);
  if(!o) return '<div class="empty">Order not found</div>';
  const customer=findCustomer(o.Customer_ID||o.customerId);
  return pageHead(`Review ${o.id}`,'Check specifications, artwork and prepare a quotation.')+
  `<div class="order-layout"><div><div class="card"><div class="card-head"><h3>Customer & order details</h3>${badge(o.status)}</div><div class="detail-grid card-body"><div class="detail-item"><span>Customer</span><strong>${esc(o.customer)}</strong></div><div class="detail-item"><span>Contact</span><strong>${esc(customer?.phone||'—')}</strong></div><div class="detail-item"><span>Product</span><strong>${esc(o.product)}</strong></div><div class="detail-item"><span>Quantity</span><strong>${esc(o.quantity)}</strong></div><div class="detail-item"><span>Size</span><strong>${esc(o.size)}</strong></div><div class="detail-item"><span>Material</span><strong>${esc(o.material)}</strong></div><div class="detail-item"><span>Colour</span><strong>${esc(o.colour)}</strong></div><div class="detail-item"><span>Finishing</span><strong>${esc(o.finishing)}</strong></div></div><div class="detail-block"><strong>Design file</strong>${o.file?`<div class="file-pill"><span>${esc(o.file.name)}</span><button class="btn btn-outline btn-sm" data-download="${esc(o.file.name)}">Preview / download</button></div>`:'<p>Not provided</p>'}</div><div class="detail-block"><strong>Internal remarks</strong><textarea id="reviewRemarks" class="field" style="width:100%;margin-top:8px" placeholder="Add staff remarks"></textarea></div></div></div><aside><div class="card"><div class="card-head"><h3>Review actions</h3></div><div class="card-body"><button class="btn btn-primary btn-block" data-action="accept-review" data-order="${o.id}">Accept for quotation</button><button class="btn btn-outline btn-block" style="margin-top:8px" data-action="open-amendment" data-order="${o.id}">Request amendment</button><div class="field" style="margin-top:14px"><label>Assigned staff</label><select id="assignStaff">${state.users.filter(u=>u.role==='staff').map(u=>`<option value="${u.id}" ${o.assigned===u.id?'selected':''}>${esc(u.name)}</option>`).join('')}  </select></div><button class="btn btn-outline btn-block" data-action="assign-order" data-order="${o.id}">Assign order</button><button class="btn btn-gold btn-block" style="margin-top:8px" data-action="open-status" data-order="${o.id}">Update status</button></div></div><div class="card section-gap"><div class="card-head"><h3>Quotation</h3></div><div class="card-body">${o.quotation?`<div class="quote-total">${rm(quoteTotal(o.quotation))}</div><button class="btn btn-outline btn-block" style="margin-top:12px" data-action="open-quotation" data-order="${o.id}">Edit quotation</button>`:`<button class="btn btn-gold btn-block" data-action="open-quotation" data-order="${o.id}">Prepare quotation</button>`}</div></div></aside></div>`;
}

function staffPayments(){
  const rows=state.payments;
  return pageHead('Payment verification','Review submitted proofs and verify or reject payments.')+
  `<div class="card"><div class="table-wrap"><table class="table"><thead><tr><th>Payment</th><th>Order</th><th>Customer</th><th>Amount</th><th>Method</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(p=>{
    const o=findOrder(p.orderId);
    return `<tr><td><strong>${esc(p.id)}</strong></td><td>${esc(p.orderId)}</td><td>${esc(o?.customer||'—')}</td><td>${rm(p.amount)}</td><td>${esc(p.method)}</td><td>${badge(p.status)}</td><td><button class="text-button" data-action="verify-payment" data-payment="${p.id}" ${p.status==='Verified'?'disabled':''}>Review</button></td></tr>`;
  }).join('')}</tbody></table></div></div>`;
}

function ownerDashboard(){
  const data=getOwnerFilteredData();
  const tabs=[['overview','Overview'],['sales','Sales Performance'],['operations','Orders & Payments'],['customers','Customer Analysis']];
  return pageHead('Owner dashboard','Sales, operations and customer performance.',
    `<div class="owner-actions"><button class="btn btn-outline btn-sm" data-owner-export="sales">Export CSV</button><button class="btn btn-outline btn-sm" data-action="print-report">Print report</button><button class="btn btn-outline btn-sm" data-action="reset-demo">Reset demo</button></div>`)+
    `<div class="owner-tabs">${tabs.map(t=>`<button class="owner-tab ${ownerDashboardTab===t[0]?'active':''}" data-owner-tab="${t[0]}">${t[1]}</button>`).join('')}</div>
    ${ownerFilterBar()}
    <div id="owner-report-content">${ownerDashboardContent(data)}</div>`;
}

function ownerFilterBar(){
  const productOptions=['Banner','Bunting','Corporate Shirt','Sticker','Poster','Flyer','All'];
  const statusOptions=['Order Submitted','Under Review','Amendment Required','Awaiting Payment','Payment Verification','Payment Verified','In Production','Ready for Collection','Completed','Cancelled'];
  return `<div class="owner-filter-bar">
    <div class="owner-filter"><label>From</label><input type="date" id="ownerFrom" value="${esc(ownerFilters.from)}"></div>
    <div class="owner-filter"><label>To</label><input type="date" id="ownerTo" value="${esc(ownerFilters.to)}"></div>
    <div class="owner-filter"><label>View</label><select id="ownerPeriod"><option value="monthly" ${ownerFilters.period==='monthly'?'selected':''}>Monthly</option><option value="quarterly" ${ownerFilters.period==='quarterly'?'selected':''}>Quarterly</option><option value="yearly" ${ownerFilters.period==='yearly'?'selected':''}>Yearly</option></select></div>
    <div class="owner-filter"><label>Product</label><select id="ownerProduct"><option value="">All products</option>${productOptions.slice(0,-1).map(p=>`<option ${ownerFilters.product===p?'selected':''}>${p}</option>`).join('')}</select></div>
    <div class="owner-filter"><label>Order status</label><select id="ownerOrderStatus"><option value="">All statuses</option>${statusOptions.map(s=>`<option ${ownerFilters.orderStatus===s?'selected':''}>${s}</option>`).join('')}</select></div>
    <div class="owner-filter"><label>Payment status</label><select id="ownerPaymentStatus"><option value="">All payments</option>${['Pending Verification','Verified','Rejected'].map(s=>`<option ${ownerFilters.paymentStatus===s?'selected':''}>${s}</option>`).join('')}</select></div>
  </div>`;
}

function ownerPaymentStatus(p){ return p.Payment_Status||p.status||''; }
function ownerPaymentDate(p){ return p.Verification_Date||p.verificationDate||p.Payment_Date||p.date||''; }
function ownerProductCategory(product){
  const s=(product||'').toLowerCase();
  if(s.includes('banner')) return 'Banner';
  if(s.includes('bunting')) return 'Bunting';
  if(s.includes('shirt')||s.includes('t-shirt')) return 'Corporate Shirt';
  if(s.includes('sticker')) return 'Sticker';
  if(s.includes('poster')) return 'Poster';
  if(s.includes('flyer')||s.includes('leaflet')) return 'Flyer';
  return product||'Other';
}

function getOwnerFilteredData(){
  let orders=state.orders.filter(o=>{
    if(ownerFilters.product){
      const match=ownerProductCategory(o.product).toLowerCase()===ownerFilters.product.toLowerCase();
      if(!match)return false;
    }
    if(ownerFilters.orderStatus&&o.status!==ownerFilters.orderStatus)return false;
    if(ownerFilters.from&&String(o.date||'').slice(0,10)<ownerFilters.from)return false;
    if(ownerFilters.to&&String(o.date||'').slice(0,10)>ownerFilters.to)return false;
    return true;
  });
  let payments=state.payments.filter(p=>{
    const o=findOrder(p.Order_ID||p.orderId);
    if(ownerFilters.product&&o&&ownerProductCategory(o.product).toLowerCase()!=ownerFilters.product.toLowerCase())return false;
    if(ownerFilters.orderStatus&&o&&o.status!==ownerFilters.orderStatus)return false;
    if(ownerFilters.paymentStatus&&ownerPaymentStatus(p)!==ownerFilters.paymentStatus)return false;
    const date=String(ownerPaymentDate(p)).slice(0,10);
    if(ownerFilters.from&&date&&date<ownerFilters.from)return false;
    if(ownerFilters.to&&date&&date>ownerFilters.to)return false;
    return true;
  });
  return {orders,payments};
}

function verifiedOwnerPayments(payments){
  return (payments||state.payments).filter(p=>ownerPaymentStatus(p)==='Verified');
}

function ownerSalesTotal(payments){
  return verifiedOwnerPayments(payments).reduce((sum,p)=>sum+Number(p.Payment_Amount||p.amount||0),0);
}

function ownerOutstanding(orders){
  return orders.reduce((sum,o)=>{
    const confirmed=o.quotation?quoteTotal(o.quotation):0;
    return sum+Math.max(0,confirmed-paidTotal(o.id));
  },0);
}

function periodKey(date){
  const d=String(date||'').slice(0,10);
  if(ownerFilters.period==='yearly')return d.slice(0,4)||'No date';
  if(ownerFilters.period==='quarterly'){
    if(!d)return 'No date';
    const month=Number(d.slice(5,7));return `${d.slice(0,4)} Q${Math.ceil(month/3)}`;
  }
  return d.slice(0,7)||'No date';
}

function monthlySalesSeries(payments){
  const totals={};
  verifiedOwnerPayments(payments).forEach(p=>{const key=periodKey(ownerPaymentDate(p));totals[key]=(totals[key]||0)+Number(p.Payment_Amount||p.amount||0)});
  const entries=Object.entries(totals).sort((a,b)=>a[0].localeCompare(b[0]));
  if(ownerFilters.period==='monthly'&&entries.length){
    const latest=entries[entries.length-1][0];
    const [year,month]=latest.split('-').map(Number);
    if(year&&month){
      const complete=[];
      for(let i=5;i>=0;i--){
        const date=new Date(year,month-1-i,1);
        const key=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`;
        complete.push([key,totals[key]||0]);
      }
      return complete;
    }
  }
  return entries;
}

function lineChart(series){
  if(!series.length)return `<div class="analytics-empty">No verified sales in this period</div>`;
  const width=620,height=210,pad=34;
  const max=Math.max(...series.map(v=>v[1]),1);
  const pts=series.map((v,i)=>{
    const x=series.length===1?width/2:pad+i*(width-pad*2)/Math.max(series.length-1,1);
    const y=height-pad-(v[1]/max)*(height-pad*2);
    return [x,y];
  });
  const line=pts.map(p=>p.join(',')).join(' ');
  const area=pts.length?`${pts.map(p=>p.join(',')).join(' ')} ${pts[pts.length-1][0]},${height-pad} ${pts[0][0]},${height-pad}`:'';
  return `<svg class="analytics-line" viewBox="0 0 ${width} ${height}" role="img" aria-label="Sales trend chart">
    <defs><linearGradient id="salesArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f59a23" stop-opacity=".28"/><stop offset="1" stop-color="#f59a23" stop-opacity="0"/></linearGradient></defs>
    ${[0,1,2,3].map(i=>`<line x1="${pad}" y1="${pad+i*(height-pad*2)/3}" x2="${width-pad}" y2="${pad+i*(height-pad*2)/3}" class="chart-grid"/>`).join('')}
    ${area?`<polygon points="${area}" fill="url(#salesArea)"/>`:''}
    ${series.length===1?`<line x1="${pad}" y1="${pts[0][1]}" x2="${width-pad}" y2="${pts[0][1]}" stroke="#f59a23" stroke-width="3" stroke-linecap="round"/>`:line?`<polyline points="${line}" fill="none" stroke="#f59a23" stroke-width="3" stroke-linejoin="round"/>`:''}
    ${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#1e3a63" stroke="white" stroke-width="2"/><text x="${p[0]}" y="${Math.max(18,p[1]-12)}" text-anchor="middle" class="chart-value">${esc(rm(series[i][1]))}</text><text x="${p[0]}" y="${height-8}" text-anchor="middle" class="chart-label">${esc(series[i][0])}</text>`).join('')}
  </svg>`;
}

function barChart(items){
  if(!items.length)return `<div class="analytics-empty">No sales data available</div>`;
  const max=Math.max(...items.map(v=>v[1]),1);
  return `<div class="analytics-bars">${items.map(v=>`<div class="analytics-bar-row"><span>${esc(v[0])}</span><div class="analytics-bar-track"><div class="analytics-bar" style="width:${Math.max(v[1]?8:0,v[1]/max*100)}%"></div></div><strong>${rm(v[1])}</strong></div>`).join('')}</div>`;
}

function ownerDashboardContent(data){
  if(ownerDashboardTab==='sales')return ownerSalesContent(data);
  if(ownerDashboardTab==='operations')return ownerOperationsContent(data);
  if(ownerDashboardTab==='customers')return ownerCustomerContent(data);
  return ownerOverviewContent(data);
}

function ownerOverviewContent(data){
  const orders=data.orders, payments=data.payments;
  const sales=ownerSalesTotal(payments), outstanding=ownerOutstanding(orders);
  const registered=state.customers.length;
  const statusCounts=['Order Submitted','Under Review','Amendment Required','Awaiting Payment','Payment Verification','Payment Verified','In Production','Ready for Collection','Completed','Cancelled'].map(s=>[s,orders.filter(o=>o.status===s).length]);
  const activeStatus=statusCounts.filter(v=>v[1]>0);
  const pending=orders.filter(o=>!['Completed','Cancelled'].includes(o.status)).length;
  const completed=orders.filter(o=>o.status==='Completed').length;
  const series=monthlySalesSeries(payments);
  return `<div class="analytics-kpis">
    ${analyticsKpi('Total sales revenue',rm(sales),'Verified payments received','navy')}
    ${analyticsKpi('Total orders',orders.length,'In selected period','white')}
    ${analyticsKpi('Registered customers',registered,'Customer records','white')}
    ${analyticsKpi('Completed orders',completed,'Successfully completed','white')}
    ${analyticsKpi('Pending orders',pending,'Not completed or cancelled','white')}
    ${analyticsKpi('Outstanding balance',rm(outstanding),'Confirmed amount minus verified payments','orange')}
  </div>
  <div class="analytics-grid-main">
    <div class="card"><div class="card-head"><h3>Monthly sales overview</h3><span class="analytics-caption">${esc(ownerFilters.period)}</span></div><div class="card-body">${lineChart(series)}</div></div>
    <div class="card"><div class="card-head"><h3>Order status distribution</h3></div><div class="card-body">${donutStatus(activeStatus,orders.length)}</div></div>
  </div>
  <div class="analytics-grid-main section-gap">
    <div class="card"><div class="card-head"><h3>Recent orders</h3></div>${orderTable(orders.slice(-6).reverse(),true)}</div>
    <div class="card"><div class="card-head"><h3>Recent payment activities</h3></div>${ownerPaymentTable(payments.slice(-6).reverse())}</div>
  </div>`;
}

function analyticsKpi(label,value,detail,theme='white'){
  return `<div class="analytics-kpi ${theme==='navy'?'navy':theme==='orange'?'orange':''}"><span>${esc(label)}</span><strong>${typeof value==='number'?value:esc(value)}</strong><small>${esc(detail)}</small></div>`;
}

function donutStatus(items,total){
  if(!total)return `<div class="analytics-empty">No order status data</div>`;
  const colors=['#1e3a63','#f59a23','#315b87','#7fa0c2','#94a3b8','#b1bdc9','#c78625','#607da0','#d97706','#b84a4a'];
  let cursor=0;const segments=items.map((v,i)=>{const pct=v[1]/total*100;const s=`${colors[i%colors.length]} ${cursor}% ${cursor+pct}%`;cursor+=pct;return s}).join(',');
  return `<div class="status-donut-wrap"><div class="status-donut" style="background:conic-gradient(${segments})"><div><strong>${total}</strong><span>orders</span></div></div><div class="status-legend">${items.map((v,i)=>`<div><i style="background:${colors[i%colors.length]}"></i><span>${esc(v[0])}</span><strong>${v[1]}</strong></div>`).join('')}</div></div>`;
}

function ownerSalesContent(data){
  const verified=verifiedOwnerPayments(data.payments);
  const sales=ownerSalesTotal(data.payments);
  const avg=verified.length?sales/verified.length:0;
  const productMap={}, countMap={};
  verified.forEach(p=>{const o=findOrder(p.Order_ID||p.orderId);const cat=ownerProductCategory(o?.product);productMap[cat]=(productMap[cat]||0)+Number(p.Payment_Amount||p.amount||0)});
  data.orders.forEach(o=>{const cat=ownerProductCategory(o.product);countMap[cat]=(countMap[cat]||0)+1});
  const productSales=Object.entries(productMap).sort((a,b)=>b[1]-a[1]);
  const productCounts=Object.entries(countMap).sort((a,b)=>b[1]-a[1]);
  const ytdYear=new Date().getFullYear();
  const ytd=verified.filter(p=>String(ownerPaymentDate(p)).startsWith(String(ytdYear))).reduce((n,p)=>n+Number(p.Payment_Amount||p.amount||0),0);
  const monthly=monthlySalesSeries(data.payments);
  return `<div class="analytics-kpis">
    ${analyticsKpi('Verified sales',rm(sales),'Received payment total','navy')}
    ${analyticsKpi('Year-to-date sales',rm(ytd),'Verified payments','white')}
    ${analyticsKpi('Average order value',rm(avg),'Per verified payment','white')}
    ${analyticsKpi('Verified payments',verified.length,'Successful transactions','orange')}
  </div>
  <div class="analytics-grid-main section-gap">
    <div class="card"><div class="card-head"><h3>Sales trend comparison</h3><span class="analytics-caption">${esc(ownerFilters.period)}</span></div><div class="card-body">${lineChart(monthly)}</div></div>
    <div class="card"><div class="card-head"><h3>Sales by product type</h3></div><div class="card-body">${barChart(productSales)}</div></div>
  </div>
  <div class="grid-2 section-gap"><div class="card"><div class="card-head"><h3>Verified payment records</h3></div>${ownerPaymentTable(verified.slice(-8).reverse())}</div><div class="card"><div class="card-head"><h3>Orders by product type</h3></div><div class="card-body">${productCounts.length?`<div class="status-legend">${productCounts.map(v=>`<div><i style="background:#f59a23"></i><span>${esc(v[0])}</span><strong>${v[1]} orders</strong></div>`).join('')}</div>`:'<div class="analytics-empty">No product order data</div>'}</div></div>`;
}

function ownerOperationsContent(data){
  const orders=data.orders,payments=data.payments;
  const outstanding=ownerOutstanding(orders);
  const methods={};
  payments.forEach(p=>{const m=p.Payment_Method||p.method||'Other';methods[m]=(methods[m]||0)+Number(p.Payment_Amount||p.amount||0)});
  const statusLabels=['Under Review','Awaiting Payment','In Production','Ready for Collection','Completed','Cancelled'];
  return `<div class="analytics-kpis">
    ${analyticsKpi('Orders received',orders.length,'Selected operational records','navy')}
    ${analyticsKpi('Payments received',rm(payments.filter(p=>ownerPaymentStatus(p)==='Verified').reduce((n,p)=>n+Number(p.Payment_Amount||p.amount||0),0)),'Verified only','white')}
    ${analyticsKpi('Awaiting verification',payments.filter(p=>ownerPaymentStatus(p)==='Pending Verification').length,'Pending review','orange')}
    ${analyticsKpi('Rejected payments',payments.filter(p=>ownerPaymentStatus(p)==='Rejected').length,'Not included in revenue','white')}
    ${analyticsKpi('Outstanding balance',rm(outstanding),'Confirmed less verified','white')}
  </div>
  <div class="grid-2 section-gap"><div class="card"><div class="card-head"><h3>Order status monitor</h3></div><div class="card-body">${statusLabels.map(s=>`<div class="quote-row"><span>${esc(s)}</span><strong>${orders.filter(o=>o.status===s).length}</strong></div>`).join('')}</div></div><div class="card"><div class="card-head"><h3>Payment value by method</h3></div><div class="card-body">${Object.keys(methods).length?barChart(Object.entries(methods)):'<div class="analytics-empty">No payment records</div>'}</div></div></div>
  <div class="analytics-grid-main section-gap"><div class="card"><div class="card-head"><h3>Order report</h3><button class="btn btn-outline btn-sm" data-owner-export="orders">Export orders</button></div>${orderTable(orders.slice(-10).reverse(),true)}</div><div class="card"><div class="card-head"><h3>Payment report</h3><button class="btn btn-outline btn-sm" data-owner-export="payments">Export payments</button></div>${ownerPaymentTable(payments.slice(-10).reverse())}</div></div>`;
}

function ownerCustomerContent(data){
  const customers=state.customers;
  const customerStats=customers.map(c=>{
    const orders=state.orders.filter(o=>(o.Customer_ID||o.customerId)===c.Customer_ID);
    const sales=orders.reduce((n,o)=>n+paidTotal(o.id),0);
    return {customer:c,orders:orders.length,sales};
  }).sort((a,b)=>b.orders-a.orders||b.sales-a.sales);
  const monthly={};
  customers.forEach(c=>{const date=c.Registered_Date||c.RegisteredDate||'';if(date){const key=periodKey(date);monthly[key]=(monthly[key]||0)+1}});
  const monthlyRows=Object.entries(monthly).sort((a,b)=>a[0].localeCompare(b[0]));
  const returning=customerStats.filter(v=>v.orders>1).length;
  return `<div class="analytics-kpis">
    ${analyticsKpi('Registered customers',customers.length,'Actual customer records','navy')}
    ${analyticsKpi('Returning customers',returning,'More than one order','white')}
    ${analyticsKpi('Highest order volume',customerStats[0]?.orders||0,customerStats[0]?.customer.Full_Name||'No customers','orange')}
  </div>
  <div class="analytics-grid-main section-gap">
    <div class="card"><div class="card-head"><h3>New customers by month</h3></div><div class="card-body">${monthlyRows.length?`<div class="status-legend">${monthlyRows.map(v=>`<div><i style="background:#f59a23"></i><span>${esc(v[0])}</span><strong>${v[1]} customers</strong></div>`).join('')}</div>`:'<div class="analytics-empty">No registration dates recorded</div>'}</div></div>
    <div class="card"><div class="card-head"><h3>Customer activity</h3></div><div class="table-wrap"><table class="table"><thead><tr><th>Customer</th><th>Orders</th><th>Verified spend</th><th>Frequency</th></tr></thead><tbody>${customerStats.map(v=>`<tr><td><strong>${esc(v.customer.Full_Name)}</strong><br><small>${esc(v.customer.Email)}</small></td><td>${v.orders}</td><td>${rm(v.sales)}</td><td>${v.orders>1?'Returning':'New / Single'}</td></tr>`).join('')||'<tr><td colspan="4">No customer records</td></tr>'}</tbody></table></div></div>
  </div>`;
}

function ownerPaymentTable(payments){
  if(!payments.length)return '<div class="analytics-empty">No payment records</div>';
  return `<div class="table-wrap"><table class="table"><thead><tr><th>Payment</th><th>Order</th><th>Date</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead><tbody>${payments.map(p=>`<tr><td><strong>${esc(p.Payment_ID||p.id)}</strong></td><td>${esc(p.Order_ID||p.orderId)}</td><td>${esc((p.Payment_Date||p.date||'').toString().slice(0,10))}</td><td>${rm(p.Payment_Amount||p.amount||0)}</td><td>${esc(p.Payment_Method||p.method||'—')}</td><td>${badge(ownerPaymentStatus(p))}</td></tr>`).join('')}</tbody></table></div>`;
}

function ownerOrders(){
  return pageHead('Manage all orders','Monitor assignments, progress and payments.')+
  `<div class="filter-bar"><input id="ownerSearch" placeholder="Search orders"><select id="ownerStatus"><option value="">All statuses</option><option>In Production</option><option>Awaiting Payment</option><option>Completed</option></select></div><div class="card">${orderTable(state.orders)}</div>`;
}

function staffManagement(){
  const staff=state.users.filter(u=>u.role==='staff');
  return pageHead('Staff accounts','Create, update and manage user access.')+
  `<div class="card"><div class="card-head"><h3>Team members</h3><button class="btn btn-primary btn-sm" data-action="add-staff">＋ Add staff</button></div><div class="table-wrap"><table class="table"><thead><tr><th>User ID</th><th>Name</th><th>Login</th><th>Email</th><th>Role</th><th>Status</th><th></th></tr></thead><tbody>${staff.map(u=>`<tr><td>${esc(u.id)}</td><td><strong>${esc(u.name)}</strong></td><td>${esc(u.login)}</td><td>${esc(u.email)}</td><td>Staff</td><td><span class="badge ${u.active?'':'red'}">${u.active?'Active':'Inactive'}</span></td><td><button class="text-button" data-action="toggle-staff" data-user="${u.id}">${u.active?'Deactivate':'Activate'}</button></td></tr>`).join('')}</tbody></table></div></div>`;
}

function reports(){
  const reports=[
    ['Order Summary','All orders, specifications and current values','order'],
    ['Customer Orders','Orders grouped by customer','customer'],
    ['Order Status','Current status for every order','status'],
    ['Payment Verification','Submitted, verified and rejected payments','payment'],
    ['Outstanding Payments','Unpaid and partially paid quotations','outstanding'],
    ['Completed Orders','Orders confirmed as completed','completed'],
    ['Monthly Sales','Confirmed order value by month','sales'],
    ['Staff Assignments','Orders assigned to each staff member','assignment']
  ];
  return pageHead('Management reports','Generate and export operational reports.')+
  `<div class="grid-3">${reports.map(r=>`<article class="card report-card" style="padding:16px" data-report="${r[2]}"><div class="report-icon">▥</div><h3>${r[0]}</h3><p>${r[1]}</p></article>`).join('')}</div>`;
}

function bindEvents(){
  app.querySelectorAll('[data-route]').forEach(el=>el.addEventListener('click',()=>{
    const r=el.dataset.route;
    if(el.dataset.order) routeParams={id:el.dataset.order};
    if(r==='payment'&&el.dataset.order) routeParams={id:el.dataset.order};
    if(el.dataset.jump) setTimeout(()=>document.querySelector('#'+el.dataset.jump)?.scrollIntoView({behavior:'smooth'}),50);
    nav(r);
  }));
  app.querySelectorAll('[data-public-product]').forEach(el=>el.addEventListener('click',()=>{
    pendingProduct=Number(el.dataset.publicProduct);selectedProduct=pendingProduct;
    nav('login');
  }));
  app.querySelectorAll('[data-product]').forEach(el=>el.addEventListener('click',()=>{ selectedProduct=Number(el.dataset.product); nav('product'); }));
  app.querySelectorAll('[data-demo]').forEach(el=>el.addEventListener('click',()=>{const u=state.users.find(x=>x.id===el.dataset.demo); const i=$('[name=login]',app); const p=$('[name=password]',app); i.value=u.login;p.value=u.password; }));
  app.querySelectorAll('[data-order-tab]').forEach(el=>el.addEventListener('click',()=>{orderTab=el.dataset.orderTab;render();}));
  app.querySelectorAll('[data-payment-step]').forEach(el=>el.addEventListener('click',()=>{paymentStep=el.dataset.paymentStep;render();}));
  app.querySelectorAll('[data-payment]').forEach(el=>el.addEventListener('click',()=>{routeParams={id:el.dataset.payment};paymentStep='summary';nav('payment');}));
  app.querySelectorAll('[data-action]').forEach(el=>el.addEventListener('click',()=>handleAction(el)));
  app.querySelectorAll('[data-download]').forEach(el=>el.addEventListener('click',()=>{
    const file=state.designFiles.find(f=>f.File_Name===el.dataset.download);
    if(file?.Data_URL){downloadDataURL(file.Data_URL,file.File_Name);return;}
    const proof=state.payments.find(p=>p.Payment_Proof===el.dataset.download||p.proof===el.dataset.download);
    if(proof?.Proof_Data_URL){downloadDataURL(proof.Proof_Data_URL,el.dataset.download);return;}
    downloadText(el.dataset.download,'Cetak Empire demonstration file reference:\n'+el.dataset.download);
  }));
  app.querySelectorAll('[data-report]').forEach(el=>el.addEventListener('click',()=>exportReport(el.dataset.report)));

  const login=$('#loginForm');
  if(login) login.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(login), identity=d.get('login').trim(), password=d.get('password');
    const customer=state.customers.find(c=>(c.Email.toLowerCase()===identity.toLowerCase()||c.Customer_ID===identity)&&c.Password===password);
    const u=state.users.find(x=>(x.login===identity||x.email?.toLowerCase()===identity.toLowerCase())&&x.password===password);
    if((!customer&&!u)||u?.active===false){toast('Invalid email, username or password.');return;}
    if(customer){
      state.session=customer.Customer_ID;
      save();
      route=pendingProduct!==null?'order':'dashboard';
      pendingProduct=null;
    }else{
      state.session=u.id;
      save();
      route=u.role==='staff'?'staff-dashboard':'owner-dashboard';
    }
    nav(route); toast('Welcome back.');
  });
  const reg=$('#registerForm');
  if(reg) reg.addEventListener('submit',e=>{
    e.preventDefault(); const d=new FormData(reg);
    const email=String(d.get('email')).trim().toLowerCase(), password=String(d.get('password'));
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast('Enter a valid email address.');return;}
    if(password!==d.get('confirm')){toast('Passwords do not match.');return;}
    if(state.customers.some(c=>c.Email.toLowerCase()===email)){toast('A customer account already exists for this email.');return;}
    const id='C'+String(state.customers.length+1).padStart(3,'0');
    state.customers.push({Customer_ID:id,Full_Name:d.get('name').trim(),Email:email,Password:password,Contact_Number:d.get('phone').trim(),Address:d.get('address').trim(),Registered_Date:new Date().toISOString().slice(0,10)});
    save(); toast('Account created. Please sign in.');
    route='login'; nav('login');
  });
  const forgot=$('#forgotForm');
  if(forgot) forgot.addEventListener('submit',e=>{e.preventDefault();toast('Reset instructions have been sent.');route='login';nav('login');});
  const order=$('#orderForm');
  if(order) order.addEventListener('submit',async e=>{
    e.preventDefault(); const d=new FormData(order); const file=d.get('design');
    if(!d.get('size')||!d.get('material')||!d.get('colour')){toast('Please complete all required specifications.');return;}
    const n=state.orders.reduce((m,o)=>Math.max(m,Number(o.id.split('-').pop())||0),1000)+1;
    const id=`CE-2026-${n}`;
    const u=currentUser();
    const newOrder={
      id,Customer_ID:u.id,customerId:u.id,customer:u.name,product:d.get('product'),quantity:Number(d.get('quantity')),size:d.get('size'),material:d.get('material'),colour:d.get('colour'),printing:d.get('printing'),finishing:d.get('finishing'),instructions:d.get('instructions'),
      file:null,date:new Date().toISOString().slice(0,10),status:'Order Submitted',Assigned_To:null,assigned:null,quotation:null,accepted:false,expected:'',
      fulfilment:{method:d.get('method'),address:d.get('address'),readyDate:'',instructions:'',tracking:''},
      history:[{status:'Order Submitted',date:new Date().toLocaleString('en-MY'),remarks:'Order received by Cetak Empire.',by:'System'}]
    };
    state.orders.push(newOrder);
    if(file&&file.name){
      const dataURL=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(file);});
      const designFile={Design_File_ID:`DF-${id}-01`,Order_ID:id,File_Name:file.name,File_Type:file.type,File_Location:`browser://design-files/${id}/${file.name}`,Upload_Date:new Date().toISOString(),Data_URL:dataURL};
      state.designFiles.push(designFile);newOrder.file={name:file.name,type:file.type,location:designFile.File_Location,dataURL};
    }
    createStatusUpdate(newOrder,'Order Submitted','Order received by Cetak Empire.',null,'');
    state.notifications.unshift({id:Date.now(),user:u.id,text:`Order ${id} was submitted successfully.`,time:new Date().toLocaleString('en-MY'),read:false}); save();
    routeParams={id}; route='orderconfirm'; nav(route); toast('Printing order submitted.');
  });
  const pay=$('#paymentForm');
  if(pay) pay.addEventListener('submit',async e=>{
    e.preventDefault(); const d=new FormData(pay); const o=findOrder(routeParams.id); if(!o)return;
    if(!o.accepted){toast('Accept the quotation before submitting payment.');return;}
    const proof=d.get('proof');
    if(!proof||!proof.name){toast('Payment proof is required.');return;}
    const proofData=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(proof);});
    const n=state.payments.filter(p=>p.orderId===o.id).length+1;
    const payment={
      id:`PAY-${o.id.split('-').pop()}-${String(n).padStart(2,'0')}`,
      Payment_ID:`PAY-${o.id.split('-').pop()}-${String(n).padStart(2,'0')}`,
      orderId:o.id,Order_ID:o.id,
      amount:Number(d.get('amount')),Payment_Amount:Number(d.get('amount')),
      date:d.get('date'),Payment_Date:d.get('date'),
      method:d.get('method'),Payment_Method:d.get('method'),
      ref:d.get('ref'),Transaction_Reference:d.get('ref'),
      proof:proof.name,Payment_Proof:proof.name,Proof_Data_URL:proofData,
      status:'Pending Verification',Payment_Status:'Pending Verification',
      verifiedBy:'',Verified_By:null,verificationDate:'',Verification_Date:'',
      remarks:'',Verification_Remarks:''
    };
    state.payments.push(payment); o.status='Payment Verification'; addHistory(o,'Payment Verification','Payment submitted and awaiting verification.','Customer');
    state.notifications.unshift({id:Date.now(),user:o.customerId,text:`Payment submitted for ${o.id}.`,time:new Date().toLocaleString('en-MY'),read:false}); save(); paymentStep='history'; render(); toast('Payment submitted for verification.');
  });
  const profileForm=$('#profileForm');
  if(profileForm) profileForm.addEventListener('submit',e=>{
    e.preventDefault();const d=new FormData(profileForm),u=currentUser();
    if(u.role==='customer'){
      const c=findCustomer(u.id);Object.assign(c,{Full_Name:d.get('name'),Email:d.get('email'),Contact_Number:d.get('phone'),Address:d.get('address')});
    }else Object.assign(u,{name:d.get('name'),email:d.get('email'),phone:d.get('phone'),address:d.get('address')||''});
    save();toast('Profile updated.');render();
  });
  const submitSupportMessage=(message)=>{
    const text=String(message||'').trim();
    if(!text)return;
    const u=currentUser();
    const time=new Date().toLocaleString('en-MY');
    state.supportChats.push({userId:u.id,sender:'user',text,time});
    state.supportChats.push({userId:u.id,sender:'assistant',text:supportReply(text),time});
    save();
    render();
  };
  const supportForm=$('#supportChatForm');
  if(supportForm) supportForm.addEventListener('submit',e=>{
    e.preventDefault();
    submitSupportMessage(new FormData(supportForm).get('message'));
  });
  app.querySelectorAll('[data-support-prompt]').forEach(el=>el.addEventListener('click',()=>{
    submitSupportMessage(el.dataset.supportPrompt);
  }));
  const feedbackForm=$('#feedbackForm');
  if(feedbackForm) feedbackForm.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(feedbackForm),u=currentUser();
    state.feedback.push({id:`FB-${Date.now()}`,userId:u.id,customer:u.name,rating:Number(d.get('rating')),message:String(d.get('message')).trim(),date:new Date().toISOString()});
    save();
    feedbackForm.reset();
    toast('Thank you. Your feedback has been submitted.');
  });
  const staffSearch=$('#staffSearch');
  if(staffSearch) staffSearch.addEventListener('input',()=>{staffFilter=staffSearch.value;const sel=$('#statusFilter'); const rows=state.orders.filter(o=>{const q=staffFilter.toLowerCase();return(!q||o.id.toLowerCase().includes(q)||o.customer.toLowerCase().includes(q)||o.status.toLowerCase().includes(q)||o.date.includes(q))&&(!sel?.value||o.status===sel.value)}); $('.card',app).innerHTML=orderTable(rows);});
  const statusFilter=$('#statusFilter');
  if(statusFilter) statusFilter.addEventListener('change',()=>staffSearch?.dispatchEvent(new Event('input')));
  const ownerSearch=$('#ownerSearch');
  if(ownerSearch) ownerSearch.addEventListener('input',()=>{const status=$('#ownerStatus')?.value;const q=ownerSearch.value.toLowerCase();const rows=state.orders.filter(o=>(!q||o.id.toLowerCase().includes(q)||o.customer.toLowerCase().includes(q)||o.status.toLowerCase().includes(q))&&(!status||o.status===status)); $('.card',app).innerHTML=orderTable(rows);});
  const ownerStatus=$('#ownerStatus');
  if(ownerStatus) ownerStatus.addEventListener('change',()=>ownerSearch?.dispatchEvent(new Event('input')));
  app.querySelectorAll('[data-owner-tab]').forEach(el=>el.addEventListener('click',()=>{ownerDashboardTab=el.dataset.ownerTab;render();}));
  const ownerFilterIds=['ownerFrom','ownerTo','ownerPeriod','ownerProduct','ownerOrderStatus','ownerPaymentStatus'];
  ownerFilterIds.forEach(id=>{
    const el=$('#'+id);
    if(el) el.addEventListener('change',()=>{
      ownerFilters.from=$('#ownerFrom')?.value||'';
      ownerFilters.to=$('#ownerTo')?.value||'';
      ownerFilters.period=$('#ownerPeriod')?.value||'monthly';
      ownerFilters.product=$('#ownerProduct')?.value||'';
      ownerFilters.orderStatus=$('#ownerOrderStatus')?.value||'';
      ownerFilters.paymentStatus=$('#ownerPaymentStatus')?.value||'';
      render();
    });
  });
  app.querySelectorAll('[data-owner-export]').forEach(el=>el.addEventListener('click',()=>exportOwnerReport(el.dataset.ownerExport)));
  app.querySelectorAll('[data-action="toggle-password"]').forEach(el=>el.addEventListener('click',()=>{const p=$('input[type=password],input[type=text]',el.parentElement);if(p){p.type=p.type==='password'?'text':'password';el.textContent=p.type==='password'?'Show':'Hide';}}));
  app.querySelectorAll('[data-action="menu"]').forEach(el=>el.addEventListener('click',()=>$('#sidebar')?.classList.toggle('open')));
}

function addHistory(o,status,remarks,by){
  o.history=o.history||[]; o.history.push({status,date:new Date().toLocaleString('en-MY'),remarks,by});
  const previous=o.history.length>1?o.history[o.history.length-2].status:(o.status||null);
  createStatusUpdate(o,status,remarks,by==='Customer'||by==='System'?null:by||null,previous);
  state.notifications.unshift({id:Date.now(),user:o.customerId,text:`${o.id} status updated to ${status}.`,time:new Date().toLocaleString('en-MY'),read:false});
}

function createStatusUpdate(o,newStatus,remarks,updatedBy,previousStatus){
  const now=new Date();
  const previous=previousStatus===undefined?'':previousStatus||o.status||null;
  state.statusUpdates=state.statusUpdates||[];
  state.statusUpdates.push({
    Status_Update_ID:`SU-${o.id}-${Date.now()}-${Math.floor(Math.random()*1000)}`,
    Order_ID:o.id,
    Updated_By:updatedBy,
    Previous_Status:previous,
    New_Status:newStatus,
    Update_DateTime:now.toISOString(),
    Remarks:remarks||''
  });
}

function handleAction(el){
  const action=el.dataset.action;
  if(action==='logout'){state.session=null;save();route='login';nav('login');toast('You have been logged out.');}
  if(action==='mark-read'){const u=currentUser();state.notifications.forEach(n=>{if(u.role==='customer'?n.user===u.id:true)n.read=true});save();render();}
  if(action==='toggle-password'){const input=el.previousElementSibling;if(input){input.type=input.type==='password'?'text':'password';el.textContent=input.type==='password'?'Show':'Hide';}}
  if(action==='accept-review'){const o=findOrder(el.dataset.order);o.status='Under Review';addHistory(o,'Under Review',$('#reviewRemarks')?.value||'Order accepted for quotation preparation.',currentUser().id);save();render();toast('Order accepted for quotation preparation.');}
  if(action==='assign-order'){const o=findOrder(el.dataset.order);const staffId=$('#assignStaff').value;if(!state.users.some(u=>u.id===staffId&&u.role==='staff')){toast('Select a valid staff member.');return;}o.assigned=staffId;o.Assigned_To=staffId;save();toast('Staff assigned successfully.');render();}
  if(action==='open-amendment') openAmendment(el.dataset.order);
  if(action==='open-quotation') openQuotation(el.dataset.order);
  if(action==='verify-payment') openVerifyPayment(el.dataset.payment);
  if(action==='open-status') openStatus(el.dataset.order);
  if(action==='cancel-order') openCancel(el.dataset.order);
  if(action==='artwork-approve'){
    const o=findOrder(el.dataset.order);
    const verified=state.payments.some(p=>(p.Order_ID||p.orderId)===o.id&&(p.Payment_Status||p.status)==='Verified');
    if(!verified){toast('Artwork cannot enter production until payment is verified.');return;}
    o.status='In Production';addHistory(o,'In Production','Artwork approved by customer.',o.customerId);save();render();toast('Artwork approved. Production may begin.');
  }
  if(action==='accept-quotation'){const o=findOrder(el.dataset.order);o.accepted=true;o.status='Awaiting Payment';addHistory(o,'Awaiting Payment','Quotation accepted by customer.',o.customerId);save();render();toast('Quotation accepted. You can now submit payment.');}
  if(action==='open-amendment-customer') openCustomerClarification(el.dataset.order);
  if(action==='cancel-order') openCancel(el.dataset.order);
  if(action==='add-staff') openAddStaff();
  if(action==='toggle-staff'){const u=state.users.find(x=>x.id===el.dataset.user);u.active=!u.active;save();render();toast(`Account ${u.active?'activated':'deactivated'}.`);}
  if(action==='reset-demo'){state=structuredClone(seed);save();route='owner-dashboard';nav(route);toast('Demo data reset.');}
  if(action==='print-report')window.print();
}

function openModal(html){
  const existing=$('.modal-backdrop');if(existing)existing.remove();
  const div=document.createElement('div');div.className='modal-backdrop';div.innerHTML=`<div class="modal">${html}</div>`;document.body.appendChild(div);
  div.addEventListener('click',e=>{if(e.target===div)div.remove();});
  div.querySelectorAll('[data-close]').forEach(x=>x.addEventListener('click',()=>div.remove()));
}

function openAmendment(orderId){
  openModal(`<div class="modal-head"><h3>Request amendment</h3><button class="icon-btn" data-close>×</button></div><form id="amendForm"><div class="modal-body"><div class="field"><label>Amendment reason *</label><input name="reason" required></div><div class="field"><label>Required changes *</label><textarea name="changes" required></textarea></div><div class="field"><label>Additional instructions</label><textarea name="instructions"></textarea></div></div><div class="modal-foot"><button type="button" class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary">Submit request</button></div></form>`);
  $('#amendForm')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),o=findOrder(orderId);o.status='Amendment Required';addHistory(o,'Amendment Required',`${d.get('reason')}: ${d.get('changes')} ${d.get('instructions')||''}`,currentUser().id);save();$('.modal-backdrop')?.remove();render();toast('Amendment request sent to customer.');});
}

function openQuotation(orderId){
  const o=findOrder(orderId), q=o.quotation||{product:0,production:0,additional:0,discount:0,tax:0,remarks:''};
  openModal(`<div class="modal-head"><h3>${o.quotation?'Edit':'Prepare'} quotation</h3><button class="icon-btn" data-close>×</button></div><form id="quoteForm"><div class="modal-body"><div class="form-row"><div class="field"><label>Product price</label><input name="product" type="number" min="0" step="0.01" value="${q.product}" required></div><div class="field"><label>Printing / production</label><input name="production" type="number" min="0" step="0.01" value="${q.production}" required></div></div><div class="form-row"><div class="field"><label>Additional charges</label><input name="additional" type="number" min="0" step="0.01" value="${q.additional}" required></div><div class="field"><label>Discount</label><input name="discount" type="number" min="0" step="0.01" value="${q.discount}" required></div></div><div class="field"><label>Tax</label><input name="tax" type="number" min="0" step="0.01" value="${q.tax}" required></div><div class="field"><label>Quotation remarks</label><textarea name="remarks">${esc(q.remarks)}</textarea></div></div><div class="modal-foot"><button type="button" class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary">Save & send quotation</button></div></form>`);
  $('#quoteForm')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);o.quotation={product:Number(d.get('product')),production:Number(d.get('production')),additional:Number(d.get('additional')),discount:Number(d.get('discount')),tax:Number(d.get('tax')),remarks:d.get('remarks'),preparedBy:currentUser().id,date:new Date().toISOString().slice(0,10)};o.accepted=false;o.status='Awaiting Payment';addHistory(o,'Awaiting Payment','Quotation prepared and sent for customer approval.',currentUser().id);save();$('.modal-backdrop')?.remove();render();toast(`Quotation of ${rm(quoteTotal(o.quotation))} sent.`);});
}

function openVerifyPayment(paymentId){
  const p=state.payments.find(x=>x.id===paymentId),o=findOrder(p.orderId);
  openModal(`<div class="modal-head"><h3>Verify payment ${p.id}</h3><button class="icon-btn" data-close>×</button></div><div class="modal-body"><div class="detail-grid"><div class="detail-item"><span>Order</span><strong>${esc(p.orderId)}</strong></div><div class="detail-item"><span>Customer</span><strong>${esc(o?.customer||'—')}</strong></div><div class="detail-item"><span>Amount</span><strong>${rm(p.amount)}</strong></div><div class="detail-item"><span>Method</span><strong>${esc(p.method)}</strong></div><div class="detail-item"><span>Reference</span><strong>${esc(p.ref||'—')}</strong></div><div class="detail-item"><span>Proof</span><strong>${esc(p.proof)}</strong></div></div><button class="btn btn-outline btn-sm" style="margin-top:12px" data-download="${esc(p.proof)}">Preview / download proof</button><div class="field" style="margin-top:14px"><label>Verification remarks</label><textarea id="verifyRemarks" placeholder="Reason or confirmation">${esc(p.remarks||'')}</textarea></div></div><div class="modal-foot"><button class="btn btn-danger" id="rejectPayment">Reject</button><button class="btn btn-primary" id="approvePayment">Approve payment</button></div>`);
  $('#approvePayment')?.addEventListener('click',()=>{const remarks=$('#verifyRemarks').value||'Verified successfully.';p.status='Verified';p.Payment_Status='Verified';p.verifiedBy=currentUser().id;p.Verified_By=currentUser().id;p.verificationDate=new Date().toLocaleString('en-MY');p.Verification_Date=new Date().toISOString();p.remarks=remarks;p.Verification_Remarks=remarks;if(o.status==='Payment Verification'||o.status==='Awaiting Payment'||o.status==='Payment Rejected')o.status='Payment Verified';addHistory(o,'Payment Verified',remarks,currentUser().id);save();$('.modal-backdrop')?.remove();render();toast('Payment approved.');});
  $('#rejectPayment')?.addEventListener('click',()=>{const remarks=$('#verifyRemarks').value||'Payment proof could not be verified.';p.status='Rejected';p.Payment_Status='Rejected';p.verifiedBy=currentUser().id;p.Verified_By=currentUser().id;p.verificationDate=new Date().toLocaleString('en-MY');p.Verification_Date=new Date().toISOString();p.remarks=remarks;p.Verification_Remarks=remarks;o.status='Awaiting Payment';addHistory(o,'Payment Rejected',remarks,currentUser().id);save();$('.modal-backdrop')?.remove();render();toast('Payment rejected.');});
}

function openStatus(orderId){
  const o=findOrder(orderId);
  openModal(`<div class="modal-head"><h3>Update order progress</h3><button class="icon-btn" data-close>×</button></div><form id="statusForm"><div class="modal-body"><div class="field"><label>New status</label><select name="status">${['Under Review','Payment Verified','In Production','Ready for Collection','Completed','Cancelled'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select></div><div class="field"><label>Customer-facing remarks</label><textarea name="remarks" required></textarea></div><div class="form-row"><div class="field"><label>Expected completion</label><input name="expected" type="date" value="${o.expected}"></div><div class="field"><label>Fulfilment method</label><select name="method"><option ${o.fulfilment.method==='Collection'?'selected':''}>Collection</option><option ${o.fulfilment.method==='Delivery'?'selected':''}>Delivery</option></select></div></div><div class="field"><label>Collection / delivery address</label><input name="address" value="${esc(o.fulfilment.address)}"></div><div class="form-row"><div class="field"><label>Ready date</label><input name="ready" type="date" value="${o.fulfilment.readyDate}"></div><div class="field"><label>Tracking number</label><input name="tracking" value="${esc(o.fulfilment.tracking)}"></div></div></div><div class="modal-foot"><button type="button" class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary">Update status</button></div></form>`);
  $('#statusForm')?.addEventListener('submit',e=>{
    e.preventDefault();const d=new FormData(e.target),previous=o.status,newStatus=d.get('status');
    const verified=state.payments.some(p=>(p.Order_ID||p.orderId)===o.id&&(p.Payment_Status||p.status)==='Verified');
    if(['Payment Verified','In Production','Ready for Collection','Completed'].includes(newStatus)&&!verified){toast('Production requires a verified payment.');return;}
    if(newStatus==='In Production'&&o.status==='Payment Rejected'){toast('Rejected payments cannot enter production.');return;}
    o.status=newStatus;o.expected=d.get('expected');o.fulfilment.method=d.get('method');o.fulfilment.address=d.get('address');o.fulfilment.readyDate=d.get('ready');o.fulfilment.tracking=d.get('tracking');addHistory(o,o.status,`${d.get('remarks')} (Previous: ${previous})`,currentUser().id);save();$('.modal-backdrop')?.remove();render();toast('Order status updated.');
  });
}

function openCancel(orderId){
  openModal(`<div class="modal-head"><h3>Request cancellation</h3><button class="icon-btn" data-close>×</button></div><form id="cancelForm"><div class="modal-body"><div class="field"><label>Reason for cancellation *</label><textarea name="reason" required></textarea></div></div><div class="modal-foot"><button type="button" class="btn btn-outline" data-close>Close</button><button class="btn btn-danger">Submit request</button></div></form>`);
  $('#cancelForm')?.addEventListener('submit',e=>{e.preventDefault();const o=findOrder(orderId);state.notifications.unshift({id:Date.now(),user:'U001',text:`Cancellation requested for ${o.id}: ${new FormData(e.target).get('message')||new FormData(e.target).get('reason')}`,time:new Date().toLocaleString('en-MY'),read:false});save();$('.modal-backdrop')?.remove();render();toast('Cancellation request submitted for staff approval.');});
}

function openCustomerClarification(orderId){
  openModal(`<div class="modal-head"><h3>Request quotation clarification</h3><button class="icon-btn" data-close>×</button></div><form id="clarificationForm"><div class="modal-body"><div class="field"><label>Your question or requested clarification *</label><textarea name="message" required></textarea></div></div><div class="modal-foot"><button type="button" class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary">Send clarification</button></div></form>`);
  $('#clarificationForm')?.addEventListener('submit',e=>{e.preventDefault();const o=findOrder(orderId);state.notifications.unshift({id:Date.now(),user:'U001',text:`Clarification requested for ${o.id}: ${new FormData(e.target).get('message')}`,time:new Date().toLocaleString('en-MY'),read:false});save();$('.modal-backdrop')?.remove();render();toast('Clarification sent to Cetak Empire.');});
}

function openAddStaff(){
  openModal(`<div class="modal-head"><h3>Add staff account</h3><button class="icon-btn" data-close>×</button></div><form id="addStaffForm"><div class="modal-body"><div class="field"><label>Full name</label><input name="name" required></div><div class="form-row"><div class="field"><label>Login ID</label><input name="login" required></div><div class="field"><label>Password</label><input name="password" type="password" minlength="6" required></div></div><div class="field"><label>Email</label><input name="email" type="email" required></div></div><div class="modal-foot"><button type="button" class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary">Create staff</button></div></form>`);
  $('#addStaffForm')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);const n=state.users.filter(u=>u.role==='staff').length+1;state.users.push({id:`U${String(n+1).padStart(3,'0')}`,role:'staff',login:d.get('login'),password:d.get('password'),name:d.get('name'),email:d.get('email'),phone:'',active:true});save();$('.modal-backdrop')?.remove();render();toast('Staff account created.');});
}

function downloadText(filename,text){
  const blob=new Blob([text],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);toast(`Downloaded ${filename}`);
}

function downloadDataURL(dataURL,filename){
  const a=document.createElement('a');a.href=dataURL;a.download=filename;document.body.appendChild(a);a.click();a.remove();toast(`Downloaded ${filename}`);
}

function exportReport(type){
  let rows=[['Type','Identifier','Customer','Amount','Status']];
  if(type==='payment') rows=rows.concat(state.payments.map(p=>['Payment',p.id,p.orderId,p.amount,p.status]));
  else if(type==='outstanding') rows=rows.concat(state.orders.filter(o=>o.quotation&&paidTotal(o.id)<quoteTotal(o.quotation)).map(o=>['Outstanding',o.id,o.customer,(quoteTotal(o.quotation)-paidTotal(o.id)).toFixed(2),o.status]));
  else if(type==='completed') rows=rows.concat(state.orders.filter(o=>o.status==='Completed').map(o=>['Completed',o.id,o.customer,o.quotation?quoteTotal(o.quotation).toFixed(2):'0',o.status]));
  else if(type==='assignment') rows=rows.concat(state.orders.map(o=>['Assignment',o.id,o.customer,state.users.find(u=>u.id===o.assigned)?.name||'Unassigned',o.status]));
  else rows=rows.concat(state.orders.map(o=>[type,o.id,o.customer,o.quotation?quoteTotal(o.quotation).toFixed(2):'0',o.status]));
  downloadText(`cetak-empire-${type}-report.csv`,rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n'));
  toast('CSV report exported.');
}

function exportOwnerReport(type){
  const data=getOwnerFilteredData();
  let rows=[];
  if(type==='orders'){
    rows=[['Order ID','Customer','Product','Quantity','Date','Status','Confirmed Amount','Verified Payments','Outstanding']];
    data.orders.forEach(o=>{const confirmed=o.quotation?quoteTotal(o.quotation):0;rows.push([o.id,customerName(o.Customer_ID||o.customerId),o.product,o.quantity,o.date,o.status,confirmed.toFixed(2),paidTotal(o.id).toFixed(2),Math.max(0,confirmed-paidTotal(o.id)).toFixed(2)])});
  }else if(type==='payments'){
    rows=[['Payment ID','Order ID','Customer','Payment Date','Amount','Method','Reference','Status','Verified By','Verification Date','Remarks']];
    data.payments.forEach(p=>{const o=findOrder(p.Order_ID||p.orderId);rows.push([p.Payment_ID||p.id,p.Order_ID||p.orderId,o?.customer||customerName(o?.Customer_ID||o?.customerId),p.Payment_Date||p.date||'',p.Payment_Amount||p.amount||0,p.Payment_Method||p.method||'',p.Transaction_Reference||p.ref||'',ownerPaymentStatus(p),p.Verified_By||p.verifiedBy||'',p.Verification_Date||p.verificationDate||'',p.Verification_Remarks||p.remarks||''])});
  }else{
    const verified=verifiedOwnerPayments(data.payments);
    rows=[['Metric','Value'],['Verified sales revenue',ownerSalesTotal(data.payments).toFixed(2)],['Total orders',data.orders.length],['Registered customers',state.customers.length],['Outstanding balance',ownerOutstanding(data.orders).toFixed(2)],['Verified payments',verified.length],['Pending verification',data.payments.filter(p=>ownerPaymentStatus(p)==='Pending Verification').length],['Rejected payments',data.payments.filter(p=>ownerPaymentStatus(p)==='Rejected').length]];
  }
  downloadText(`cetak-empire-owner-${type}-report.csv`,rows.map(r=>r.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\n'));
}

window.addEventListener('hashchange',()=>{
  route=location.hash.slice(1)||'login'; render();
});

render();