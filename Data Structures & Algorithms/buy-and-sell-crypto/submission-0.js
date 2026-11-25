class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let l = 0, // left pointer
            r = 1; // right pointer
        let maxProfit = 0;
         while (r < prices.length) { // iterate through daily prices moving to the right
            if (prices[l] < prices[r]) { // if the current price is less than next day's price
                let profit = prices[r] - prices[l]; // calc the difference - that is our profit
                maxProfit = Math.max(maxProfit, profit); // save the highest profit so far
            } else {
                l = r; // start the left pointer from where the right pointer was
            }
            r++; // move to the right
        }
        return maxProfit;
    }
}
