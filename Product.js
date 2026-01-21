function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}
let products = [
    new Product(1, "Laptop Gaming", 35000000, 5, "Electronics", true),
    new Product(2, "Chuột Logitech", 800000, 20, "Accessories", true),
    new Product(3, "Bàn phím cơ", 1500000, 0, "Accessories", true),
    new Product(4, "Màn hình 27 inch", 7000000, 3, "Electronics", true),
    new Product(5, "Tai nghe Gaming", 2500000, 10, "Accessories", false),
    new Product(6, "PC Văn phòng", 18000000, 2, "Electronics", true)
];
var namePriceList = [];

for (var i = 0; i < products.length; i++) {
    namePriceList.push({
        name: products[i].name,
        price: products[i].price
    });
}

console.log(namePriceList);

// Lọc sản phẩm còn hàng
var inStockProducts = [];

for (var i = 0; i < products.length; i++) {
    if (products[i].quantity > 0) {
        inStockProducts.push(products[i]);
    }
}

console.log(inStockProducts);

// Kiểm tra có ít nhất 1 sản phẩm giá > 30.000.000
var hasExpensiveProduct = false;

for (var i = 0; i < products.length; i++) {
    if (products[i].price > 30000000) {
        hasExpensiveProduct = true;
        break;
    }
}

console.log(hasExpensiveProduct);

// Kiểm tra tất cả sản phẩm "Accessories" có đang bán không
var allAccessoriesAvailable = true;

for (var i = 0; i < products.length; i++) {
    if (products[i].category === "Accessories") {
        if (products[i].isAvailable === false) {
            allAccessoriesAvailable = false;
            break;
        }
    }
}

console.log(allAccessoriesAvailable);

// Tính tổng giá trị kho hàng
var totalInventoryValue = 0;

for (var i = 0; i < products.length; i++) {
    totalInventoryValue += products[i].price * products[i].quantity;
}

console.log("Tổng giá trị kho:", totalInventoryValue);
for (var product of products) {
    var status = product.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(product.name + " - " + product.category + " - " + status);
}

// Dùng for...in in tên thuộc tính & giá trị
for (var key in products[0]) {
    console.log(key + ": " + products[0][key]);
}
var sellingAndInStockNames = [];

// Danh sách tên sản phẩm đang bán và còn hàng
for (var i = 0; i < products.length; i++) {
    if (products[i].isAvailable === true && products[i].quantity > 0) {
        sellingAndInStockNames.push(products[i].name);
    }
}

console.log(sellingAndInStockNames);

//  update lan 1