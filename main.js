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

var students = ["ali", "reza", "ahmad"];

// for (let i = 0; i < students.length; i++) {
//   console.log(greeting(students[i]));
// }

// students.forEach((item) => console.log(greeting(item)));

data = {
  fname: "ali",
  lname: "alavi",
  age: 24,
  email: "alialavi@gmail.com",
  sayhello: (name) => `hello ${name} I am ${data.fname} ${data.lname}`,
};

console.log(data.fname);
console.log(data.email);
console.log(data.sayhello("reza"));

var djangoClass = {
  master: "mrcod3r",
  count: 5,
  address: "sdfs",
  students: [
    {
      fullname: "latifi",
    },
    {
      fullname: "hoseini",
    },
    {
      fullname: "noori",
    },
  ],
};

// console.log(djangoClass.students[1].fullname);

document.addEventListener("DOMContentLoaded", () => {
  var paragraph = document.querySelectorAll("p");
  // console.log(paragraph);
  paragraph.forEach((p) => {
    p.innerText = "some do";
    // console.log(p);
  });

  // for form
  document
    .querySelector("form")
    .addEventListener("submit", () => alert("tnx for submiting"));
});

var h1 = document.createElement("h1");
h1.innerText = "This Is Heading";
document.body.prepend(h1);

// h1.addEventListener("mouseover", () => console.log("mouse over ..."));

document.querySelector("#changeTheme").addEventListener("click", () => {
  var el = document.querySelector("html");
  var th = el.getAttribute("isDark");
  th == 0 ? el.setAttribute("isDark", 1) : el.setAttribute("isDark", 0);
});
