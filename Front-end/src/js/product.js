// Quantity controls
const dec = document.getElementById('dec');
const inc = document.getElementById('inc');
const qty = document.getElementById('qty');
const maxLimit = 10;

dec.addEventListener('click', () => {
    let v = parseInt(qty.value || 1, 10);
    if (v > 1) qty.value = v - 1;
});
inc.addEventListener('click', () => {
    let v = parseInt(qty.value || 1, 10);
    if (v < maxLimit) qty.value = v + 1;
});

// Collapsible panel
const toggle = document.getElementById('toggleDetails');
const panel = document.getElementById('detailsPanel');
const chev = document.getElementById('chev');
toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    panel.classList.toggle('hidden');
    chev.classList.toggle('rotate-180');
});

// Add to cart stub
const addBtn = document.getElementById('addToCart');
const mobileAdd = document.getElementById('mobileAdd');
function addToCartAction() {
    const value = parseInt(qty.value || 1, 10);
    if (value > maxLimit) { alert('Max order limit is ' + maxLimit); return; }
    // Replace with real API call
    alert(`Added ${value} item(s) to cart`);
}
addBtn.addEventListener('click', addToCartAction);
mobileAdd.addEventListener('click', addToCartAction);

