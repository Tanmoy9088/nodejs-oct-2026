function factorialCals(number) {
    let factorial = 1
  for (let i = 1; i < number + 1; i++) {
    factorial *= i;
  }
  return factorial;
}

console.log(factorialCals(5));
