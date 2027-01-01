/* ===== SETTINGS: edit these ===== */
const CONFIG = {
  formspree: 'https://formspree.io/f/mzzawgav',
  depositPercent: 30,
  paypalMe: '',      // e.g. 'tianbakes' -> opens https://paypal.me/tianbakes/AMOUNT
  depositLink: ''    // or a Stripe / SumUp / PayPal payment link
};

/* ===== PRODUCTS: edit names, prices, photos ===== */
const FLAVOURS = ['Vanilla','Chocolate','Red velvet','Lemon','Salted caramel','Vegan chocolate'];
const PRODUCTS = [
  {id:'c1',cat:'cakes',name:'Celebration cake (6")',desc:'Serves 8–10. Hand decorated to your theme.',price:45,img:'gallery38.jpg',art:'six',flav:FLAVOURS},
  {id:'c2',cat:'cakes',name:'Celebration cake (8")',desc:'Serves 14–16. Perfect for family parties.',price:65,img:'diwali.png',art:'eight',flav:FLAVOURS},
  {id:'c4',cat:'cakes',name:'Celebration cake (10")',desc:'Serves 20–24. A generous centrepiece for larger celebrations.',price:90,img:'gallery38.jpg',art:'ten',flav:FLAVOURS},
  {id:'c3',cat:'cakes',name:'Two-tier cake',desc:'Serves 30+. Weddings and big occasions.',price:140,img:'twotiercake.png',art:'tiered',flav:FLAVOURS},
  {id:'u1',cat:'cupcakes',name:'Box of 12 cupcakes',desc:'Buttercream topped, decorated to your theme. Minimum order 12.',price:30,img:'gallery2.png',art:'cupcakes12',flav:FLAVOURS},
  {id:'u2',cat:'cupcakes',name:'Box of 24 cupcakes',desc:'Ideal for parties and school events.',price:56,img:'gallery6.png',art:'cupcakes24',flav:FLAVOURS},
  {id:'s1',cat:'slices',name:'Box of 6 cake slices',desc:'Generous slices from our full-size cakes.',price:35,img:'cakeslice6.jpg',art:'slices6',flav:['Mixed selection',...FLAVOURS]},
  {id:'s2',cat:'slices',name:'Box of 12 cake slices',desc:'Share the variety with friends or the office.',price:60,img:'cakeslice12.jpg',art:'slices12',flav:['Mixed selection',...FLAVOURS]},
  {id:'k1',cat:'corporate',name:'Branded cupcakes (24+)',desc:'Your logo and colours on every cupcake.',price:null,img:'corporate.jpeg',art:'corporateCupcakes',enq:'Branded cupcakes'},
  {id:'k2',cat:'corporate',name:'Corporate celebration cake',desc:'Launches, milestones and client gifts.',price:null,img:'gallery8.png',art:'corporateCake',enq:'Corporate celebration cake'},
  {id:'k3',cat:'corporate',name:'Office treat boxes',desc:'A little selection of cupcakes, cake slices and cookies for your team.',price:null,img:'gallery4.png',art:'officeTreats',enq:'Office treat boxes'}
];

// Real cake photos shown in the product preview when a flavour is selected.
// Keep these image files in the same folder as shop.html and site.js.
const CAKE_PHOTO_FILES = {
  'Vanilla': 'vanilla.jpg',
  'Chocolate': 'chocolate.jpg',
  'Red velvet': 'redvelvet.jpg',
  'Lemon': 'lemoncake.jpg',
  'Salted caramel': 'caramel.jpg',
  'Vegan chocolate': 'vegan.jpg'
};
const cakePhotoFor = (product, flavour) => {
  const file = CAKE_PHOTO_FILES[flavour] || CAKE_PHOTO_FILES['Vanilla'];
  return product.id === 'c3' ? '2tier' + file : file;
};

/* ===== ENQUIRY FORM OPTIONS ===== */
const ENQ = {
  'Custom cake':     {products:['Birthday cake','Celebration cake','Wedding cake','Tiered cake','Cake with figures / toppers','Something else'],
                      sizes:['6" (serves 8–10)','8" (serves 14–16)','10" (serves 20–24)','Two-tier','Three-tier','Not sure yet']},
  'Cupcakes':        {products:['Classic cupcakes','Themed / decorated cupcakes','Mini cupcakes','Vegan cupcakes'],
                      sizes:['Box of 12 (minimum)','Box of 24','Box of 36','Box of 48+','Not sure yet']},
  'Cake slices':     {products:['Mixed slice box','Chocolate fudge','Lemon drizzle','Victoria sponge','Red velvet'],
                      sizes:['Box of 6','Box of 12','Not sure yet']},
  'Corporate order': {products:['Branded cupcakes','Corporate celebration cake','Office treat boxes','Cake slices for the team','Something else'],
                      sizes:['24 cupcakes','50 cupcakes','100+ cupcakes','Cake serving 20','Cake serving 40+','Not sure yet']},
  'Wedding cake':    {products:['Tiered wedding cake','Single-tier wedding cake','Cupcake tower / dessert table','Something else'],
                      sizes:['Two-tier','Three-tier','Four-tier','Not sure yet']},
  'General question': null
};

/* ===== GALLERY: add a new photo by adding its filename here ===== */
const GALLERY_FILES = [
  'gallery1.png','gallery2.png','gallery3.png','gallery4.png',
  'gallery18.jpg','gallery6.png','gallery7.png','gallery8.png',
  'gallery9.jpg','twotiercake.png','mia.jpg','gallery10.png',
  'gallery11.jpg','gallery12.jpg','gallery13.png','gallery14.jpg',
  'gallery15.jpg','gallery16.png','gallery5.png','gallery17.jpg',
  'gallery19.jpg','gallery20.jpg','gallery21.jpg','gallery22.jpg',
  'gallery23.jpg','gallery24.jpg','gallery25.jpg','gallery26.jpg',
  'gallery27.jpg','gallery28.jpg','gallery29.jpg','gallery30.jpg',
  'gallery31.jpg','gallery32.jpg','gallery33.jpg','gallery34.jpg',
  'gallery35.jpg','gallery36.jpg','galler37.jpg','gallery38.jpg'
  // add more filenames here, e.g. 'gallery11.png',
];

/* ===== WEDDING CAKES PAGE: edit the photos and venues here ===== */
const WEDDING_FILES = [
  'twotiercake.png'
  // add your wedding cake photos here, e.g. 'wedding2.jpg','wedding3.jpg',
  // (the gallery on the Wedding cakes page appears once you have 2 or more)
];
const WEDDING_VENUES = [
  // optional: add venue names you have delivered to, e.g. 'The Savoy','Chelsea Old Town Hall',
  // they appear as little tags on the Wedding cakes page. Leave empty to hide the section.
];

/* ===== REVIEWS: edit the badge numbers, add or remove reviews ===== */
const REVIEW_INFO = {
  rating: '5.0',
  count: 37,
  url: 'https://www.google.com/maps/place/Tian+Bakes/@51.526407,-0.1015987,11z/data=!4m8!3m7!1s0x60447702710f01ef:0x828c3d82c6e39196!8m2!3d51.526407!4d-0.1015987!9m1!1b1!16s%2Fg%2F11xgq6wyjq?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D'   // paste your Google reviews link here
};
const REVIEWS = [
  {name:'Barbara S', text:'We couldn\'t have been happier with our wedding cake from Tian Bakes! From start to finish, Tian was incredibly thorough, attentive and detail-oriented, making the whole experience such a pleasure. …', tag:'Wedding cake · Google review'},
  {name:'Liam M', text:'Couldn\'t recommend Tian bake more. I requested a cake for my wife\'s birthday and it looked stunning and tasted delicious. From the request to picking the cake up it was really smooth and Tian was super communicative (I used WhatsApp). Thanks so much again and we\'ll be coming to you for our next celebration cake 🎂', tag:'Google review'},
  {name:'Louise P', text:'Best cake my family has had and best prices !! I highly recommend.. such a lovely lady too. Made the whole experience perfect and easy for me ❤️ was my first time having a cake made and it was made to perfection 👌 Thank you 🙏', tag:'Google review'},
  {name:'Vanisha P', text:'Tian is such a talented baker. I opted for the sticky toffee filling and she made my vision come to life with the extraordinary cake she created. It was beyond amazing and everyone was dazzled by the look and taste, it definitely was the centre piece to my whole event. Thank you so much ☺️', tag:'Google review'},
  {name:'Kaskensky', text:'Thank you for beautiful cake for my son 1st birthday, exactly what we wanted and as described. Tasty cake with multiple options, delicate, moist and not too sweet (as we like). Highly recommended 👌', tag:'Google review'},
  {name:'Vaani S', text:'Tian made the most amazing and delicious cake for my son\'s first birthday. Can\'t thank her enough!', tag:'Google review'},
  {name:'Itir G', text:'Our cake looked amazing and tasted even better!', tag:'Google review'},
  {name:'Yamileth E', text:'The most delicious, soft and spongy and definitely not overwhelmingly sweet cakes I\'ve ever tasted. Absolutely love the chiffon cakes. It\'s just so moist and spongy. Can\'t wait to buy more!!', tag:'Google review'},
  {name:'Paula C', text:'By far the best vegan cake we have tasted so far, and honestly, we have tried so many cakes from different places. This is the second cake our family has bought from Tian Bakes.', tag:'Vegan cake · Google review'},
  {name:'Chanelle D', text:'Tian Bakes is an absolute dream to work with! The whole process was so smooth. I ordered rainbow & unicorn cupcakes for my daughter\'s birthday and Sonic-themed ones for my nephew. There wasn\'t a single cupcake left by the end of the day. Highly recommend!', tag:'Cupcakes'},
  {name:'Nadia D', text:'The cake for our son\'s birthday was absolutely perfect – beautifully decorated, delicious, and a big hit with all the kids and adults alike!', tag:'Birthday cake'}
];

/* ===== helpers ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => '£' + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const opts = a => a.map(x => `<option>${esc(x)}</option>`).join('');
const here = location.pathname.split('/').pop() || 'index.html';

/* ===== shared layout (header, menu, footer, basket, lightbox) ===== */
const NAV = [['Home','index.html'],['Shop','shop.html'],['Make Your Own Cake','order.html'],['Gallery','gallery.html'],['Wedding cakes','wedding.html'],['Corporate','corporate.html'],['About','about.html'],['Contact','contact.html']];
const CATS = [['Cakes','cakes'],['Cupcakes','cupcakes'],['Cake slices','slices'],['Corporate','corporate']];
const navLink = ([l,h]) => {
  const on = here === h, cls = on ? 'text-pink-600 border-b-2 border-pink-500' : 'hover:text-pink-500';
  if (h === 'order.html') return `<a href="order.html" class="px-4 py-1.5 rounded-full bg-pink-50 border border-pink-300 text-pink-700 font-bold hover:bg-pink-100 ${on ? 'ring-2 ring-pink-500' : ''}" ${on ? 'aria-current="page"' : ''}>Make Your Own Cake</a>`;
  if (h !== 'shop.html') return `<a href="${h}" class="${cls} pb-0.5">${l}</a>`;
  return `<div class="relative group"><a href="shop.html" class="${cls} pb-0.5" aria-haspopup="true">Shop <i class="fas fa-chevron-down text-xs"></i></a>
    <div class="absolute left-1/2 -translate-x-1/2 top-full pt-3 hidden group-hover:block group-focus-within:block">
      <div class="bg-white rounded-lg shadow-xl border border-pink-100 py-2 w-56">
        ${CATS.map(([n,c]) => `<a href="shop.html#${c}" class="block px-5 py-2 hover:bg-pink-50 hover:text-pink-600">${n}</a>`).join('')}
        <a href="order.html" class="block px-5 py-2 border-t border-pink-100 hover:bg-pink-50 hover:text-pink-600">Make Your Own Cake</a>
        <a href="contact.html?type=Custom+cake" class="block px-5 py-2 hover:bg-pink-50 hover:text-pink-600">Custom enquiry</a>
      </div></div></div>`;
};
const LAYOUT_TOP = `
<div class="hidden md:block relative w-full">
  <img src="header-bg.png" alt="Tian Bakes Banner" class="w-full h-60 object-cover object-center">
  <div class="absolute inset-0 flex items-center px-12">
    <div class="ml-auto text-black font-medium text-right">
      <a href="mailto:tianbakes@outlook.com" class="flex items-center gap-2 hover:underline justify-end"><i class="fas fa-envelope"></i><span>tianbakes@outlook.com</span></a>
      <a href="tel:+447555207967" class="flex items-center gap-2 mt-1 hover:underline justify-end"><i class="fas fa-phone"></i><span>+44 7555 207967</span></a>
    </div>
  </div>
</div>
<nav class="hidden md:block sticky top-0 z-40 bg-white shadow-md" aria-label="Main">
  <div class="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium text-gray-700">
    ${NAV.map(navLink).join('')}
    <button class="open-basket bg-pink-600 text-white px-4 py-1.5 rounded-full font-semibold hover:bg-pink-700" aria-label="Open basket">
      <i class="fas fa-basket-shopping"></i> Basket <span class="cart-count ml-1 bg-white text-pink-600 rounded-full text-xs font-bold px-2 py-0.5">0</span>
    </button>
  </div>
</nav>
<header class="md:hidden sticky top-0 z-40 h-24">
  <img src="header-bg1.png" alt="" class="absolute inset-0 w-full h-full object-cover object-center">
  <div class="relative z-10 flex justify-between items-center gap-3 px-4 h-full">
    <a href="index.html" aria-label="Tian Bakes home"><img src="logo.png" alt="Tian Bakes" class="h-14 w-auto"></a>
    <div class="flex items-center gap-3">
      <button class="open-basket relative bg-white/90 text-pink-600 rounded-full w-11 h-11 shadow" aria-label="Open basket">
        <i class="fas fa-basket-shopping text-lg"></i>
        <span class="cart-count absolute -top-1 -right-1 bg-pink-600 text-white rounded-full text-xs font-bold min-w-[20px] h-5 flex items-center justify-center">0</span>
      </button>
      <button id="menu-toggle" class="bg-white/90 text-black rounded-full px-4 h-11 shadow font-semibold" aria-label="Open menu" aria-expanded="false"><i class="fas fa-bars"></i> Menu</button>
    </div>
  </div>
</header>
<div class="md:hidden bg-white px-4 py-2 border-b border-pink-100 text-center">
  <a href="order.html" class="inline-block rounded-full bg-pink-600 text-white font-bold px-5 py-2 text-sm hover:bg-pink-700" ${here === 'order.html' ? 'aria-current="page"' : ''}>Make Your Own Cake</a>
</div>
<div id="mobile-menu" class="fixed inset-0 bg-white z-50 -translate-x-full transition-transform duration-300 md:hidden overflow-y-auto" aria-hidden="true">
  <button id="close-menu" class="absolute top-4 right-4 text-gray-700 p-2" aria-label="Close menu"><i class="fas fa-times text-2xl"></i></button>
  <div class="p-6 pt-8">
    <img src="logo.png" alt="Tian Bakes Logo" class="w-20 mx-auto mb-6">
    <ul class="space-y-1 text-center text-xl font-semibold">
      <li><a href="index.html" class="block py-2">Home</a></li>
      <li><a href="shop.html" class="block py-2">Shop</a></li>
      <li><a href="order.html" class="block py-3 rounded-full bg-pink-600 text-white font-bold">Make Your Own Cake</a></li>
      ${CATS.map(([n,c]) => `<li><a href="shop.html#${c}" class="block py-2 bg-pink-50 rounded text-lg">${n}</a></li>`).join('')}
      <li><a href="contact.html?type=Custom+cake" class="block py-2 bg-pink-50 rounded text-lg">Custom order</a></li>
      <li class="pt-2"><a href="gallery.html" class="block py-2">Gallery</a></li>
      <li><a href="wedding.html" class="block py-2">Wedding cakes</a></li>
      <li><a href="corporate.html" class="block py-2">Corporate orders</a></li>
      <li><a href="about.html" class="block py-2">About</a></li>
      <li><a href="contact.html" class="block py-2">Contact</a></li>
    </ul>
    <img src="rating.png" alt="4.8 Star Rating" class="w-28 mx-auto mt-8">
  </div>
</div>`;

const LAYOUT_BOTTOM = `
<footer class="bg-pink-600 text-white py-5 px-5 md:py-6">
  <div class="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center sm:text-left items-center">
    <div><img src="logo.png" alt="Tian Bakes Logo" class="h-11 mx-auto sm:mx-0 mb-2"><p class="text-pink-100 text-xs leading-relaxed">Handcrafted cakes, cupcakes and cake slices, baked fresh in Mitcham and delivered across South London.</p><p class="text-pink-100 text-xs mt-1"><i class="fas fa-star text-yellow-300"></i> 5★ Food Hygiene rating</p></div>
    <div><h3 class="font-bold text-sm mb-1">Explore</h3><ul class="space-y-0.5 text-pink-100 text-xs">${NAV.map(([l,h]) => `<li><a href="${h}" class="hover:text-white">${l}</a></li>`).join('')}</ul></div>
    <div><h3 class="font-bold text-sm mb-1">Get in touch</h3><ul class="space-y-0.5 text-pink-100 text-xs"><li>CR4 Mitcham, London</li><li><a href="mailto:tianbakes@outlook.com" class="hover:text-white">tianbakes@outlook.com</a></li><li><a href="tel:+447555207967" class="hover:text-white">+44 7555 207967</a></li><li><a href="https://www.instagram.com/tian_bakes/" target="_blank" rel="noopener" class="hover:text-white">Instagram</a> · <a href="https://www.facebook.com/TianBakes" target="_blank" rel="noopener" class="hover:text-white">Facebook</a></li></ul></div>
  </div>
  <div class="max-w-5xl mx-auto mt-4 pt-3 border-t border-pink-400/60 flex flex-col sm:flex-row items-center justify-between gap-2">
    <p class="text-pink-100 text-[11px]">© 2026 Tian Bakes · Bespoke Cakes and Bakes</p>
    <div class="flex flex-wrap justify-center gap-2 text-[11px]"><a href="privacy-policy.html" class="rounded-full border border-pink-200/70 px-3 py-1 hover:bg-pink-700">Privacy Policy &amp; Cookies</a><a href="terms.html" class="rounded-full border border-pink-200/70 px-3 py-1 hover:bg-pink-700">Terms &amp; Conditions</a></div>
  </div>
</footer>
<div class="contact-icons">
  <a href="mailto:tianbakes@outlook.com" aria-label="Email us"><i class="fas fa-envelope"></i></a>
  <a href="tel:+447555207967" aria-label="Call us"><i class="fas fa-phone"></i></a>
  <a href="https://www.instagram.com/tian_bakes/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
  <a href="https://www.facebook.com/TianBakes" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
</div>
<div id="basket-overlay" class="fixed inset-0 bg-black/50 z-[1100] hidden"></div>
<aside id="basket" class="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[1101] translate-x-full transition-transform duration-300 flex flex-col shadow-2xl" aria-label="Basket">
  <div class="flex items-center justify-between p-4 border-b border-pink-100">
    <h2 class="text-xl font-bold text-pink-600">Your basket</h2>
    <button id="close-basket" aria-label="Close basket" class="p-2"><i class="fas fa-times text-xl"></i></button>
  </div>
  <div id="basket-body" class="flex-1 overflow-y-auto p-4"></div>
  <div id="basket-foot" class="border-t border-pink-100 p-4 bg-pink-50 hidden max-h-[60vh] overflow-y-auto">
    <div id="basket-totals">
      <div class="flex justify-between font-bold text-lg mb-1"><span id="b-total-label">Total</span><span id="b-total">£0.00</span></div>
      <div id="b-deposit-row" class="flex justify-between text-sm text-gray-600 mb-3"><span>Suggested deposit (<span id="b-pct"></span>%)</span><span id="b-dep">£0.00</span></div>
    </div>
    <form id="order-form" class="space-y-2">
      <input name="name" placeholder="Your name" required class="field">
      <input name="email" type="email" placeholder="Your email" required class="field">
      <input name="phone" type="tel" placeholder="Phone" required class="field">
      <div class="grid grid-cols-2 gap-2">
        <input name="date_needed" type="date" required class="field" aria-label="Date needed">
        <select name="fulfilment" class="field"><option>Delivery</option><option>Collection</option></select>
      </div>
      <input name="postcode" placeholder="Delivery postcode" class="field">
      <textarea name="notes" rows="2" placeholder="Message, e.g. name on cake, allergies" class="field"></textarea>
      <button type="submit" class="w-full bg-pink-600 text-white px-6 py-3 rounded hover:bg-pink-700 font-semibold">Send order request</button>
      <button type="button" id="b-pay" class="w-full border-2 border-pink-500 text-pink-600 px-6 py-2.5 rounded hover:bg-pink-100 font-semibold">Send order &amp; pay deposit</button>
      <p id="basket-payment-note" class="text-xs text-gray-500">We confirm availability and delivery cost by email. Your deposit secures the date.</p>
    </form>
    <p id="order-msg" class="text-sm mt-2"></p>
  </div>
</aside>
<div id="lightbox" role="dialog" aria-label="Image viewer">
  <span id="lb-close" class="lb-btn" style="top:16px;right:16px">×</span>
  <span id="lb-prev" class="lb-btn" style="left:12px">❮</span>
  <span id="lb-next" class="lb-btn" style="right:12px">❯</span>
  <img id="lb-img" src="" alt="Expanded view">
</div>`;
document.body.insertAdjacentHTML('afterbegin', LAYOUT_TOP);
document.body.insertAdjacentHTML('beforeend', LAYOUT_BOTTOM);

/* ===== mobile menu ===== */
const mm = $('#mobile-menu');
const openMenu = () => { mm.classList.remove('-translate-x-full'); mm.setAttribute('aria-hidden','false'); $('#menu-toggle').setAttribute('aria-expanded','true'); };
const closeMenu = () => { mm.classList.add('-translate-x-full'); mm.setAttribute('aria-hidden','true'); $('#menu-toggle').setAttribute('aria-expanded','false'); };
$('#menu-toggle').addEventListener('click', openMenu);
$('#close-menu').addEventListener('click', closeMenu);
$$('#mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));

/* ===== payment helper ===== */
function payUrl(amount) {
  if (!(amount > 0)) return null;
  if (CONFIG.paypalMe) return `https://www.paypal.com/paypalme/${CONFIG.paypalMe}/${amount.toFixed(2)}GBP`;
  if (CONFIG.depositLink) return CONFIG.depositLink;
  return null;
}

/* ===== basket (saved in the browser, shared by every page) ===== */
let cart = [], orderDone = false, payAfter = false;
let selectedCakePhotos = [];
try { cart = JSON.parse(localStorage.getItem('tb_cart')) || []; } catch(e) {}
const save = () => { try { localStorage.setItem('tb_cart', JSON.stringify(cart)); } catch(e) {} };
const total = () => cart.reduce((s, i) => s + i.price * i.qty, 0);
const deposit = () => Math.ceil(total() * CONFIG.depositPercent) / 100;
const hasCustomCake = () => cart.some(i => i.customCake === true);

function renderCart() {
  const n = cart.reduce((s, i) => s + i.qty, 0);
  $$('.cart-count').forEach(c => c.textContent = n);
  $('#basket-body').innerHTML = cart.length ? cart.map((i, idx) => `
    <div class="flex items-start justify-between gap-3 py-3 border-b border-pink-100">
      <div class="min-w-0"><p class="font-semibold">${esc(i.name)}</p><p class="text-sm text-gray-500" style="overflow-wrap:anywhere">${esc(i.flavour)} · ${i.customCake ? 'From ' : ''}${money(i.price)}</p>${i.design ? `<p class="text-sm text-gray-600 mt-1" style="white-space:pre-wrap;overflow-wrap:anywhere"><strong>Design:</strong> ${esc(i.design)}</p>` : ''}</div>
      <div class="flex items-center gap-2 shrink-0">
        <button data-dec="${idx}" class="w-8 h-8 rounded-full border border-pink-300" aria-label="Fewer">−</button>
        <span class="w-5 text-center">${i.qty}</span>
        <button data-inc="${idx}" class="w-8 h-8 rounded-full border border-pink-300" aria-label="More">+</button>
      </div>
    </div>`).join('') : (orderDone ? '' : `<p class="text-center text-gray-500 mt-10">Your basket is empty.<br><a href="shop.html" class="text-pink-600 font-semibold underline">Browse the shop</a><br><a href="order.html" class="text-pink-600 font-semibold underline">Make Your Own Cake</a></p>`);
  $('#basket-foot').classList.toggle('hidden', !cart.length && !orderDone);
  $('#order-form').classList.toggle('hidden', orderDone);
  $('#basket-totals').classList.toggle('hidden', orderDone);
  const custom = hasCustomCake();
  $('#b-total-label').textContent = custom ? 'Starting estimate' : 'Total';
  $('#b-total').textContent = (custom ? 'From ' : '') + money(total());
  $('#b-deposit-row').classList.toggle('hidden', custom);
  $('#b-pay').classList.toggle('hidden', custom);
  $('#basket-payment-note').textContent = custom
    ? 'This is a starting estimate. Additional toppings, intricate or complex designs, special finishes and delivery distance may affect the final price. We will confirm your full quote and any delivery charge before requesting payment.'
    : 'We confirm availability and delivery cost by email. Your deposit secures the date.';
  $('#b-dep').textContent = money(deposit());
  $('#b-pct').textContent = CONFIG.depositPercent;
  save();
}
const openBasket = () => { $('#basket').classList.remove('translate-x-full'); $('#basket-overlay').classList.remove('hidden'); };
const closeBasket = () => { $('#basket').classList.add('translate-x-full'); $('#basket-overlay').classList.add('hidden'); };
$('#basket-body').addEventListener('click', e => {
  const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
  if (inc) cart[inc.dataset.inc].qty++;
  if (dec) { const i = cart[dec.dataset.dec]; if (--i.qty < 1) cart.splice(dec.dataset.dec, 1); }
  renderCart();
});
$$('.open-basket').forEach(b => b.addEventListener('click', openBasket));
$('#close-basket').addEventListener('click', closeBasket);
$('#basket-overlay').addEventListener('click', closeBasket);
$('#b-pay').addEventListener('click', () => {
  if (hasCustomCake() || !$('#order-form').reportValidity()) return;
  payAfter = true; $('#order-form').requestSubmit();
});
$('#order-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  if (!cart.length || f.dataset.sending === 'true') return;
  f.dataset.sending = 'true';
  const custom = hasCustomCake();
  const amount = deposit(), url = custom ? null : payUrl(amount), wantsPay = payAfter && !custom; payAfter = false;
  const win = wantsPay && url ? window.open('', '_blank') : null;
  const photoNames = selectedCakePhotos.map(file => file.name);
  const lines = cart.map(i => `${i.qty} x ${i.name} (${i.flavour}) = ${i.customCake ? 'Starting estimate: ' : ''}${money(i.price * i.qty)}${i.design ? '\nDesign notes: ' + i.design : ''}`).join('\n\n');
  const msg = $('#order-msg'); msg.textContent = 'Sending…'; msg.className = 'text-sm mt-2 text-gray-600';
  try {
    const payload = new FormData(f);
    payload.append('_subject','New basket order');
    payload.append('_replyto',d.email);
    payload.append('order',lines);
    payload.append('total',(custom ? 'Starting estimate: ' : '') + money(total()));
    payload.append('suggested_deposit',custom ? 'To be confirmed with final quote' : money(amount));
    payload.append('deposit_requested',wantsPay ? 'Yes' : 'No');
    if (photoNames.length) payload.append('inspiration_photo_filenames',photoNames.join(', '));
    selectedCakePhotos.forEach((file,index) => payload.append(`inspiration_photo_${index+1}`,file,file.name));
    const r = await fetch(CONFIG.formspree, {method:'POST', headers:{Accept:'application/json'}, body:payload});
    if (!r.ok) throw 0;
    if (win) win.location = url;
    msg.innerHTML = 'Thank you! We\'ll confirm your order by email shortly.' + (wantsPay && !url ? ' We\'ll send you a deposit payment link.' : '') + (custom ? ' We will send your final quote and deposit instructions once we confirm your design.' : !wantsPay ? ' We will confirm any deposit instructions by email.' : '');
    msg.className = 'text-sm mt-2 text-green-700 font-semibold';
    cart = []; orderDone = true; f.reset(); selectedCakePhotos = []; $('#b-photo-list').innerHTML = ''; $('#b-photos').disabled = false; $('#b-photo-hint').textContent = ''; renderCart();
  } catch (err) {
    if (win) win.close();
    msg.textContent = 'Something went wrong. Please email tianbakes@outlook.com or call +44 7555 207967.';
    msg.className = 'text-sm mt-2 text-red-600';
  } finally { delete f.dataset.sending; }
});

/* ===== lightbox ===== */
let lbList = [], lbIdx = 0;
const lb = $('#lightbox'), lbImg = $('#lb-img');
function showLb(i) { lbIdx = (i + lbList.length) % lbList.length; lbImg.src = lbList[lbIdx]; lb.style.display = 'flex'; }
$('#lb-next').addEventListener('click', e => { e.stopPropagation(); showLb(lbIdx + 1); });
$('#lb-prev').addEventListener('click', e => { e.stopPropagation(); showLb(lbIdx - 1); });
$('#lb-close').addEventListener('click', () => lb.style.display = 'none');
lb.addEventListener('click', e => { if (e.target === lb) lb.style.display = 'none'; });
let tx = 0;
lb.addEventListener('touchstart', e => tx = e.touches[0].clientX, {passive:true});
lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) showLb(lbIdx + (d < 0 ? 1 : -1)); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { lb.style.display = 'none'; closeBasket(); closeMenu(); }
  if (lb.style.display === 'flex') { if (e.key === 'ArrowRight') showLb(lbIdx + 1); if (e.key === 'ArrowLeft') showLb(lbIdx - 1); }
});
const galleryThumbs = (el, files) => {
  el.innerHTML = files.map((src, i) => `<img src="${src}" alt="Tian Bakes handmade cake ${i+1}" loading="lazy" data-i="${i}" class="w-full h-40 md:h-52 object-cover rounded shadow cursor-pointer hover:opacity-90">`).join('');
  el.addEventListener('click', e => { const i = e.target.dataset.i; if (i !== undefined) { lbList = GALLERY_FILES.slice(); showLb(+i); } });
};
$$('.review-img').forEach(img => img.addEventListener('click', () => { lbList = [img.src]; showLb(0); }));

/* ===== page: gallery / home preview ===== */
if ($('#gallery-grid')) galleryThumbs($('#gallery-grid'), GALLERY_FILES);
if ($('#home-gallery')) galleryThumbs($('#home-gallery'), GALLERY_FILES.slice(0, 4));

/* ===== page: home slideshow ===== */
const slides = $$('#slideshow .slide');
if (slides.length) { let cur = 0; setInterval(() => {
  slides[cur].classList.replace('opacity-100','opacity-0'); cur = (cur + 1) % slides.length; slides[cur].classList.replace('opacity-0','opacity-100');
}, 4000); }

/* ===== page: shop ===== */

/* ===== SHOP PRODUCT ART: matching Tian Bakes cake-builder SVG style ===== */
function shopProductArt(kind) {
  const stroke = '#a94d78', fill = '#fffafd', blush = '#f7d8e5';
  const cupcake = (x,y,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke="${stroke}" stroke-linecap="round" stroke-linejoin="round"><path d="M-12 0 L-9 17 Q0 20 9 17 L12 0 Z" fill="${fill}" stroke-width="2.1"/><path d="M-7 5 L-5 15 M0 6 L0 17 M7 5 L5 15" fill="none" stroke-width="1.6"/><path d="M-13 1 Q-18 -4 -12 -9 Q-14 -16 -5 -16 Q-1 -25 7 -18 Q16 -19 14 -9 Q20 -3 12 1 Q0 5 -13 1 Z" fill="${fill}" stroke-width="2.2"/><path d="M-9 -8 Q-2 -11 4 -8 Q9 -6 12 -10" fill="none" stroke-width="1.4"/><path d="M-3 -23 Q0 -28 4 -23 Q7 -20 1 -16 Q-5 -20 -3 -23 Z" fill="${blush}" stroke-width="1.5"/></g>`;
  const slice = (x,y,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke="${stroke}" stroke-linecap="round" stroke-linejoin="round"><path d="M-19 -9 Q-17 -17 -8 -17 L11 -18 Q17 -15 20 -8 L20 14 Q19 18 14 18 L-15 16 Q-19 15 -19 10 Z" fill="${fill}" stroke-width="2"/><path d="M-19 -8 Q-12 -12 -4 -8 Q4 -4 20 -8 L20 -1 Q5 2 -4 -2 Q-12 -6 -19 -1 Z" fill="${blush}" stroke-width="1.6"/><path d="M-18 7 Q0 10 20 6" fill="none" stroke-width="2"/><path d="M-8 -17 Q-2 -25 6 -21 Q13 -18 11 -14" fill="none" stroke-width="2"/><circle cx="7" cy="-24" r="4" fill="${blush}" stroke-width="1.6"/><path d="M8 -28 Q10 -34 14 -35" fill="none" stroke-width="1.5"/></g>`;
  const cookie = (x,y,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"><path d="M-17 -3 Q-18 -13 -8 -16 Q-2 -23 7 -17 Q18 -17 19 -7 Q25 1 17 10 Q12 20 1 17 Q-9 22 -16 12 Q-23 6 -17 -3 Z" fill="${fill}"/><circle cx="-7" cy="-7" r="2.2" fill="${blush}"/><circle cx="7" cy="-10" r="2.2" fill="${blush}"/><circle cx="11" cy="5" r="2.2" fill="${blush}"/><circle cx="-5" cy="8" r="2.2" fill="${blush}"/></g>`;
  const cakeLayer = (x,y,w,h) => `<path d="M${x} ${y+8} Q${x} ${y} ${x+8} ${y} H${x+w-8} Q${x+w} ${y} ${x+w} ${y+8} V${y+h-5} Q${x+w/2} ${y+h+3} ${x} ${y+h-5} Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/><ellipse cx="${x+w/2}" cy="${y+7}" rx="${w/2}" ry="7" fill="${blush}" stroke="${stroke}" stroke-width="2"/><path d="M${x+5} ${y+h-13} q5 7 10 0 q5 7 10 0 q5 7 10 0" fill="none" stroke="${stroke}" stroke-width="1.5"/>`;
  const candle = (x,y) => `<g stroke="${stroke}" stroke-linecap="round"><path d="M${x} ${y} v-12" stroke-width="2.1"/><path d="M${x} ${y-15} q-5 -5 0 -10 q5 5 0 10Z" fill="${blush}" stroke-width="1.6"/></g>`;
  let art = '';
  const cakeSizes = {
    six: cakeLayer(29,34,42,29),
    eight: cakeLayer(22,26,56,37),
    ten: cakeLayer(15,18,70,45),
    tiered: cakeLayer(24,30,52,32) + cakeLayer(32,10,36,24)
  };
  if (cakeSizes[kind]) {
    const candleCounts = {six:1,eight:2,ten:3,tiered:4};
    const count = candleCounts[kind];
    const xs = count === 1 ? [50] : count === 2 ? [44,56] : count === 3 ? [40,50,60] : [36,45,55,64];
    const candleY = kind === 'tiered' ? 10 : ({six:34,eight:26,ten:18}[kind]);
    art = `<path d="M12 68 Q50 77 88 68" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>${cakeSizes[kind]}${xs.map(x=>candle(x,candleY)).join('')}`;
  } else if (kind === 'cupcakes12' || kind === 'cupcakes24') {
    const count = kind === 'cupcakes12' ? 12 : 24;
    const cols = kind === 'cupcakes12' ? 4 : 6;
    const rows = count / cols;
    const sx = kind === 'cupcakes12' ? 0.62 : 0.43;
    const stepX = kind === 'cupcakes12' ? 22 : 15.5;
    const stepY = kind === 'cupcakes12' ? 22 : 15.5;
    const startX = 50 - ((cols-1)*stepX)/2;
    const startY = kind === 'cupcakes12' ? 25 : 20;
    for (let r=0;r<rows;r++) for(let c=0;c<cols;c++) art += cupcake(startX+c*stepX,startY+r*stepY,sx);
  } else if (kind === 'slices6' || kind === 'slices12') {
    const cols = kind === 'slices6' ? 3 : 4, rows = kind === 'slices6' ? 2 : 3;
    const stepX = kind === 'slices6' ? 29 : 22, stepY = kind === 'slices6' ? 28 : 21;
    const scale = kind === 'slices6' ? 0.85 : 0.65;
    const startX = 50 - ((cols-1)*stepX)/2, startY = kind === 'slices6' ? 29 : 24;
    for(let r=0;r<rows;r++) for(let c=0;c<cols;c++) art += slice(startX+c*stepX,startY+r*stepY,scale);
  } else if (kind === 'corporateCupcakes') {
    [[31,32],[50,27],[69,32],[31,57],[50,61],[69,57]].forEach(([x,y])=>art+=cupcake(x,y,0.92));
  } else if (kind === 'corporateCake') {
    art = `<path d="M12 68 Q50 77 88 68" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>${cakeLayer(20,25,60,40)}`;
  } else if (kind === 'officeTreats') {
    art = cupcake(23,45,1.18) + slice(51,48,1.12) + cookie(80,48,1.05);
  }
  const labels = {six:'6-inch cake with one candle',eight:'8-inch cake with two candles',ten:'10-inch cake with three candles',tiered:'Two-tier cake with four candles',cupcakes12:'12 cupcakes',cupcakes24:'24 cupcakes',slices6:'6 cake slices',slices12:'12 cake slices',corporateCupcakes:'Corporate cupcakes',corporateCake:'Corporate celebration cake without candles',officeTreats:'Office treats: cupcake, cake slice and cookie'};
  const viewBox = kind === 'tiered' ? '0 -18 100 98' : '0 0 100 80';
  return `<svg class="w-full h-full" viewBox="${viewBox}" role="img" aria-label="${labels[kind]}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${art}</svg>`;
}

if ($('#product-grid')) {
  const cats = CATS.map(c => c[1]);
  const renderShop = cat => {
    $$('#tabs .tab').forEach(t => t.classList.toggle('active', t.dataset.cat === cat));
    $('#product-grid').innerHTML = PRODUCTS.filter(p => p.cat === cat).map(p => `
      <article class="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
        ${['c1','c2','c4','c3'].includes(p.id)
          ? `<div class="w-full aspect-[4/3] bg-white overflow-hidden"><img data-cake-photo="${p.id}" src="${cakePhotoFor(p, p.flav[0])}" alt="${esc(p.name)} – Vanilla" loading="lazy" class="w-full h-full object-cover block"></div>`
          : p.art
            ? `<div class="w-full aspect-[4/3] bg-white flex items-center justify-center p-4 shop-product-art"><div class="w-40 h-40 rounded-2xl bg-pink-50 p-2 flex items-center justify-center">${shopProductArt(p.art)}</div></div>`
            : `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy" class="w-full aspect-[4/3] object-cover block">`}
        <div class="p-5 flex flex-col flex-1">
          <h3 class="text-xl font-semibold">${esc(p.name)}</h3>
          <p class="text-gray-600 mt-1 mb-3 flex-1">${esc(p.desc)}</p>
          ${p.price === null
            ? `<button data-quote="${p.id}" class="w-full bg-pink-600 text-white py-2.5 rounded hover:bg-pink-700 font-semibold">Request a quote</button>`
            : `<label class="text-sm font-semibold mb-3">Flavour<select id="f-${p.id}" class="field mt-1 font-normal">${opts(p.flav)}</select></label>
               <div class="flex items-center justify-between"><span class="text-xl font-bold text-pink-600">${money(p.price)}</span>
               <button data-add="${p.id}" class="bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700 font-semibold"><i class="fas fa-plus mr-1"></i>Add</button></div>`}
        </div>
      </article>`).join('') + (cat !== 'corporate' ? `
      <article class="bg-pink-100 rounded-lg shadow-md p-6 flex flex-col justify-center text-center">
        <h3 class="text-xl font-semibold mb-2">Something different?</h3>
        <p class="text-gray-700 mb-4">Tell us your idea and we'll quote for a custom design.</p>
        <a href="contact.html?type=Custom+cake" class="bg-white text-pink-600 border-2 border-pink-500 py-2 rounded-full font-semibold hover:bg-pink-50">Get in touch</a>
      </article>` : '');
  };
  const fromHash = () => { const h = location.hash.slice(1); return cats.includes(h) ? h : 'cakes'; };
  renderShop(fromHash());
  addEventListener('hashchange', () => { renderShop(fromHash()); closeMenu(); });
  $('#tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) { location.hash = t.dataset.cat; renderShop(t.dataset.cat); } });
  $('#product-grid').addEventListener('change', e => {
    const select = e.target.closest('select[id^="f-"]');
    if (!select) return;
    const productId = select.id.slice(2);
    const product = PRODUCTS.find(item => item.id === productId);
    const preview = $(`[data-cake-photo="${productId}"]`);
    if (product && preview && ['c1','c2','c4','c3'].includes(productId)) {
      const flavour = select.value;
      preview.src = cakePhotoFor(product, flavour);
      preview.alt = `${product.name} – ${flavour}`;
    }
  });
  $('#product-grid').addEventListener('click', e => {
    const add = e.target.closest('[data-add]'), q = e.target.closest('[data-quote]');
    if (add) {
      const p = PRODUCTS.find(x => x.id === add.dataset.add), flavour = $('#f-' + p.id).value;
      const found = cart.find(i => i.id === p.id && i.flavour === flavour);
      found ? found.qty++ : cart.push({id:p.id, name:p.name, flavour, price:p.price, qty:1});
      orderDone = false; $('#order-msg').textContent = ''; renderCart(); openBasket();
    }
    if (q) { const p = PRODUCTS.find(x => x.id === q.dataset.quote); location.href = `contact.html?type=Corporate+order&product=${encodeURIComponent(p.enq)}`; }
  });
}

/* ===== page: deposit ===== */
if ($('#dep-form')) $('#dep-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, amount = parseFloat($('#dep-amount').value), url = payUrl(amount);
  const win = url ? window.open('', '_blank') : null;
  const msg = $('#dep-msg'); msg.textContent = 'Sending…';
  try {
    const r = await fetch(f.action, {method:'POST', body:new FormData(f), headers:{Accept:'application/json'}});
    if (!r.ok) throw 0;
    if (win) { win.location = url; msg.textContent = 'Thank you! If the payment page didn\'t open, please allow pop-ups and try again.'; }
    else msg.textContent = 'Thank you! Online payment is being set up, so we\'ll email you a secure payment link shortly.';
    msg.className = 'text-sm text-green-700 font-semibold'; f.reset();
  } catch (err) {
    if (win) win.close();
    msg.textContent = 'Something went wrong. Please email tianbakes@outlook.com or call +44 7555 207967.';
    msg.className = 'text-sm text-red-600';
  }
});

/* ===== page: contact / enquiry ===== */
if ($('#enquiry')) {
  const enqType = $('#enq-type'), enqProduct = $('#enq-product'), enqSize = $('#enq-size');
  enqType.innerHTML = opts(Object.keys(ENQ));
  const setType = (t, product) => {
    if (!(t in ENQ)) t = 'Custom cake';
    enqType.value = t; const o = ENQ[t];
    $('#enq-details').classList.toggle('hidden', !o);
    $('#enq-company').classList.toggle('hidden', t !== 'Corporate order');
    const wf = $('#enq-wedding'); if (wf) wf.classList.toggle('hidden', t !== 'Wedding cake');
    if (o) { enqProduct.innerHTML = opts(o.products); enqSize.innerHTML = opts(o.sizes); if (product && o.products.includes(product)) enqProduct.value = product; }
  };
  enqType.addEventListener('change', () => setType(enqType.value));
  const qs = new URLSearchParams(location.search);
  setType(qs.get('type'), qs.get('product'));
  const enqForm = $('#enquiry');
  enqForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = enqForm.querySelector('button[type=submit]'); btn.textContent = 'Sending…';
    try {
      const r = await fetch(enqForm.action, {method:'POST', body:new FormData(enqForm), headers:{Accept:'application/json'}});
      if (!r.ok) throw 0;
      enqForm.innerHTML = '<p class="text-center py-10 text-lg font-semibold text-pink-600">Thank you! We\'ll get back to you soon.</p>';
    } catch (err) { btn.textContent = 'Send enquiry'; alert('Something went wrong. Please email tianbakes@outlook.com instead.'); }
  });
}

/* ===== page: wedding cakes ===== */
if ($('#wedding-page')) {
  if (WEDDING_FILES.length > 1) {
    $('#wedding-gallery-section').classList.remove('hidden');
    const wg = $('#wedding-gallery');
    wg.innerHTML = WEDDING_FILES.map((src, i) => `<img src="${src}" alt="Tian Bakes wedding cake ${i+1}" loading="lazy" data-i="${i}" class="w-full aspect-[4/5] object-cover rounded shadow cursor-pointer hover:opacity-90">`).join('');
    wg.addEventListener('click', e => { const i = e.target.dataset.i; if (i !== undefined) { lbList = WEDDING_FILES.slice(); showLb(+i); } });
  }
  if (WEDDING_VENUES.length) {
    $('#wedding-venues').classList.remove('hidden');
    $('#venue-list').innerHTML = WEDDING_VENUES.map(v => `<li class="bg-white border border-pink-200 text-pink-700 rounded-full px-4 py-1.5 text-sm font-semibold">${esc(v)}</li>`).join('');
  }
}

/* ===== page: home reviews ===== */
const REVIEWS_SHOWN = 9;   // how many reviews to show on the home page (3 per row)
if ($('#reviews-grid')) {
  const card = r => `<a href="${esc(REVIEW_INFO.url)}" target="_blank" rel="noopener" class="group bg-white rounded-lg shadow p-5 flex flex-col text-left hover:shadow-lg transition" aria-label="Read ${esc(r.name)}'s review and more on Google">
    <div class="text-yellow-400 mb-2" aria-hidden="true">★★★★★</div>
    <p class="text-gray-700 flex-1 whitespace-pre-line line-clamp-6">“${esc(r.text)}”</p>
    <p class="mt-4 font-semibold text-pink-600">${esc(r.name)}</p>
    <p class="text-xs text-gray-500">${esc(r.tag || 'Customer review')}</p>
    <p class="text-xs text-pink-500 mt-2 group-hover:underline">Read more on Google <i class="fas fa-arrow-up-right-from-square"></i></p></a>`;
  $('#reviews-grid').innerHTML = REVIEWS.slice(0, REVIEWS_SHOWN).map(card).join('');
  $('#rv-rating').textContent = REVIEW_INFO.rating;
  $('#rv-count').textContent = `${REVIEW_INFO.count} reviews on Google`;
  $('#rv-link').href = REVIEW_INFO.url;
  const all = $('#rv-all'); if (all) { all.href = REVIEW_INFO.url; all.textContent = `Read all ${REVIEW_INFO.count} reviews on Google`; }
}

/* ===== page: custom cake builder =====
   Confirm the menu options before publishing. Size prices are inherited from PRODUCTS;
   other ingredient/design charges are not assumed and are confirmed in the final quote.
   Edit the labels, descriptions and options below to match your menu. */
if ($('#builder')) {
  const productPrice = id => PRODUCTS.find(p => p.id === id).price;
  const CAKE_OPTIONS = {
    size: [
      {id:'six', name:'6-inch round', desc:'Small · serves 8–10', price:productPrice('c1'), tile:'#f8dce5'},
      {id:'eight', name:'8-inch round', desc:'Medium · serves 14–16', price:productPrice('c2'), tile:'#f9e2e6'},
      {id:'ten', name:'10-inch round', desc:'Large · serves 20–24', price:90, tile:'#f5dbe5'},
      {id:'tiered', name:'Two-tier cake', desc:'Serves 30+', price:productPrice('c3'), tile:'#f5dbe5'}
    ],
    sponge: [
      {id:'vanilla',name:'Vanilla sponge',desc:'Light, soft and classic',crumb:'#f2c879',cream:'#fff5dc',tile:'#fae8ce'},
      {id:'chocolate',name:'Chocolate cake',desc:'Rich chocolate sponge',crumb:'#80503e',cream:'#ad735d',tile:'#edd5c6'},
      {id:'lemon',name:'Lemon drizzle',desc:'Fresh lemon flavour',crumb:'#f7d36d',cream:'#fff7d1',tile:'#fcecc4'},
      {id:'red-velvet',name:'Red velvet',desc:'A celebration favourite',crumb:'#b93b51',cream:'#fff1e1',tile:'#f5dce2'},
      {id:'carrot',name:'Carrot cake',desc:'Warmly spiced and moist',crumb:'#c99050',cream:'#f8dab6',tile:'#f6dfce'},
      {id:'matcha',name:'Matcha sponge',desc:'Delicate green tea flavour',crumb:'#9eaa65',cream:'#e9edc8',tile:'#e9edda'},
      {id:'cookies',name:'Cookies cake',desc:'Cookies and cream',crumb:'#5f514b',cream:'#f3eee8',tile:'#e9e3df'}
    ],
    filling: [
      {id:'strawberry',name:'Strawberry jam',desc:'Sweet strawberry preserve',icon:'🍓',cream:'#db6680',tile:'#f9dce3'},
      {id:'raspberry-jam',name:'Raspberry jam',desc:'Bright and fruity',icon:'❤️',cream:'#c7435b',tile:'#f6d9e0'},
      {id:'raspberry-curd',name:'Raspberry curd',desc:'Smooth and tangy',icon:'🍓',cream:'#d85b75',tile:'#f9dce3'},
      {id:'lemon-curd',name:'Lemon curd',desc:'Zesty and silky',icon:'🍋',cream:'#f3cf57',tile:'#fdf1c6'},
      {id:'caramel',name:'Caramel',desc:'Buttery caramel',icon:'🍯',cream:'#d0944d',tile:'#f7e3cc'},
      {id:'milk-chocolate',name:'Milk chocolate ganache',desc:'Smooth chocolate ganache',icon:'🍫',cream:'#9b6045',tile:'#f0d7ce'},
      {id:'white-chocolate',name:'White chocolate ganache',desc:'Creamy white chocolate',icon:'🤍',cream:'#f5e9d6',tile:'#f8f0e5'}
    ],
    frosting: [
      {id:'swiss-meringue',name:'Swiss meringue buttercream',desc:'Silky, smooth and less sweet',icing:'#fff0dc',tile:'#f7dce8',icon:'♡'},
      {id:'american-buttercream',name:'American buttercream',desc:'Classic, sweet and perfect for decoration',icing:'#f8e7c9',tile:'#f7e4ef',icon:'✿'},
      {id:'whipped-cream',name:'Fresh whipped cream',desc:'Light, airy and delicately sweet',icing:'#fff8ed',tile:'#e4eff0',icon:'♡'}
    ]
  };
  const PAIRINGS = [
    {name:'Vanilla & raspberry',icon:'🍓',desc:'Vanilla · raspberry jam · Swiss meringue',sponge:'vanilla',filling:'raspberry-jam',frosting:'swiss-meringue'},
    {name:'Lemon sunshine',icon:'🍋',desc:'Lemon drizzle · lemon curd · Swiss meringue',sponge:'lemon',filling:'lemon-curd',frosting:'swiss-meringue'},
    {name:'Chocolate dream',icon:'🍫',desc:'Chocolate · milk chocolate ganache · American buttercream',sponge:'chocolate',filling:'milk-chocolate',frosting:'american-buttercream'},
    {name:'Red velvet',icon:'❤️',desc:'Red velvet · white chocolate ganache · Swiss meringue',sponge:'red-velvet',filling:'white-chocolate',frosting:'swiss-meringue'},
    {name:'Carrot & caramel',icon:'🥕',desc:'Carrot · caramel · Swiss meringue',sponge:'carrot',filling:'caramel',frosting:'swiss-meringue'},
    {name:'Matcha raspberry',icon:'🍵',desc:'Matcha · raspberry curd · Swiss meringue',sponge:'matcha',filling:'raspberry-curd',frosting:'swiss-meringue'},
    {name:'Cookies & cream',icon:'🍪',desc:'Cookies · milk chocolate ganache · American buttercream',sponge:'cookies',filling:'milk-chocolate',frosting:'american-buttercream'}
  ];
  const groups = ['size','sponge','filling','frosting'];
  const labels = {size:'Size',sponge:'Sponge',filling:'Filling',frosting:'Icing'};
  const choice = {size:null,sponge:null,filling:null,frosting:null};
  const find = key => CAKE_OPTIONS[key].find(option => option.id === choice[key]);
  const cakeIllustration = (deco,icing) => `<span class="cake-model" ${icing ? `style="--icing:${icing}"` : ""}><span class="cake-plate"></span><span class="cake-layer"></span><span class="cake-top"></span><span class="cake-deco">${deco || '♡'}</span></span>`;
  function sizeIllustration(id) {
    const stroke = '#a94d78', fill = '#fffafd', top = '#f7d8e5';
    const layer = (x,y,w,h) => `<path d="M${x} ${y+9} Q${x} ${y} ${x+9} ${y} H${x+w-9} Q${x+w} ${y} ${x+w} ${y+9} V${y+h-5} Q${x+w/2} ${y+h+3} ${x} ${y+h-5} Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/><ellipse cx="${x+w/2}" cy="${y+8}" rx="${w/2}" ry="8" fill="${top}" stroke="${stroke}" stroke-width="2"/><path d="M${x+5} ${y+h-13} q5 8 10 0 q5 8 10 0 q5 8 10 0" fill="none" stroke="${stroke}" stroke-width="1.5"/>`;
    let cake = '';
    if (id === 'six') cake = layer(29,34,42,29);
    if (id === 'eight') cake = layer(22,26,56,37);
    if (id === 'ten') cake = layer(15,18,70,45);
    if (id === 'tiered') cake = layer(24,30,52,32) + layer(32,10,36,24);
    return `<span class="size-cake-art"><svg viewBox="0 0 100 80" role="img" aria-label="${id === 'tiered' ? 'Two-tier' : id === 'ten' ? 'Large 10-inch' : id === 'eight' ? 'Medium 8-inch' : 'Small 6-inch'} cake illustration"><path d="M12 66 Q50 76 88 66" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>${cake}<path d="M48 10 q2 -5 4 0 q2 5 4 0" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/></svg></span>`;
  }
  // Crop coordinates refer to the unmodified 1170 × 1873 flyer embedded in order.html.
  // CSS clips the original photograph to the exact rectangle without changing the image.
  const FLYER_CROPS = {
    sponge:[[29,476,151,222],[184,476,151,222],[340,476,151,222],[493,476,151,222],[648,476,155,222],[808,476,158,222],[972,476,164,222]],
    filling:[[30,827,154,166],[188,827,154,166],[343,827,154,166],[500,835,151,158],[653,835,153,158],[808,827,154,166],[973,827,153,166]],
    frosting:[[62,1112,173,173],[413,1119,174,166],[773,1112,176,173]],
    pairing:[[43,1350,145,155],[199,1350,145,155],[358,1350,145,155],[519,1350,145,155],[677,1350,145,155],[837,1350,145,155],[990,1350,145,155]]
  };
  // Use a real image element for consistent rendering in desktop browsers and iOS Safari.
  // The image is scaled proportionally and clipped to the exact source-flyer crop.
  const FLYER_IMAGE_SRC = 'cake-options-flyer.jpg';
  function flyerCrop(group,index) {
    const [x,y,w,h] = FLYER_CROPS[group][index];
    const imageWidth = 1170 / w * 100;
    const imageHeight = 1873 / h * 100;
    return `<span class="flyer-crop" aria-hidden="true" style="--crop-ratio:${w}/${h}"><img class="flyer-crop-image" src="${FLYER_IMAGE_SRC}" alt="" aria-hidden="true" draggable="false" style="width:${imageWidth}%;height:${imageHeight}%;left:${-x/w*100}%;top:${-y/h*100}%"></span>`;
  }
  function visual(key,opt) {
    if (key === 'size') return sizeIllustration(opt.id);
    if (FLYER_CROPS[key]) return flyerCrop(key,CAKE_OPTIONS[key].indexOf(opt));
    if (key === 'sponge') return `<span class="cake-slice" style="--crumb:${opt.crumb};--cream:${opt.cream}"></span>`;
    if (key === 'frosting') return cakeIllustration(opt.icon,opt.icing);
    return `<span class="cake-emoji">${esc(opt.icon)}</span>`;
  }
  for (const key of groups) {
    $('#b-' + key).innerHTML = CAKE_OPTIONS[key].map(opt =>
      `<button type="button" class="cake-choice" data-option-group="${key}" data-option-id="${esc(opt.id)}" aria-pressed="false">
         <span class="cake-choice-visual${FLYER_CROPS[key] ? ' flyer-visual' : ''}" style="--tile:${opt.tile}" aria-hidden="true">${visual(key,opt)}</span>
         <span class="cake-choice-check" aria-hidden="true">✓</span>
         <span class="cake-choice-text"><span class="cake-choice-name">${esc(opt.name)}</span>
         <span class="cake-choice-meta">${esc(opt.desc)}</span>
         ${key === 'size' ? `<span class="cake-choice-price">From ${money(opt.price)}</span>` : ''}</span>
       </button>`
    ).join('');
    $('#b-' + key).addEventListener('click', e => {
      const button = e.target.closest('[data-option-id]');
      if (!button) return;
      choice[key] = button.dataset.optionId;
      $('#b-hint').textContent = '';
      updateCake();
    });
  }
  $('#b-pairings').innerHTML = PAIRINGS.map((pair,index) =>
    `<button type="button" class="cake-pair" data-pair="${index}" aria-pressed="false">
      <span class="cake-pair-photo" aria-hidden="true">${flyerCrop('pairing',index)}</span><span><strong>${esc(pair.name)}</strong><small>${esc(pair.desc)}</small></span>
    </button>`
  ).join('');
  $('#b-pairings').addEventListener('click',e => {
    const button = e.target.closest('[data-pair]');
    if (!button) return;
    const pair = PAIRINGS[Number(button.dataset.pair)];
    for (const key of ['sponge','filling','frosting']) choice[key] = pair[key];
    $('#b-hint').textContent = '';
    updateCake();
  });
  function setPressed(el,on) { el.setAttribute('aria-pressed',String(on)); }
  // Real cut-through cake photographs used only in the large preview.
  // Missing combinations intentionally fall back to the existing illustrative preview.
  const CAKE_PREVIEW_PHOTOS = {
    vanilla: {
      strawberry:'svanilla.jpg', 'raspberry-jam':'rasperrycake.jpg', 'raspberry-curd':'rasperrycake.jpg',
      'lemon-curd':'lemoncake.jpg', 'milk-chocolate':'cganachecake.jpg', 'white-chocolate':'wganachecake.jpg'
    },
    lemon: {
      strawberry:'svanilla.jpg', 'raspberry-jam':'rasperrycake.jpg', 'raspberry-curd':'rasperrycake.jpg',
      'lemon-curd':'lemoncake.jpg', 'milk-chocolate':'cganachecake.jpg', 'white-chocolate':'wganachecake.jpg'
    },
    chocolate: {
      strawberry:'schoccake.jpg', 'raspberry-jam':'rchoccake.jpg', 'raspberry-curd':'rchoccake.jpg',
      'lemon-curd':'lchockcake.jpg', caramel:'cachoccake.jpg', 'milk-chocolate':'cganachecake.jpg', 'white-chocolate':'wchoccake.jpg'
    },
    'red-velvet': {
      strawberry:'sredcake.jpg', 'raspberry-jam':'rredcake.jpg', 'raspberry-curd':'rredcake.jpg',
      'lemon-curd':'lredcake.jpg', caramel:'credcake.jpg', 'milk-chocolate':'chredcake.jpg'
    },
    carrot: {
      strawberry:'scarrotcake.jpg', 'raspberry-jam':'rcarrotcake.jpg', 'raspberry-curd':'rcarrotcake.jpg',
      'lemon-curd':'lcarrotcake.jpg', caramel:'ccarrotcake.jpg', 'white-chocolate':'wcarrotcake.jpg'
    },
    matcha: {
      strawberry:'smatchacake.jpg', 'raspberry-jam':'rmatchacake.jpg', 'raspberry-curd':'rmatchacake.jpg',
      'lemon-curd':'lmatchacake.jpg', caramel:'camatchacake.jpg', 'milk-chocolate':'cmatchacake.jpg', 'white-chocolate':'wmatchacake.jpg'
    }
  };
  const CAKE_PREVIEW_IMAGE_DIR = 'cake-previews/';
  function updateCake() {
    for (const key of groups) {
      $$('#b-' + key + ' [data-option-id]').forEach(button => setPressed(button,button.dataset.optionId === choice[key]));
      const step = $('.cake-step[data-step="' + key + '"]');
      const done = Boolean(find(key));
      step.classList.toggle('is-complete',done);
      step.querySelector('.cake-step-indicator').textContent = done ? '✓' : String(groups.indexOf(key) + 1);
      step.setAttribute('aria-label',labels[key] + (done ? ': selected' : ': choose an option'));
    }
    $$('[data-pair]').forEach(button => {
      const pair = PAIRINGS[Number(button.dataset.pair)];
      setPressed(button,['sponge','filling','frosting'].every(key => choice[key] === pair[key]));
    });
    $('#cake-progress').textContent = groups.filter(key => find(key)).length + ' of 4 choices made';
    $('#sum-list').innerHTML = groups.map(key => {
      const selected = find(key);
      return `<li><span>${labels[key]}</span><strong class="${selected ? '' : 'is-empty'}">${selected ? esc(selected.name) : 'Not selected'}</strong></li>`;
    }).join('');
    const size = find('size'), sponge = find('sponge'), filling = find('filling'), frosting = find('frosting');
    const price = size ? 'From ' + money(size.price) : '£—';
    $('#sum-price').textContent = price;
    $('#m-price').textContent = price;
    const model = $('#cake-preview-model');
    const photo = sponge && filling && CAKE_PREVIEW_PHOTOS[sponge.id]?.[filling.id];
    if (photo) {
      model.classList.add('has-real-photo');
      model.innerHTML = `<img class="cake-preview-photo" src="${CAKE_PREVIEW_IMAGE_DIR}${photo}" alt="${esc(sponge.name)} with ${esc(filling.name)} filling" loading="eager">`;
    } else {
      model.classList.remove('has-real-photo');
      model.innerHTML = `<span class="cake-plate"></span><span class="cake-layer"></span><span class="cake-top"></span><span class="cake-deco">${filling ? esc(filling.icon) : '♡'}</span>`;
      model.style.setProperty('--crumb',sponge ? sponge.crumb : '#f2ca83');
      model.style.setProperty('--cream',filling ? filling.cream : '#fff5e4');
      model.style.setProperty('--icing',frosting ? frosting.icing : '#efb9ce');
    }
  }
  function addCustomCake() {
    const missing = groups.find(key => !find(key));
    if (missing) {
      $('#b-hint').textContent = 'Please choose your ' + labels[missing].toLowerCase() + ' before adding your cake.';
      $('#s-' + missing).scrollIntoView({block:'start',behavior:'smooth'});
      $('#b-' + missing + ' button').focus({preventScroll:true});
      return;
    }
    const size = find('size'), sponge = find('sponge'), filling = find('filling'), frosting = find('frosting');
    const design = $('#b-notes').value.trim();
    const flavour = `Sponge: ${sponge.name} · Filling: ${filling.name} · Icing: ${frosting.name}`;
    const item = {
      id:'custom-' + size.id,
      name:'Custom cake – ' + size.name,
      flavour, design, customCake:true, price:size.price, qty:1
    };
    const existing = cart.find(i => i.customCake && i.id === item.id && i.flavour === item.flavour && i.design === item.design && i.price === item.price);
    if (existing) existing.qty++; else cart.push(item);
    orderDone = false;
    $('#order-msg').textContent = '';
    $('#b-hint').textContent = 'Your personalised cake has been added to your basket.';
    renderCart();
    openBasket();
  }
  $('#sum-add').addEventListener('click',addCustomCake);
  $('#m-add').addEventListener('click',addCustomCake);

  const photoInput = $('#b-photos');
  const photoList = $('#b-photo-list');
  const photoHint = $('#b-photo-hint');
  function renderCakePhotoPreviews() {
    if (!photoList) return;
    photoList.innerHTML = selectedCakePhotos.map((file,index) => {
      const url = URL.createObjectURL(file);
      return `<div class="cake-photo-item">
        <img src="${url}" alt="Inspiration photo ${index+1}">
        <button type="button" class="cake-photo-remove" data-remove-photo="${index}" aria-label="Remove ${esc(file.name)}">×</button>
        <span class="cake-photo-name" title="${esc(file.name)}">${esc(file.name)}</span>
      </div>`;
    }).join('');
    if (photoInput) photoInput.disabled = selectedCakePhotos.length >= 3;
    if (photoHint) photoHint.textContent = selectedCakePhotos.length ? `${selectedCakePhotos.length} of 3 photos added.` : '';
  }
  photoInput.addEventListener('change',() => {
    const incoming = [...photoInput.files];
    const valid = incoming.filter(file => file.type.startsWith('image/'));
    const room = 3 - selectedCakePhotos.length;
    if (valid.length > room) photoHint.textContent = 'You can add a maximum of 3 photos.';
    else photoHint.textContent = '';
    selectedCakePhotos = selectedCakePhotos.concat(valid.slice(0,Math.max(0,room)));
    photoInput.value = '';
    renderCakePhotoPreviews();
  });
  photoList.addEventListener('click',e => {
    const remove = e.target.closest('[data-remove-photo]');
    if (!remove) return;
    selectedCakePhotos.splice(Number(remove.dataset.removePhoto),1);
    renderCakePhotoPreviews();
  });

  $('#cake-reset').addEventListener('click',() => {
    groups.forEach(key => choice[key] = null);
    $('#b-notes').value = '';
    selectedCakePhotos = [];
    renderCakePhotoPreviews();
    $('#b-hint').textContent = '';
    updateCake();
  });
  renderCakePhotoPreviews();
  updateCake();
}

renderCart();
