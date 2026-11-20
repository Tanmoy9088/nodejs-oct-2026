const numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

let total = 0;
for (const num of numbers) {
  total += num;
  //   console.log(total);
}
console.log(total);

const noOfElement = numbers.length;

const average = total / noOfElement;

console.log(average);

const largestNumber = Math.max(...numbers);
console.log(largestNumber);

const smallestNumber = Math.min(...numbers);
console.log(smallestNumber);
