/* -------------------------
🍕 Pizza Order Printer 
----------------------------
Make a Node.js app that prints pizza orders to the console.

Check the README.md file for instructions.
------------------------- */

import fs from 'fs/promises';

const command = process.argv[2];
const index = process.argv[3];

async function printPizzaOrders() {
    const data = await fs.readFile("data.json", "utf8")
    const orders = JSON.parse(data);

    if (command === "getAllOrders") {
        orders.forEach(order => console.log(order));
    } else if (command === "getOneOrder") {
        orders[index]
            ? console.log(orders[index])
            : console.log("order not found.Please enter valid number.");
    }
}

printPizzaOrders();