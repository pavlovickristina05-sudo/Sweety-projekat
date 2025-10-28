function renderCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cartContainer.innerHTML = '';

  if (cart.length === 0) {
    cartContainer.innerHTML = '<p>Korpa je prazna</p>';
    cartTotalEl.textContent = '0';
    return;
  }

  let total = 0;
  const deliveryCost = 500; 

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="productphoto/${item.photo || 'placeholder.jpg'}" alt="${item.name}" width="80" height="80">
      <div class="cart-info">
        <strong>${item.name}</strong>
        <p>${item.quantity} x ${item.price} RSD = ${subtotal} RSD</p>
      </div>
      <button class="remove" data-id="${item.id}">Ukloni</button>
    `;
    cartContainer.appendChild(div);
  });

  total += deliveryCost
  cartTotalEl.textContent = total;

  cartContainer.querySelectorAll('.remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      cart = cart.filter(item => String(item.id) != String(id));
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    });
  });
}
