// q1 Student Information

const studentData = {
  name: "Tanmoy Das",
  age: 26,
  courseName: "Mern Stack Elite",
  marks: { mathematics: 70, geography: 85, english: 91 },
  totalMarks: function () {
    let total = 0;

    for (const [key, value] of Object.entries(this.marks)) {
      total += value;
    }

    return total;
  },
  averageMarks: function () {
    const totalMarks = this.totalMarks();
    const noOfSub = Object.keys(this.marks).length;
    const average = totalMarks / noOfSub;
    return average;
  },
};

console.log("TotalMarks:", studentData.totalMarks());

console.log("AverageMarks:", studentData.averageMarks());
