const studentDetails = {
  name: "John Snow",
  rollNumber: 23,
  course: "Mern Stack",
  marks: 75,
};

console.log("StudentDetails:", studentDetails);

const updatedDetails = {
  ...studentDetails,
  marks: 81,
  grade: "A+",
};

console.log("UpdatedDetails:", updatedDetails);
