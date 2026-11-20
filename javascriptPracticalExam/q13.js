function switchCalculator(a,b,operator) {
  switch (true) {
    case operator === "+":
      return a + b;
      break;
    case operator === "-":
      return a - b;
      break;
    case operator === "*":
      return a * b;
      break;
    case operator === "/":
      return a / b;
      break;

    default:
      operator !== "+" &&
        operator !== "-" &&
        operator !== "*" &&
        operator !== "/";
      return "Please enter correct operator";
      break;
  }
}
console.log(switchCalculator(10, 5, "+"))
