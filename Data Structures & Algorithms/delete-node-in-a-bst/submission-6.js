// root : val | left | right
class Solution {
    //@ts-ignore

    getMinValue(root) {
        while (root && root.left) {
            root = root.left;
        }
        return root.val;
    }

    // val | left | right -- delete-Node
    //@ts-ignore
    deleteNode(root, key) {
        if (!root) {
            return null;
        }
        if (root.val < key) {
            root.right = this.deleteNode(root.right, key);
        } else if (root.val > key) {
            root.left = this.deleteNode(root.left, key);
        } else {
            // case 0 -
            if (!root.right && !root.left) {
                return null;
            }

            // case 0 b-
            if (root.right && !root.left) {
                return root.right;
            }

            if (!root.right && root.left) {
                return root.left;
            }

            // case 1 : removing a root node now
            const minVal = this.getMinValue(root.right);
            root.val = minVal;
            root.right=this.deleteNode(root.right, minVal);
        }
        return root;
    }
}
