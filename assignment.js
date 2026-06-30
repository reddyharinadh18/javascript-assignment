// =====================================
// Task 1: Employee Salary
// =====================================

function calculateYearlySalary(monthlySalary) {
    return monthlySalary * 12;
}

console.log("Task 1");
console.log("Yearly Salary : ₹" + calculateYearlySalary(45000));


// =====================================
// Task 2: Student Pass or Fail
// =====================================

function checkResult(marks) {
    if (marks >= 35) {
        return "Pass";
    } else {
        return "Fail";
    }
}

console.log("\nTask 2");
console.log("Student Result :", checkResult(72));


// =====================================
// Task 3: Food Bill
// =====================================

function calculateFoodBill(price, quantity) {
    return price * quantity;
}

console.log("\nTask 3");
console.log("Total Bill : ₹" + calculateFoodBill(180, 3));


// =====================================
// Task 4: Welcome Employee
// =====================================

function welcomeEmployee(name, department) {
    console.log("\nTask 4");
    console.log("Welcome", name);
    console.log("Department :", department);
}

welcomeEmployee("Naveen", "Development");


// =====================================
// Task 5: Shopping Discount
// =====================================

function finalAmount(price, discount) {
    return price - discount;
}

console.log("\nTask 5");
console.log("Final Amount : ₹" + finalAmount(5000, 500));

// =====================================
// Task 6: Company Login (Callback Function)
// =====================================

function loadingDashboard() {
    console.log("Loading Dashboard...");
}

function companyLogin(callback) {
    console.log("\nTask 6");
    console.log("Login Successful");
    callback();
}

companyLogin(loadingDashboard);


// =====================================
// Task 7: Food Delivery (Higher Order Function)
// =====================================

function orderReceived() {
    console.log("Order Received");
}

function preparingFood() {
    console.log("Preparing Food");
}

function outForDelivery() {
    console.log("Out for Delivery");
}

function delivered() {
    console.log("Delivered");
}

function foodDelivery(step1, step2, step3, step4) {
    console.log("\nTask 7");
    step1();
    step2();
    step3();
    step4();
}

foodDelivery(
    orderReceived,
    preparingFood,
    outForDelivery,
    delivered
);


// =====================================
// Task 8: Lucky Draw (Generator Function)
// =====================================

function* luckyDraw() {
    yield "10%";
    yield "20%";
    yield "50%";
    yield "Better Luck Next Time";
}

console.log("\nTask 8");

const coupons = luckyDraw();

console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);


// =====================================
// Task 9: Employee Bonus (Currying)
// =====================================

function bonus(salary) {
    return function (extraBonus) {
        return salary + extraBonus;
    };
}

console.log("\nTask 9");
console.log("Total Salary :", bonus(50000)(5000));

// =====================================
// Task 10: Merge Employee Details
// =====================================

const employeePersonal = {
    name: "Naveen",
    age: 25
};

const employeeOffice = {
    employeeId: 101,
    department: "Development"
};

const employeeDetails = { ...employeePersonal, ...employeeOffice };

console.log("\nTask 10");
console.log(employeeDetails);


// =====================================
// Task 11: Shopping Cart
// =====================================

const cart1 = ["Mobile", "Laptop"];
const cart2 = ["Headphone", "Smart Watch"];

const shoppingCart = [...cart1, ...cart2];

console.log("\nTask 11");
console.log(shoppingCart);


// =====================================
// Task 12: Student Marks (Rest Operator)
// =====================================

function student(name, ...marks) {

    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const average = total / marks.length;

    console.log("\nTask 12");
    console.log("Student :", name);
    console.log("Total Marks :", total);
    console.log("Average :", average);
}

student("Naveen", 90, 85, 88, 95);


// =====================================
// Task 13: Product Details (Object Destructuring)
// =====================================

const product = {
    name: "Laptop",
    price: 65000,
    brand: "Dell",
    stock: 20
};

const { name, price } = product;

console.log("\nTask 13");
console.log("Name :", name);
console.log("Price :", price);


// =====================================
// Task 14: Customer Details (Array Destructuring)
// =====================================

const customer = [101, "Naveen", "Chennai", 9876543210];

const [id, customerName, city] = customer;

console.log("\nTask 14");
console.log("ID :", id);
console.log("Name :", customerName);
console.log("City :", city);


// =====================================
// Task 15: Add Product (push())
// =====================================

const cart = ["Mobile", "Laptop"];

cart.push("Headphone");

console.log("\nTask 15");
console.log(cart);


// =====================================
// Task 16: Remove Last Product (pop())
// =====================================

const products = ["Mobile", "Laptop", "Headphone"];

products.pop();

console.log("\nTask 16");
console.log(products);


// =====================================
// Task 17: Replace Employee (splice())
// =====================================

const employees = ["Rahul", "Arun", "John", "David"];

employees.splice(2, 1, "Naveen");

console.log("\nTask 17");
console.log(employees);


// =====================================
// Task 18: Search Product (includes())
// =====================================

const availableProducts = [
    "Mouse",
    "Keyboard",
    "Monitor",
    "Laptop"
];

console.log("\nTask 18");
console.log("Laptop Available :", availableProducts.includes("Laptop"));


// =====================================
// Task 19: Employee Ranking (sort())
// =====================================

const salaries = [25000, 45000, 30000, 70000];

salaries.sort((a, b) => a - b);

console.log("\nTask 19");
console.log(salaries);


// =====================================
// Task 20: Reverse Chat Messages (reverse())
// =====================================

const messages = [
    "Hi",
    "Hello",
    "How are you?",
    "Good Morning"
];

messages.reverse();

console.log("\nTask 20");
console.log(messages);

// =====================================
// Bonus Project: Employee Management System
// =====================================

console.log("\n=====================================");
console.log("Bonus Project : Employee Management System");
console.log("=====================================");

let employeeList = [
    {
        id: 101,
        name: "Naveen",
        department: "Development",
        salary: 50000
    },
    {
        id: 102,
        name: "Rahul",
        department: "Testing",
        salary: 45000
    },
    {
        id: 103,
        name: "Arun",
        department: "HR",
        salary: 40000
    }
];

// Add Employee
function addEmployee(employee) {
    employeeList.push(employee);
    console.log("\nEmployee Added Successfully");
}

// View Employees
function viewEmployees() {
    console.log("\nEmployee List");
    console.table(employeeList);
}

// Search Employee by ID
function searchEmployeeById(id) {
    const employee = employeeList.find(emp => emp.id === id);

    if (employee) {
        console.log("\nEmployee Found");
        console.log(employee);
    } else {
        console.log("\nEmployee Not Found");
    }
}

// Calculate Salary + Bonus
function calculateSalaryBonus(id, bonus) {
    const employee = employeeList.find(emp => emp.id === id);

    if (employee) {
        console.log("\nSalary Details");
        console.log("Employee :", employee.name);
        console.log("Salary :", employee.salary);
        console.log("Bonus :", bonus);
        console.log("Total Salary :", employee.salary + bonus);
    } else {
        console.log("\nEmployee Not Found");
    }
}

// Remove Employee
function removeEmployee(id) {
    const index = employeeList.findIndex(emp => emp.id === id);

    if (index !== -1) {
        employeeList.splice(index, 1);
        console.log("\nEmployee Removed Successfully");
    } else {
        console.log("\nEmployee Not Found");
    }
}

// Sort Employees by Salary
function sortEmployeesBySalary() {
    employeeList.sort((a, b) => a.salary - b.salary);

    console.log("\nEmployees Sorted By Salary");
    console.table(employeeList);
}

// Find Employee by Name
function findEmployeeByName(name) {
    const employee = employeeList.find(
        emp => emp.name.toLowerCase() === name.toLowerCase()
    );

    if (employee) {
        console.log("\nEmployee Found");
        console.log(employee);
    } else {
        console.log("\nEmployee Not Found");
    }
}

// Display Employee Details using Destructuring
function displayEmployeeDetails(id) {
    const employee = employeeList.find(emp => emp.id === id);

    if (employee) {

        const { name, department, salary } = employee;

        console.log("\nEmployee Details");
        console.log("Name :", name);
        console.log("Department :", department);
        console.log("Salary :", salary);

    } else {
        console.log("\nEmployee Not Found");
    }
}

// =====================================
// Function Calls
// =====================================

viewEmployees();

addEmployee({
    id: 104,
    name: "John",
    department: "Support",
    salary: 38000
});

viewEmployees();

searchEmployeeById(102);

calculateSalaryBonus(101, 5000);

removeEmployee(103);

viewEmployees();

sortEmployeesBySalary();

findEmployeeByName("John");

displayEmployeeDetails(101);