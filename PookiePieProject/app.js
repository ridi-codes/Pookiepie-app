// ===== PookiePie Simple Database App =====
const readline = require("readline");
const fs = require("fs");

// Load existing data or create empty arrays
let customers = [];
let products = [];

if (fs.existsSync("customers.json")) customers = JSON.parse(fs.readFileSync("customers.json"));
if (fs.existsSync("products.json")) products = JSON.parse(fs.readFileSync("products.json"));

// Setup readline interface
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// Function to save data
function saveData() {
    fs.writeFileSync("customers.json", JSON.stringify(customers));
    fs.writeFileSync("products.json", JSON.stringify(products));
}

// Add Customer
function addCustomer() {
    rl.question("Enter Customer Name: ", (name) => {
        rl.question("Enter Customer Email: ", (email) => {
            rl.question("Enter Customer Phone: ", (phone) => {
                customers.push({ id: customers.length + 1, name, email, phone });
                saveData();
                console.log("Customer added!\n");
                showMenu();
            });
        });
    });
}

// View Customers
function viewCustomers() {
    console.log("\n--- Customer List ---");
    if (customers.length === 0) console.log("No customers found.");
    else customers.forEach(c => console.log(c.id + ". " + c.name + " - " + c.email + " - " + c.phone));
    console.log("-------------------\n");
    showMenu();
}

// Delete Customer
function deleteCustomer() {
    if (customers.length === 0) {
        console.log("No customers to delete.\n");
        showMenu();
        return;
    }
    customers.forEach(c => console.log(c.id + ". " + c.name));
    rl.question("Enter Customer ID to delete: ", (id) => {
        const index = customers.findIndex(c => c.id == id);
        if (index !== -1) {
            customers.splice(index, 1);
            saveData();
            console.log("Customer deleted!\n");
        } else console.log("Customer not found.\n");
        showMenu();
    });
}

// Add Product
function addProduct() {
    rl.question("Enter Product Name: ", (name) => {
        rl.question("Enter Product Category: ", (category) => {
            rl.question("Enter Product Price: ", (price) => {
                products.push({ id: products.length + 1, name, category, price });
                saveData();
                console.log("Product added!\n");
                showMenu();
            });
        });
    });
}

// View Products
function viewProducts() {
    console.log("\n--- Product List ---");
    if (products.length === 0) console.log("No products found.");
    else products.forEach(p => console.log(p.id + ". " + p.name + " - " + p.category + " - $" + p.price));
    console.log("------------------\n");
    showMenu();
}

// Delete Product
function deleteProduct() {
    if (products.length === 0) {
        console.log("No products to delete.\n");
        showMenu();
        return;
    }
    products.forEach(p => console.log(p.id + ". " + p.name));
    rl.question("Enter Product ID to delete: ", (id) => {
        const index = products.findIndex(p => p.id == id);
        if (index !== -1) {
            products.splice(index, 1);
            saveData();
            console.log("Product deleted!\n");
        } else console.log("Product not found.\n");
        showMenu();
    });
}

// Menu
function showMenu() {
    console.log("===== PookiePie Database =====");
    console.log("1. Add Customer");
    console.log("2. View Customers");
    console.log("3. Delete Customer");
    console.log("4. Add Product");
    console.log("5. View Products");
    console.log("6. Delete Product");
    console.log("7. Exit");

    rl.question("Choose an option: ", (choice) => {
        if (choice == "1") addCustomer();
        else if (choice == "2") viewCustomers();
        else if (choice == "3") deleteCustomer();
        else if (choice == "4") addProduct();
        else if (choice == "5") viewProducts();
        else if (choice == "6") deleteProduct();
        else rl.close();
    });
}

// Start the program
showMenu();

