const data = {
  name: "Piku",
  address: "KGP",
  hobby: "play online Chess",
};
const jsonStr = JSON.stringify( data);
console.log("JSON String", jsonStr);

const jsonObj = JSON.parse(jsonStr);
console.log("JSON Object:", jsonObj);
