function trafficSingalSystem(color) {
  color = color.toLowerCase();
  switch (true) {
    case color === "red":
      return "Stop!🛑";
      break;

    case color === "yellow":
      return "Get Ready!🟡";
      break;

    case color === "green":
      return "Go!🟢";
      break;

    default:
      return "Invalid Signal";
      break;
  }
}
console.log(trafficSingalSystem("yellow"));
