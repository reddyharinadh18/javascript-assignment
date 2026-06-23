// =====================================
// Task 1: Employee Information System
// =====================================

let employeeName = prompt("Task 1 - Enter Employee Name:");
let employeeAge = Number(prompt("Task 1 - Enter Employee Age:"));
let employeeDepartment = prompt("Task 1 - Enter Employee Department:");
let employeeSalary = Number(prompt("Task 1 - Enter Employee Salary:"));

let employee = {
    name: employeeName,
    age: employeeAge,
    department: employeeDepartment,
    salary: employeeSalary
};

console.log("===== Task 1: Employee Details =====");
console.log("Name:", employee.name);
console.log("Age:", employee.age);
console.log("Department:", employee.department);
console.log("Salary:", employee.salary);

if (employee.salary > 30000) {
    console.log("Eligible for Bonus");
} else {
    console.log("Not Eligible");
}


// =====================================
// Task 2: Supermarket Billing
// =====================================

let productName = prompt("Task 2 - Enter Product Name:");
let productPrice = Number(prompt("Task 2 - Enter Product Price:"));
let quantity = Number(prompt("Task 2 - Enter Quantity:"));

let totalBill = productPrice * quantity;
let finalAmount = totalBill;

if (totalBill > 5000) {
    finalAmount = totalBill - (totalBill * 0.10);
}

console.log("===== Task 2: Supermarket Billing =====");
console.log("Product:", productName);
console.log("Total Bill:", totalBill);
console.log("Final Amount:", finalAmount);


// =====================================
// Task 3: Student Result Portal
// =====================================

let studentName = prompt("Task 3 - Enter Student Name:");
let marks = Number(prompt("Task 3 - Enter Marks:"));

console.log("===== Task 3: Student Result =====");

if (marks >= 90) {
    console.log(studentName + " - Grade A");
} else if (marks >= 75) {
    console.log(studentName + " - Grade B");
} else if (marks >= 50) {
    console.log(studentName + " - Grade C");
} else {
    console.log(studentName + " - Fail");
}


// =====================================
// Task 4: Bank ATM Eligibility
// =====================================

let userName = prompt("Task 4 - Enter User Name:");
let accountBalance = Number(prompt("Task 4 - Enter Account Balance:"));
let withdrawalAmount = Number(prompt("Task 4 - Enter Withdrawal Amount:"));

console.log("===== Task 4: ATM Transaction =====");

if (withdrawalAmount <= accountBalance) {
    console.log("Transaction Successful");
} else {
    console.log("Insufficient Balance");
}


// =====================================
// Task 5: Login Validation
// =====================================

let storedUsername = "admin";
let storedPassword = "12345";

let loginUsername = prompt("Task 5 - Enter Username:");
let loginPassword = prompt("Task 5 - Enter Password:");

console.log("===== Task 5: Login Validation =====");

if (loginUsername === storedUsername && loginPassword === storedPassword) {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}


// =====================================
// Task 6: Online Food Order
// =====================================

let foodItems = [
    "Pizza",
    "Burger",
    "Biryani",
    "Pasta",
    "Dosa",
    "Noodles",
    "Sandwich",
    "Ice Cream"
];

console.log("===== Task 6: Online Food Order =====");
console.log("First Item:", foodItems[0]);
console.log("Last Item:", foodItems[foodItems.length - 1]);
console.log("Total Items:", foodItems.length);

for (let item of foodItems) {
    console.log(item);
}


// =====================================
// Task 7: Company Employee Directory
// =====================================

let employeeDetails = {
    name: "Anuja",
    age: 26,
    department: "IT",
    salary: 45000,
    experience: "3 Years"
};

console.log("===== Task 7: Employee Directory =====");

for (let key in employeeDetails) {
    console.log(key + " : " + employeeDetails[key]);
}


// =====================================
// Task 8: Traffic Signal System
// =====================================

let signalColor = prompt("Task 8 - Enter Signal Color:");

console.log("===== Task 8: Traffic Signal =====");

switch (signalColor.toLowerCase()) {
    case "red":
        console.log("Stop");
        break;

    case "yellow":
        console.log("Ready");
        break;

    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}


// =====================================
// Task 9: Age Category Checker
// =====================================

let age = Number(prompt("Task 9 - Enter Age:"));

console.log("===== Task 9: Age Category =====");

if (age <= 12) {
    console.log("Child");
} else if (age <= 19) {
    console.log("Teenager");
} else if (age <= 59) {
    console.log("Adult");
} else {
    console.log("Senior Citizen");
}


// =====================================
// Task 10: Employee Attendance
// =====================================

let empName = prompt("Task 10 - Enter Employee Name:");
let attendance = prompt("Task 10 - Enter Attendance (Present/Absent):");

console.log("===== Task 10: Employee Attendance =====");
console.log("Welcome " + empName);

console.log(
    attendance.toLowerCase() === "present"
        ? "Attendance: Present"
        : "Attendance: Absent"
);