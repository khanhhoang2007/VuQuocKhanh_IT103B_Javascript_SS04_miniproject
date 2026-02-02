// ================= A. ĐĂNG NHẬP =================
let maxLogin = 3;
let success = false;

for (let i = 1; i <= maxLogin; i++) {
  let username = prompt("Nhập tài khoản:");
  let password = prompt("Nhập mật khẩu:");

  if (username !== "admin") {
    alert("Sai tài khoản");
  } else if (password !== "12345") {
    alert("Sai mật khẩu");
  } else {
    success = true;
    break;
  }
}

if (!success) {
  alert("Tài khoản đã bị khóa");
} else {
  // ================= B. MENU =================
  let choice;
  do {
    choice = prompt(
      "MENU CHỨC NĂNG\n" +
        "1. Phân loại mã số sách\n" +
        "2. Thiết kế sơ đồ kho\n" +
        "3. Dự toán phí bảo trì\n" +
        "4. Tìm mã số sách may mắn\n" +
        "5. Thoát\n" +
        "Chọn (1-5):",
    );

    switch (choice) {
      // ========== CHỨC NĂNG 1 ==========
      case "1": {
        let total = 0,
          even = 0,
          odd = 0;
        while (true) {
          let n = parseInt(prompt("Nhập mã sách (0 để dừng):"));
          if (n === 0) break;
          total++;
          n % 2 === 0 ? even++ : odd++;
        }
        alert(
          "Tổng mã sách: " +
            total +
            "\nSách khoa học (chẵn): " +
            even +
            "\nSách nghệ thuật (lẻ): " +
            odd,
        );
        break;
      }

      // ========== CHỨC NĂNG 2 ==========
      case "2": {
        let rows = parseInt(prompt("Nhập số hàng:"));
        let cols = parseInt(prompt("Nhập số cột:"));
        let output = "";

        for (let i = 1; i <= rows; i++) {
          for (let j = 1; j <= cols; j++) {
            output += `[${i}-${j}]`;
            if (i === j) output += " (Kệ ưu tiên)";
            output += "  ";
          }
          output += "\n";
        }
        console.log(output);
        alert("Sơ đồ đã in ra Console");
        break;
      }

      // ========== CHỨC NĂNG 3 ==========
      case "3": {
        let books = parseInt(prompt("Số lượng sách:"));
        let cost = parseFloat(prompt("Phí bảo trì 1 cuốn:"));
        let years = parseInt(prompt("Số năm dự toán:"));

        let result = "BẢNG PHÍ BẢO TRÌ\n";
        for (let y = 1; y <= years; y++) {
          let totalCost = books * cost;
          result += `Năm ${y}: ${totalCost.toFixed(0)} đ\n`;
          cost *= 1.1;
        }
        alert(result);
        break;
      }

      // ========== CHỨC NĂNG 4 ==========
      case "4": {
        let N = parseInt(prompt("Nhập N:"));
        let count = 0;
        let list = "";

        for (let i = 1; i <= N; i++) {
          if (i % 3 === 0 && i % 5 !== 0) {
            list += i + " ";
            count++;
          }
        }
        alert("Mã may mắn:\n" + list + "\nTổng: " + count);
        break;
      }

      // ========== THOÁT ==========
      case "5":
        alert("Hệ thống đang đăng xuất...");
        break;

      default:
        alert("Lựa chọn không hợp lệ");
    }
  } while (choice !== "5");
}
