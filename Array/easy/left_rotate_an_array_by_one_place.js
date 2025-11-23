// APPROACH:-
// -> By observing we can the ans is the arr where arr[i] = arr[i+1] and at last place we will have arr[0]
// -> Before traversing store the arr[0] in temp and then traverse the array and make arr[i] = arr[i+1]
// -> Make arr[n-1] = arr[0], where n is the size of the array
// */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function (nums) {
  let temp = nums[0];
  for (let i = 0; i < nums.length - 1; i++) {
    nums[i] = nums[i + 1];
  }
  nums[nums.length - 1] = temp;
};

