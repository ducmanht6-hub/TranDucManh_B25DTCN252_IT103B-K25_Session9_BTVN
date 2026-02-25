let productNames = [
  "iPhone 15",
  "Samsung S23",
  "Oppo Reno",
  "Xiaomi 13",
  "Nokia C20",
];
let productPrices = [1200, 900, 450, 600, 80];
let productStocks = [10, 5, 0, 8, 15];

let isRunning = true;

while (isRunning) {
  let userChoice = prompt(`--- HỆ THỐNG QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Phân tích giá trị vốn hóa (Tổng tài sản)
4. Triển khai chiến dịch chiết khấu (Giảm 10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình

Vui lòng nhập lựa chọn của bạn (1-7):`);

  if (userChoice === null) {
    isRunning = false;
    break;
  }

  switch (Number(userChoice)) {
    case 1:
      let premiumProducts = productNames.filter(
        (_, i) => productPrices[i] > 500,
      );
      alert(
        "Danh sách sản phẩm cao cấp (>500):\n" +
          (premiumProducts.join(", ") || "Không có sản phẩm nào"),
      );
      break;

    case 2:
      let outOfStockExist = productStocks.some((qty) => qty === 0);
      let allPriceAbove100 = productPrices.every((price) => price > 100);

      alert(`Kết quả kiểm định:
- Có sản phẩm hết hàng: ${outOfStockExist ? "Có" : "Không"}
- Tất cả sản phẩm giá > 100: ${allPriceAbove100 ? "Đúng" : "Sai"}`);
      break;

    case 3:
      let inventoryValue = productPrices.reduce((sum, price, i) => {
        return sum + price * productStocks[i];
      }, 0);

      alert(
        `Tổng giá trị tài sản hiện có trong kho: ${inventoryValue.toLocaleString()} USD`,
      );
      break;

    case 4:
      productPrices.forEach((price, i) => {
        productPrices[i] = price * 0.9;
      });
      alert("Đã cập nhật giảm giá 10% cho toàn bộ sản phẩm!");
      break;

    case 5:
      let searchKeyword = prompt("Nhập tên sản phẩm cần tìm:").toLowerCase();
      let foundProducts = [];

      productNames.forEach((name, i) => {
        if (name.toLowerCase().includes(searchKeyword)) {
          foundProducts.push(
            `${name} - Giá: ${productPrices[i]} - Kho: ${productStocks[i]}`,
          );
        }
      });

      alert(
        foundProducts.length > 0
          ? "Kết quả tìm kiếm:\n" + foundProducts.join("\n")
          : "Không tìm thấy sản phẩm nào.",
      );
      break;

    case 6:
      let inventoryReport = productStocks.map((quantity, i) => {
        let stockStatus = quantity > 0 ? "Còn hàng" : "Hết hàng";
        return `${productNames[i]}: ${stockStatus} (${quantity})`;
      });

      alert("Báo cáo tồn kho:\n" + inventoryReport.join("\n"));
      break;

    case 7:
      isRunning = false;
      alert("Đã thoát chương trình. Hẹn gặp lại!");
      break;

    default:
      alert("Lựa chọn không hợp lệ. Vui lòng nhập từ 1 đến 7.");
      break;
  }
}
