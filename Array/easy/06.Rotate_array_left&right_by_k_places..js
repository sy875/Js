// https://leetcode.com/problems/rotate-array/description/

/*
APPROACH:-
To rotate the array k places to right follow below steps
-> Reverse first n-k elements
-> Reverse last k elements
-> Reverse the entire array

To rotate the array k places to left follow below steps
-> Reverse first k elements
-> Reverse last n-k elements
-> Reverse the entire array
*/


/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotateright = function (nums, k) {
    let n = nums.length
    k = k % n
    reverse(nums, 0, n - 1)
    reverse(nums, 0, k-1)
    reverse(nums, k, n - 1)

};

var rotateleft = function (nums, k) {
    let n = nums.length
    k = k % n
    reverse(nums, 0, k-1)
    reverse(nums, k, n - 1)
    reverse(nums, 0, n - 1)

};

function reverse(nums, left, right) {
    while (left < right) {
        let temp = nums[left]
        nums[left] = nums[right]
        nums[right] = temp
        left++
        right--
    }
}