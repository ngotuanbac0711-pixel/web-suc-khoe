/* =========================
   XỬ LÝ FORM LIÊN HỆ SỨC KHỎE
========================= */

const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Kiểm tra HTML5
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = form.querySelector("input[type='text']").value.trim();
    const email = form.querySelector("input[type='email']").value.trim();
    const message = form.querySelectorAll("input")[2].value.trim();

    // Kiểm tra dữ liệu bằng JS
    if (name.length < 2) {
      alert("Họ tên phải từ 2 ký tự trở lên!");
      return;
    }

    if (!email.includes("@")) {
      alert("Email không hợp lệ!");
      return;
    }

    if (message.length < 5) {
      alert("Nội dung quá ngắn!");
      return;
    }

    // Thông báo thành công
    alert("Gửi thông tin thành công! Chúng tôi sẽ phản hồi sớm.");

    form.reset();
  });
}
/* LOADING PAGE */
window.addEventListener("load", function(){
  const loading = document.getElementById("loading");

  setTimeout(() => {
    loading.style.display = "none";
  }, 1500);
});