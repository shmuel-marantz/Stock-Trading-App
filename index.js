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
