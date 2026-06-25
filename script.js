// Task 1:Employee Management System
Requirements
    let employees = [
    {
        name: "Naveen",
        id: 101,
        salary: 30000
    },
    {
        name: "John",
        id: 102,
        salary: 60000
    }
];

for (let emp of employees) {

    console.log("Name:", emp.name);
    console.log("ID:", emp.id);
    console.log("Salary:", emp.salary);
    console.log("Task 2: Student Result Portal");

    if (emp.salary > 50000) {
        console.log("Employee Eligible For Bonus");
    } else {
        console.log("Employee Not Eligible For Bonus");
    }
}

// Task 2: Student Result Portal

let mark1 = Number(prompt("Enter Mark 1"));
let mark2 = Number(prompt("Enter Mark 2"));
let mark3 = Number(prompt("Enter Mark 3"));

let total = mark1 + mark2 + mark3;
let percentage = total / 3;

let grade;

if (percentage >= 90) {
    grade = "A+";
} 
else if (percentage >= 80) {
    grade = "A";
} 
else if (percentage >= 70) {
    grade = "B";
} 
else if (percentage >= 60) {
    grade = "C";
} 
else {
    grade = "Fail";
}

console.log("Task 2: Student Result Portal");
console.log("Total Marks:", total);
console.log("Percentage:", percentage + "%");
console.log("Grade:", grade);

// Task 3: E-Commerce Cart

let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 1000 },
    { name: "Keyboard", price: 2000 }
];

function calculateBill() {

    let total = 0;

    for (let product of products) {
        total += product.price;
    }

    let discount = 0;

    if (total > 5000) {
        discount = total * 0.10;
    }

    let finalAmount = total - discount;

    console.log("----- Task 3: E-Commerce Cart -----");
    console.log("Total Bill: ₹" + total);
    console.log("Discount: ₹" + discount);
    console.log("Final Amount: ₹" + finalAmount);
}

calculateBill();

// Task 4: Login Authentication

let username = "admin";
let password = "12345";

let result = (username === "admin" && password === "12345")
    ? "Login Success"
    : "Invalid Credentials";

console.log("----- Task 4: Login Authentication -----");
console.log(result);

// Task 5: Traffic Signal System

let signal = "Red";

switch (signal) {
    case "Red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("Ready");
        break;

    case "Green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}

// Task 6: ATM Withdrawal System

let balance = Number(prompt("Enter Account Balance"));
let withdrawalAmount = Number(prompt("Enter Withdrawal Amount"));

if (withdrawalAmount <= balance) {
    console.log("Withdrawal Successful");
    console.log("Remaining Balance: ₹" + (balance - withdrawalAmount));
} else {
    console.log("Insufficient Balance");
}

// Task 7: Online Food Order

function prepareFood(callback) {
    console.log("Order Received");

    callback();
}

function deliverFood() {
    console.log("Food Preparing");
    console.log("Food Delivered");
}

prepareFood(deliverFood);

// Task 8: Cashback Generator

function* cashbackOffers() {
    yield "10% Cashback";
    yield "20% Cashback";
    yield "50% Cashback";
    yield "Better Luck Next Time";
}

let offer = cashbackOffers();

console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);

// Task 9: Hospital Patient Check

let age = Number(prompt("Enter Age"));
let weight = Number(prompt("Enter Weight"));

if (age > 18) {

    if (weight > 50) {
        console.log("Eligible For Treatment");
    } else {
        console.log("Not Eligible");
    }

} else {
    console.log("Not Eligible");
}
