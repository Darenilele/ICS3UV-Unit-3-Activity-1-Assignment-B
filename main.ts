/**
 * @author Daren Ileleji
 * @versopn 1.0.0
 * @date 2025-11-20
 * @fileoverview This program will display the restuarnt bill
 */

 // INPUT (Displaying Constants)
const TOTAL_COST: number = 315.99;
const NUM_PEOPLE: number = 5;

const TAX: number = 0.13;
const TIP: number = 0.15;

// PROCESSING (Displaying Calculations)
// This is from adding 1 + 0.13 and 0.15 to get base price
let ORIGINAL_COST = TOTAL_COST / 1.28 

let SUBTOTAL = ORIGINAL_COST
let TOTAL_COST_PER_PERSON = TOTAL_COST / NUM_PEOPLE
let TAX_AMOUNT = ORIGINAL_COST * TAX
let TIP_AMOUNT = ORIGINAL_COST * TIP

// OUTPUT (Showcasing Calculations)
console.log("Subtotal cost = " + SUBTOTAL)
console.log("Tax amount = " + TAX_AMOUNT)
console.log("Tip amount = " + TIP_AMOUNT)
console.log("Total cost = " + TOTAL_COST)
console.log("Total cost per person = " + TOTAL_COST_PER_PERSON)

console.log("\nDone.")