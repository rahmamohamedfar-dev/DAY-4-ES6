// task 2
let person = {
  name: "Rahma",
  address: "cairo",
  age: 23
};

let handler = {
  set(target, prop, value) {

    if (prop === "name") {
      if (/^[a-zA-Z]{7}$/.test(value)) {
        target[prop] = value;
      } else {
        throw new Error("Name must be a string of exactly 7 characters");
      }
    }

    else if (prop === "address") {
      if (typeof value === "string") {
        target[prop] = value;
      } else {
        throw new Error("Address must be a string");
      }
    }

    else if (prop === "age") {
      if (typeof value !== "number" || value < 25 || value > 60) {
        throw new Error("Age must be a number between 25 and 60");
      } else {
        target[prop] = value;
      }
    }

    else {
      throw new Error("This property is not allowed");
    }

    return true;
  }
};

let user = new Proxy(person, handler);

user.name = "Rahhmma";
user.address = "Cairo";
user.age = 40;

console.log(user);