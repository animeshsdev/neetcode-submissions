/**
 * Definition for a binary tree node.
 *     constructor(val = 0, left = null, right = null) {
 */
class Solution {
    //@ts-ignore

    // val | left | right -- delete-Node
    //@ts-ignore

    inputArr = [];

    inorderTraversal(root) {
        if (!root) {
            return [];
        }
        this.inorderTraversal(root.left);
        this.inputArr.push(root.val);
        this.inorderTraversal(root.right);
        return this.inputArr;
    }
}
