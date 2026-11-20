function primeNumChecker(number) {
  if (number<=1) {
    return `Not a Prime number: ${number}`;
  }
  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      return `Not a prime number: ${number}`;
    }
  }

  return `Prime number: ${number}`;
}

console.log(primeNumChecker(37));
