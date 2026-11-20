const ageCalculation = (enterBirthYear) => {
  const birthYear = enterBirthYear;
  const currentAge = Number(new Date().getFullYear()) - birthYear;
  return currentAge;
};

console.log("Your current approx age:",ageCalculation(2000));
