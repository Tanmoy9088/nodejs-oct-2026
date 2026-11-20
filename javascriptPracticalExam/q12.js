function monthFinder(monthIndex) {
  switch (true) {
    case monthIndex === 1:
      return "January: 31 days";
      break;
    case monthIndex === 2:
      return "February: 28 days";
      break;
    case monthIndex === 3:
      return "March: 31 days";
      break;
    case monthIndex === 4:
      return "April: 30 days";
      break;
    case monthIndex === 5:
      return "May: 31 days";
      break;
    case monthIndex === 6:
      return "June: 30 days";
      break;
    case monthIndex === 7:
      return "July: 31 days";
      break;
    case monthIndex === 8:
      return "August: 31 days";
      break;
    case monthIndex === 9:
      return "September: 30 days";
      break;
    case monthIndex === 10:
      return "October: 31 days";
      break;
    case monthIndex === 11:
      return "November: 30 days";
      break;
    case monthIndex === 12:
      return "December: 31 days";
      break;
    default:
      return "Invalid input";
      break;
  }
}

console.log(monthFinder(10));
