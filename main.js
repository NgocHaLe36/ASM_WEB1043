let currentIndex = 0;
let direction = 1;
const slidesContainer = document.querySelector(".slides");
const slides = document.querySelectorAll(".slides img");
const totalSlides = slides.length;
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

function showSlide(index) {
  const offset = -index * 100;
  slidesContainer.style.transform = `translateX(${offset}vw)`;
}

nextBtn.addEventListener("click", () => {
  direction = 1;
  currentIndex = (currentIndex + 1) % totalSlides;
  showSlide(currentIndex);
});

prevBtn.addEventListener("click", () => {
  direction = -1;
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  showSlide(currentIndex);
});

setInterval(() => {
  if (currentIndex === totalSlides - 1) direction = -1;
  if (currentIndex === 0) direction = 1;
  currentIndex += direction;
  showSlide(currentIndex);
}, 2000);

showSlide(currentIndex);

// Đổi ảnh chính khi click ảnh nhỏ
function switchImage(img) {
  const product = img.closest('.product');
  const mainImage = product.querySelector('.main-image');

  if (mainImage) {
    mainImage.src = img.src;
  } else {
    const main = product.querySelector('img');
    main.src = img.src;
  }
}

// Hiện/ẩn chi tiết sản phẩm
function toggleDetails(button) {
  const product = button.closest('.product');
  const detail = product.querySelector('.product-detail');
  if (detail.style.display === 'none' || detail.style.display === '') {
    detail.style.display = 'flex';
    button.textContent = 'Ẩn bớt';
  } else {
    detail.style.display = 'none';
    button.textContent = 'Xem thêm';
  }
}

// Đếm ngược Flash Sale
function startCountdown(duration) {
  let timer = duration;
  const display = document.getElementById("timer");

  setInterval(() => {
    const hours = String(Math.floor(timer / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((timer % 3600) / 60)).padStart(2, '0');
    const seconds = String(timer % 60).padStart(2, '0');
    display.textContent = `${hours}:${minutes}:${seconds}`;
    timer = timer > 0 ? timer - 1 : 0;
  }, 1000);
}

startCountdown(3600);

// Kiểm tra form liên hệ
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const errorDiv = document.getElementById("form-error");
  errorDiv.textContent = "";

  if (!name || !email || !message) {
    errorDiv.textContent = "Vui lòng điền đầy đủ thông tin!";
    return false;
  }

  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailRegex.test(email)) {
    errorDiv.textContent = "Email không hợp lệ!";
    return false;
  }

  alert("Gửi thông tin thành công! 💎");
  return true;
}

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

  const detail = cart.map(p => `${p.name} x${p.quantity} = ${(p.price * p.quantity).toLocaleString()}đ`).join("<br>");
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
  result += `<table border="1" cellpadding="5"><tr><th>Sản phẩm</th><th>Đơn giá</th><th>SL</th><th>Tạm tính</th></tr>`;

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
rtBox.style.display = 'block';


// Gán sự kiện cho nút Mua ngay
document.querySelectorAll('.buy').forEach(btn => {
  if (!btn.classList.contains('expand-btn')) {
    btn.addEventListener('click', function () {
      const product = btn.closest('.product');
      const name = product.querySelector('h3').textContent;
      const priceText = product.querySelector('.price').textContent.replace(/\\D/g, "");
      const price = parseInt(priceText);
      cart.push({ name, price });
      alert(`Đã thêm vào giỏ: ${name}`);
      renderCart();
    });
  }
});
