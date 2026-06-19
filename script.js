// 1. Hiệu ứng cuộn hiện nội dung
document.addEventListener("DOMContentLoaded", function () {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.06 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
});

// 2. Menu Mobile & Nút cuộn lên đầu trang (Back to Top)
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      menuToggle.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", function () {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    });
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});

// 3. BỘ TÍNH SIZE ĐỒ THAY CHO BMI
document.addEventListener("DOMContentLoaded", function () {
  const btnCalc = document.getElementById("btnCalcBMI");
  if (!btnCalc) return;

  btnCalc.addEventListener("click", function () {
    const heightCm = parseFloat(document.getElementById("bmiHeight").value);
    const weightKg = parseFloat(document.getElementById("bmiWeight").value);
    const resultBox = document.getElementById("bmiResultBox");
    const valSpan = document.getElementById("bmiValue");
    const statusTxt = document.getElementById("bmiStatusText");
    const adviceTxt = document.getElementById("bmiAdviceText");

    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
      alert("Vui lòng nhập chiều cao và cân nặng hợp lệ.");
      return;
    }

    resultBox.style.display = "block";

    // Thuật toán đề xuất size quần áo cơ bản theo cân nặng
    if (weightKg < 48) {
      valSpan.textContent = "XS";
      statusTxt.textContent = "Slim Fit";
      statusTxt.style.color = "#ffeb3b";
      adviceTxt.textContent = "Bạn phù hợp với các dòng sản phẩm size nhỏ nhất. Hãy thử phong cách chiết eo để tôn vinh vóc dáng thanh mảnh.";
    } else if (weightKg >= 48 && weightKg < 56) {
      valSpan.textContent = "S";
      statusTxt.textContent = "Standard Fit";
      statusTxt.style.color = "#cdfa3e"; 
      adviceTxt.textContent = "Size S sinh ra để dành cho bạn! Các thiết kế váy suông hay sơ mi Regular đều sẽ lên phom chuẩn xác.";
    } else if (weightKg >= 56 && weightKg < 65) {
      valSpan.textContent = "M";
      statusTxt.textContent = "Regular Fit";
      statusTxt.style.color = "#ff9800";
      adviceTxt.textContent = "Thông số lý tưởng cho Size M. Form đồ mang lại cảm giác thoải mái di chuyển nhưng vẫn giữ trọn nét thanh lịch.";
    } else if (weightKg >= 65 && weightKg < 75) {
      valSpan.textContent = "L";
      statusTxt.textContent = "Comfort Fit / Loose";
      statusTxt.style.color = "#f44336";
      adviceTxt.textContent = "Size L hoặc các dòng trang phục thiết kế Oversized sẽ mang lại diện mạo thời thượng và cực kỳ phóng khoáng.";
    } else {
      valSpan.textContent = "XL";
      statusTxt.textContent = "Oversized Style";
      statusTxt.style.color = "#f44336";
      adviceTxt.textContent = "Hãy chọn kích cỡ XL để đảm bảo sự thoải mái. Đội ngũ Stylist có thể hỗ trợ sửa lại số đo nếu bạn muốn đặt may riêng.";
    }
  });
});

// 4. QUẢN LÝ DỮ LIỆU ĐẶT LỊCH (LƯU & XUẤT EXCEL CHO SHOP)
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const KEY = "vogueStyleBookings"; 
  let danhSach = [];
  
  try { 
    danhSach = JSON.parse(localStorage.getItem(KEY)) || []; 
  } catch (e) { 
    danhSach = []; 
  }

  const soLuong = document.getElementById("soLuong");

  function luuDauRa() { 
    localStorage.setItem(KEY, JSON.stringify(danhSach)); 
  }

  function capNhatSoLuong() {
    if (soLuong) soLuong.textContent = "Hệ thống lưu trữ: " + danhSach.length + " đơn đặt lịch";
  }

  // Gửi thông tin Form
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const item = {
      "Họ tên": document.getElementById("hoTen").value.trim(),
      "Số điện thoại": document.getElementById("soDienThoai").value.trim(),
      "Email": document.getElementById("email").value.trim() || "Không cung cấp",
      "Gu thời trang / Nội dung": document.getElementById("noiDung").value.trim(),
      "Thời gian gửi": new Date().toLocaleString("vi-VN")
    };
    
    danhSach.push(item);
    luuDauRa(); 
    capNhatSoLuong();
    form.reset();
    alert("Đăng ký Private Fitting thành công! Chuyên gia tư vấn thời trang của chúng tôi sẽ liên hệ bạn sớm nhất.");
  });

  // Xuất file Excel dữ liệu Shop
  const btnExport = document.getElementById("btnExport");
  if (btnExport) {
    btnExport.addEventListener("click", function () {
      if (danhSach.length === 0) { alert("Chưa có danh sách đặt lịch nào để xuất file."); return; }
      if (typeof XLSX === "undefined") { alert("Hệ thống đang tải thư viện, vui lòng bấm lại sau ít giây."); return; }
      
      const ws = XLSX.utils.json_to_sheet(danhSach);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Khách Hàng Đặt Lịch Shop");
      
      XLSX.writeFile(wb, "Danh-Sach-Dat-Lich-VogueStyle.xlsx");
    });
  }

  // Xóa toàn bộ dữ liệu lưu trữ
  const btnClear = document.getElementById("btnClear");
  if (btnClear) {
    btnClear.addEventListener("click", function () {
      if (!confirm("Hành động này sẽ xóa vĩnh viễn dữ liệu trên trình duyệt máy này. Bạn chắc chắn chứ?")) return;
      danhSach = []; 
      luuDauRa(); 
      capNhatSoLuong();
      alert("Đã xóa sạch bộ nhớ tạm dữ liệu.");
    });
  }

  capNhatSoLuong();
});