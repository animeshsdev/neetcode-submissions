class Solution {
    //@ts-ignore

    // val | left | right
    insertIntoBST(root, val) {
        if (!root) {
            //@ts-ignore
            return new TreeNode(val);
        }
        if (root.val > val) {
            root.left=this.insertIntoBST(root.left, val);
        } else {
            root.right=this.insertIntoBST(root.right, val);
        }

        return root;
    }
}
