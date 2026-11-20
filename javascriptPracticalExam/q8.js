// const a = 10;
// const b = 20;
// const c = 30;

function largestNumber(a, b, c) {
  if (a > b && a > c) {
    return a;
  } else if (b > a && b > c) {
    return b;
  } else {
    return c;
  }
}

console.log(largestNumber(20,60,80))