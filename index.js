import input from "analiza-sync";
import {stockMarket} from "./data.js"

function searchStock(identifier) {
    let result = []
    stockMarket.stocks.forEach ((i) => {
        if (i.id === identifier || i.name === identifier) {
            result.push(i)
        }})
        if (result.length === 0) {
            console.log('No matches');
        }
        return result
    }

    function filterStocksByPrice(givenPrice, above) {

        if (typeof(givenPrice) !== 'number') {
            return 'Invalid input 1'}

            let result = []
         
            if (above === true) {
                stockMarket.stocks.forEach ((i) => {
                    if (i.currentPrice > givenPrice) {
                        result.push(i)
                    }})}
         else if (above === false) {
            stockMarket.stocks.forEach ((i) => {
                    if (i.currentPrice < givenPrice) {
                        result.push(i)
                    }})}
            else {return 'Invalid input 2'}

     if (result.length === 0) {
            console.log('No matches')}

    return result
}

