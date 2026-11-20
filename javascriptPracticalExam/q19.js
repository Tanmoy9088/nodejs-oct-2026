const products = [
  {
    productId: "1",
    productName: "Puma shoes",
    price: "1500",
    stock: "8",
  },
  {
    productId: "1",
    productName: "Asus vivobook s15 oled",
    price: "70000",
    stock: "15",
  },
  {
    productId: "3",
    productName: "soft drinks",
    price: "150",
    stock: "122",
  },
  {
    productId: "4",
    productName: "Snitch shirt",
    price: "999",
    stock: "22",
  },
  {
    productId: "5",
    productName: "Kreo Keyboard",
    price: "1800",
    stock: "42",
  },
];

const expensiveProducts = products.filter((product) => product.price > 1000);
console.log("expensiveProducts", expensiveProducts);
