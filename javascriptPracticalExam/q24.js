const employee = {
  name: "Rakesh",
  age: 32,
  dept: "Sales",
  salary: "5lpa",
};

for (const key in employee) {
  console.log(`${key}: ${employee[key]}`);
}
