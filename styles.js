// bài 8
import { add, subtract, multiply, divide } from "./math.js";
document.getElementById("lesson8").addEventListener("click", () => {
    let a = Number(document.getElementById("number_1").value);
    let b = Number(document.getElementById("number_2").value);
    console.log("Cộng: ", add(a, b));
    console.log("Trừ: ", subtract(a, b));
    console.log("Nhân: ", multiply(a, b));
    try {
        console.log("Chia: ", divide(a, b));
    } catch (e) {
        console.error(e.message);
    }
});

// bài 9
const dataJSON_9 = `{
  "name": "Lê Văn A",
  "age": 20,
  "email": "levana@gmail.com",
  "address": {
    "street": "Số 123, đường ABC",
    "city": "Hà Nội",
    "country": "Việt Nam"
  }
}`;
document.getElementById("lesson9").addEventListener("click", () => {
    let dataJSONParse = JSON.parse(dataJSON_9);
    console.log(dataJSONParse.name);
    console.log(dataJSONParse.email);
    console.log(dataJSONParse.address.city);
});

// bài 10
const dataJSON_10 = `
  [
    {
      "name": "Lê Văn A",
      "age": 30,
      "skills": ["JavaScript", "HTML", "CSS"]
    },
    {
      "name": "Nguyễn Thị B",
      "age": 25,
      "skills": ["Python", "Java", "C++"]
    },
    {
      "name": "Đỗ Văn C",
      "age": 35,
      "skills": ["Ruby", "PHP", "SQL"]
    }
  ]
`;
document.getElementById("lesson10").addEventListener("click", () => {
    let dataJSONParse = JSON.parse(dataJSON_10);
    let array = [];
    dataJSONParse.forEach((person) => {
        array.push(person.name);
    });
    console.log(array);
});
//bài 11
const ordersJSON = `
  [
    {
      "id": 1,
      "items": [
        {
          "productId": 1,
          "quantity": 2
        },
        {
          "productId": 2,
          "quantity": 1
        }
      ]
    },
    {
      "id": 2,
      "items": [
        {
          "productId": 3,
          "quantity": 3
        }
      ]
    }
  ]
`;
const productsJSON_11 = `
  [
    {
      "id": 1,
      "name": "iPhone 12",
      "price": 1200
    },
    {
      "id": 2,
      "name": "Samsung Galaxy S21",
      "price": 1000
    },
    {
      "id": 3,
      "name": "Google Pixel 5",
      "price": 900
    }
  ]
`;
document.getElementById("lesson11").addEventListener("click", () => {
    const orders = JSON.parse(ordersJSON);
    const products = JSON.parse(productsJSON_11);
    function calculateOrderTotal(orderId) {
        const order = orders.find((donHang) => donHang.id === orderId);
        if (!order) {
            return "Không tìm thấy đơn hàng.";
        }
        let sum = 0;
        for (const item of order.items) {
            const product = products.find(
                (sanPham) => sanPham.id === item.productId
            );
            if (product) {
                sum += product.price * item.quantity;
            }
        }
        return sum;
    }
    console.log(calculateOrderTotal(1));
    console.log(calculateOrderTotal(2));
    console.log(calculateOrderTotal(3));
});
// Bài 12
let productsJSON_12 = `
  [
    {
      "id": 1,
      "name": "iPhone 12",
      "price": 1200
    },
    {
      "id": 2,
      "name": "Samsung Galaxy S21",
      "price": 1000
    },
    {
      "id": 3,
      "name": "Google Pixel 5",
      "price": 900
    }
  ]
`;
document.getElementById("lesson12").addEventListener("click", () => {
    let productsJSONParse = JSON.parse(productsJSON_12);
    function deleteProduct(Id) {
        let product = productsJSONParse.filter(
            (products) => products.id !== Id
        );
        return product;
    }
    console.log(deleteProduct(2));
});
// Bài 13
const productsJSON_13 = `
  [
    {
      "id": 1,
      "name": "iPhone 12",
      "quantity": 10
    },
    {
      "id": 2,
      "name": "Samsung Galaxy S21",
      "quantity": 5
    },
    {
      "id": 3,
      "name": "Google Pixel 5",
      "quantity": 8
    }
  ]
`;
document.getElementById("lesson13").addEventListener("click", () => {
    let productsJSONParse = JSON.parse(productsJSON_13);
    let sum = productsJSONParse.reduce(function (accumulator, currentValue) {
        return accumulator + currentValue.quantity;
    }, 0);
    console.log(sum);
});
