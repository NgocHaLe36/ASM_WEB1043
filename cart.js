let cart = [];

function addToCart(name, price) {
  const found = cart.find(p => p.name === name);
  if (found) {
    found.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum, p) => sum + p.quantity, 0);
  document.getElementById("cart-count").textContent = count;

  const detail = cart.map(p => `<p>${p.name} x${p.quantity} = ${(p.price * p.quantity).toLocaleString()}đ</p>`).join("");
  document.getElementById("cart-detail").innerHTML = detail;

  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
  document.getElementById("cart-total").textContent = total.toLocaleString() + "đ";
}

function checkout() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) {
    alert("Vui lòng nhập đầy đủ thông tin.");
    return;
  }

  let result = `<h3>🎉 Cảm ơn ${name} đã đặt hàng!</h3>`;
  result += `<p>Email xác nhận: <strong>${email}</strong></p>`;
  result += `<table><tr><th>Sản phẩm</th><th>Đơn giá</th><th>SL</th><th>Tạm tính</th></tr>`;

  let total = 0;
  cart.forEach(p => {
    const subtotal = p.price * p.quantity;
    result += `<tr><td>${p.name}</td><td>${p.price.toLocaleString()}đ</td><td>${p.quantity}</td><td>${subtotal.toLocaleString()}đ</td></tr>`;
    total += subtotal;
  });

  result += `<tr><td colspan="3"><strong>Tổng cộng</strong></td><td><strong>${total.toLocaleString()}đ</strong></td></tr>`;
  result += `</table>`;

  document.getElementById("order-result").innerHTML = result;
}
