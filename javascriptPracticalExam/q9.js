function gradeCard(number) {
  switch (true) {
    case number < 35:
      return "fail";
      break;
    case number >= 35 && number < 45:
      return "C";
      break;
    case number >= 45 && number < 55:
      return "B";
      break;
    case number >= 55 && number < 65:
      console.log("B+");
      break;
    case number >= 65 && number < 75:
      return "A";
      break;
    case number >= 75 && number < 85:
      return "A+";
      break;
    case number >= 85 && number < 95:
      return "AA";
      break;
    default:
      return "O";
  }
}

console.log(gradeCard(20));
