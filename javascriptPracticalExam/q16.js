const students = [
  "Aarav",
  "Ananya",
  "Rohan",
  "Priya",
  "Vikram",
  "Sneha",
  "Arjun",
  "Kavita",
  "Aditya",
  "Neha",
  "Siddharth",
  "Pooja",
  "Karan",
  "Divya",
  "Rahul",
  "Meera",
  "Nikhil",
  "Ritu",
  "Varun",
  "Swati",
  "Manish",
  "Shruti",
  "Harsh",
  "Anjali",
  "Deepak",
  "Nandini",
  "Pranav",
  "Tanvi",
  "Yash",
  "Ishita",
  "Abhishek",
  "Komal",
  "Gaurav",
  "Simran",
  "Suresh",
  "Preeti",
  "Rajesh",
  "Pallavi",
  "Tushar",
  "Akanksha",
];

function searchStudent(name) {
  let nameOfUpper = name.slice(0, 1).toUpperCase() + name.slice(1);
  console.log(nameOfUpper);
  const studentName = students.includes(nameOfUpper)
    ? `${nameOfUpper}`
    : "Stuedent does not exist";
  return studentName;
}

console.log(searchStudent("Sudipta"));
