const productsGrid = document.querySelector('.js-products-grid');

products.forEach(product => {
  productsGrid.insertAdjacentHTML('beforeend', `
    <div class="product-container">
      <img class="photo" src="productphoto/${product.photo}" alt="${product.name}">
      <div class="name">${product.name}</div>
      <div class="description">${product.description}</div>
      <div class="price">${product.price} RSD</div>

      <label for="quantity-${product.id}">Količina:</label>
      <select id="quantity-${product.id}" name="quantity">
        ${[...Array(10)].map((_, i) => `<option value="${i+1}">${i+1}</option>`).join('')}
      </select>

      <button class="add-to-cart-button" data-product-id="${product.id}">Dodaj u korpu</button>
    </div>
  `);
});

productsGrid.addEventListener('click', (e) => {
  if (!e.target.classList.contains('add-to-cart-button')) return;

  const productId = Number(e.target.dataset.productId);
  addToCart(productId);
});

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const quantitySelect = document.getElementById(`quantity-${product.id}`);
  const quantity = Number(quantitySelect.value);

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      photo: product.photo,
      quantity: quantity
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${product.name} dodat u korpu!`);
  updateCartStatus();
}

function updateCartStatus() {
  // Uzmi proizvode iz localStorage
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  let totalItems = 0;
  let totalPrice = 0;

  // Saberi sve proizvode
  cart.forEach(item => {
    totalItems += item.quantity;
    totalPrice += item.price * item.quantity;
  });

  // Uzmi cenu dostave iz izabranog radio dugmeta
  let deliveryPrice = 0;
  const deliveryOption = document.querySelector('input[name="delivery"]:checked');
  if (deliveryOption && deliveryOption.value === 'delivery') {
    deliveryPrice = 500; // ovde stavi stvarnu cenu dostave
  }

  const grandTotal = totalPrice + deliveryPrice;

  // Prikazi u statusu korpe
  const statusElement = document.getElementById('cart-status');
  if (statusElement) {
    if (totalItems === 0) {
      statusElement.textContent = "Korpa je prazna";
    } else {
      statusElement.textContent = `Korpa: ${totalItems} proizvoda | Ukupno: ${grandTotal} RSD (uključujući dostavu)`;
    }
  }

  // Prikazi ukupno u posebnom elementu (ako postoji)
  const totalEl = document.querySelector('.js-cart-total');
  if (totalEl) totalEl.textContent = grandTotal;
}
