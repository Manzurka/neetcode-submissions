class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) { // k - num of replacements
        let l = 0; // pointer to mark the beginning of the window
        let hashmap = new Map(); // use hashmap to track the frequency of unique characters
        let maxFreq = 0; // highest character frequency in the current window
        let result = 0;
        for (let r = 0; r < s.length; r++) { // the pointer to mark the end of window
            hashmap.set(s[r], (hashmap.get(s[r]) || 0) + 1); //+another occurance, ex. { X: 2, Y: 2 }, { A: 3, B: 3 }
            maxFreq = Math.max(maxFreq, hashmap.get(s[r])); // highest frequency char
            while(r - l + 1 - maxFreq > k){ // - If replacements needed are greater than 2 → window is invalid, so shrink it by moving left.
                hashmap.set(s[l], hashmap.get(s[l]) - 1); // - If replacements needed are 2 or fewer → window is valid.
                l++;
            }
            // Update longest valid substring
            result = Math.max(result, r - l + 1);
        }
        return result;
    }
}
