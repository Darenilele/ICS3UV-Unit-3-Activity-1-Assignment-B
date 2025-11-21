/**
 * @author Daren Ileleji
 * @version 1.0.3
 * @date 2025-11-21
 * @fileoverview This program will display the restuarnt bill
 */

package main

import "fmt"

func main() {
	// INPUT (Displaying Constants)
	const TOTAL_COST float64 = 315.99
	const NUM_PEOPLE float64 = 5.0

	const TAX float64 = 0.13 
	const TIP float64 = 0.15 

	// PROCESSING (Displaying Calculations) 
	// This is from adding 1 + 0.13 and 0.15 to get base price
	original_cost := TOTAL_COST / 1.28
	
	subtotal := original_cost
	total_cost_per_person := TOTAL_COST / NUM_PEOPLE
	tax_amount := original_cost * TAX
	tip_amount := original_cost * TIP

	// OUTPUT (Showcasing Calculations)
	fmt.Println("Subtotal cost = ", subtotal)
	fmt.Println("Tax amount = ", tax_amount)
	fmt.Println("Tip amount = ", tip_amount)
	fmt.Println("Total cost = ", TOTAL_COST) 
	fmt.Println("Total cost per person = ", total_cost_per_person)
	
	fmt.Println("\nDone.")
}