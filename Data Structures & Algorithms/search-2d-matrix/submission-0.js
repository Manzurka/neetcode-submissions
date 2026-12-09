class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        const ROWS = matrix.length;
        const COLS = matrix[0].length;
        let top = 0;
        let bottom = ROWS - 1;
        while (top <= bottom) {
            const row = Math.floor((top + bottom) / 2);
            if (target > matrix[row][COLS - 1]) {
                top = row + 1; // going down
            } else if (target < matrix[row][0]) {
                bottom = row - 1; // going up
            } else {
                break;
            }
        }

        if (!(top <= bottom)) { // value was not found
            return false;
        }
        const row = Math.floor((top + bottom) / 2);
        let l = 0;
        let r = COLS - 1; // row.length -1
        let array = matrix[row];
        while (l <= r) {
            const m = Math.floor((l + r) / 2);
            if (target > array[m]) {
                l = m + 1;
            } else if (target < array[m]) {
                r = m - 1;
            } else { // target === array[m]
                return true;
            }
        }
        return false;
    }
}
