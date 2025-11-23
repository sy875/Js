// https://www.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1

// APPROACH:-
// -> Take two pointer i and j where i is for arr1 and j is for arr2 and traverse
// -> While travsersing 3 cases arises
//     -> arr1[ i ] == arr2[ j ]
//         Here we found a common element, so insert only one element in the union.
//         Let’s insert arr[i] in union and whenever we insert element we increment pointer while pointer is not equal to the inserted element
//     -> arr1[i]<arr2[j]
//         Here insert arr[i]
//     -> arr1[i]>arr2[j]
//         Here insert arr2[j]
// -> Now check if elements of any array is left to traverse then traverse that array
// */

/**
 * @param {number[]} a
 * @param {number[]} b
 * @returns {number[]}
 */
class Solution {
  findUnion(a, b) {
    // code here
    let alen = a.length;
    let blen = b.length;
    let ans = [];
    let i = 0,
      j = 0;
    while (i < alen && j < blen) {
      if (a[i] <= b[j]) {
        if (ans.length == 0 || ans[ans.length - 1] != a[i]) {
          ans.push(a[i]);
        }
        i++;
      } else {
        if (ans.length == 0 || ans[ans.length - 1] != b[j]) {
          ans.push(b[j]);
        }
        j++;
      }
      //   console.log(i,j,alen,blen)
    }

    while (i < alen) {
      if (ans.length == 0 || ans[ans.length - 1] != a[i]) {
        ans.push(a[i]);
      }
      i++;
    }
    while (j < blen) {
      if (ans.length == 0 || ans[ans.length - 1] != b[j]) {
        ans.push(b[j]);
      }
      j++;
    }

    return ans;
  }
}
