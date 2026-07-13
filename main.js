var name = "ali";
let age = 24;
const gender = 1;
let isActive = true;
let data = null;
// console.log(typeof name);

function greeting(who) {
  /* console.log("hey  " + who);
   */
  return `hello ${who}`;
}

// console.log(greeting(name));

const grt = (name) => "hello " + name;

const grt2 = (name, gender) => {
  let msg = "";

  if (!gender) {
    return "pls input gender";
  }

  // condition ? true  : false

  gender == "male"
    ? (msg = "hello mr ")
    : gender == "female"
      ? (msg = "hello miss ")
      : (msg = "hello ");

  if (!name) {
    return "pls input name";
  }
  return msg + name;
};

let msg = grt2("zahra", "female");
console.log(msg);
