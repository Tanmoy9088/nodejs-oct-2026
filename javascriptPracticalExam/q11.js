function dayFinder(day) {
  switch (true) {
    case day === 1:
      return "Sunday";
      break;
    case day === 2:
      return "Monday";
      break;
    case day === 3:
      return "Tuesday";
      break;
    case day === 4:
      return "Wednesday";
      break;
    case day === 5:
      return "Thursday";
      break;
    case day === 6:
      return "Friday";
      break;
    case day === 7:
      return "Saturday";
      break;
    default:
      return "Invalid input";
      break;
  }
}

console.log(dayFinder(5));
