class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     * Input: nums = [10,9,1,1,1,2,3,1]

Output: [1,1,1,1,2,3,9,10]

[6 7 10] [6 8 12]
     */
    mergeArrays(leftArr, rightArr) {
        let left = 0;
        let right = 0;
        let res = [];
        while (left < leftArr.length && right < rightArr.length) {
            if (leftArr[left] === rightArr[right]) {
                res.push(leftArr[left]);
                res.push(rightArr[right]);
                left++;
                right++;
            } else if (leftArr[left] < rightArr[right]) {
                res.push(leftArr[left]);
                left++;
            } else {
                res.push(rightArr[right]);
                right++;
            }
        }
        while (left < leftArr.length) {
            res.push(leftArr[left]);
            left++;
        }
        while (right < rightArr.length) {
            res.push(rightArr[right]);
            right++;
        }

        return res;
    }

    sortArray(nums) {
        // merge sort approach
        // breaking condition
        if (nums.length <= 1) {
            return nums;
        }
        let left = 0;
        let right = nums.length;
        let mid = Math.floor(left + (right - left) / 2);
        const leftArr = this.sortArray(nums.slice(left, mid));
        const rightArr = this.sortArray(nums.slice(mid, right));
        return this.mergeArrays(leftArr, rightArr);
    }
}
