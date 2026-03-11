// task 1
// Abstract class
class Polygon {
  constructor(name) {
    if (this.constructor === Polygon) {
      throw new Error("Polygon is an abstract class and cannot be instantiated.");
    }
    this.name = name;
  }
}

// Rectangle
class Rectangle extends Polygon {
  constructor(width, height) {
    super("Rectangle");
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }

  toString() {
    return `Rectangle: width=${this.width}, height=${this.height}, Area=${this.area()}`;
  }

  draw() {
    ctx.beginPath();
    ctx.rect(20, 150, this.width, this.height);
    ctx.stroke();
  }
}

// Square
class Square extends Polygon {
  constructor(side) {
    super("Square");
    this.side = side;
  }

  area() {
    return this.side * this.side;
  }

  toString() {
    return `Square: side=${this.side}, Area=${this.area()}`;
  }

  draw() {
    ctx.beginPath();
    ctx.rect(150, 200, this.side, this.side);
    ctx.stroke();
  }
}

// Circle
class Circle extends Polygon {
  constructor(radius) {
    super("Circle");
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius * this.radius;
  }

  toString() {
    return `Circle: radius=${this.radius}, Area=${this.area().toFixed(2)}`;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(300, 200, this.radius, 0, Math.PI * 2);
    ctx.stroke();
  }
}

// Triangle
class Triangle extends Polygon {
  constructor(width, height) {
    super("Triangle");
    this.width = width;
    this.height = height;
  }

  area() {
    return 0.5 * this.width * this.height;
  }

  toString() {
    return `Triangle: width=${this.width}, height=${this.height}, Area=${this.area()}`;
  }

  draw() {
    ctx.beginPath();
    ctx.moveTo(400, 200);
    ctx.lineTo(400 + this.width, 200);
    ctx.lineTo(400 + this.width / 2, 200 - this.height);
    ctx.closePath();
    ctx.stroke();
  }
}

// Canvas
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

// Create Objects
let rect = new Rectangle(120, 80);
console.log(rect.toString());
rect.draw();

let square = new Square(80);
console.log(square.toString());
square.draw();

let circle = new Circle(40);
console.log(circle.toString());
circle.draw();

let triangle = new Triangle(100, 80);
console.log(triangle.toString());
triangle.draw();