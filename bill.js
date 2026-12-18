// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends; 
const share = (bill - leftover) / friends;
const canPay = share <= wallet;

// work out each share here
console.log("totalBill:", bill);
console.log("frineds:", friends);
console.log("each person pays:", share);
console.log("Leftover:", leftover);
console.log("Can everyone pay?", canPay);

const isEven = friends % 2;

console.log("Friends are even:", isEven);
console.log(friends % 2 === 0);
console.log(bill === 87);
console.log(bill === "87");

console.log(wallet >= share);
console.log(wallet >= share && bill > 0);
console.log(wallet >= 21 || bill > 0);