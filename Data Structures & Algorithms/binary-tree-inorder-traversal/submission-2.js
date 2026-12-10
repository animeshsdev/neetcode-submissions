/**
 * Definition for
 *     constructor(val = 0, left = null, right = null) {
 */
class Solution {
    // val | left | right -- delete-Node
    //@ts-ignore

    inorderTraversal(root) {
        if (!root) {
            return [];
        }
        //@ts-ignore
        let res = [];
        let stack = [];
        let curr = root;
        while (curr || stack.length > 0) {
            while (curr) {
                stack.push(curr);
                curr = curr.left;
            }
            curr = stack.pop();
            res.push(curr.val);
            curr = curr.right;
        }
        return res;
    }
}
