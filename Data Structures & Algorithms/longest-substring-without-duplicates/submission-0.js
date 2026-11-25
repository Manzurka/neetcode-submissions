class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l = 0; // left pointer
        let result = 0;
        let subSt = new Set(); // track substring
        for (let r = 0; r < s.length; r++) { // move the right pointer
            while (subSt.has(s[r])) { // if substring has the current character
                subSt.delete(s[l]); // delete this character
                l++; // move the left pointer
            }
            subSt.add(s[r]) // add the current character to substring
            result = Math.max(result, r - l + 1); // track the length of longest substring
        }
        console.log(subSt);
        return result;
    }
}
