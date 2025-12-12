class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        // Metadata for visualization
        this.x = 0;
        this.y = 0;
    }
}

const TreeAlgorithms = {
    // Cleaner input parsing
    parseInput(str) {
        if (!str) return [];
        return str.trim().split(/\s+/).filter(x => x.length > 0);
    },

    build(type, seq1, seq2) {
        const arr1 = this.parseInput(seq1);
        const arr2 = this.parseInput(seq2);

        if (arr1.length !== arr2.length) {
            throw new Error("Sequences must have the same length");
        }
        if (arr1.length === 0) return null;

        try {
            switch (type) {
                case 'in-pre':
                    return this.buildFromInPre(arr1, arr2);
                case 'in-post':
                    return this.buildFromInPost(arr1, arr2);
                case 'pre-post':
                    return this.buildFromPrePost(arr1, arr2);
                default:
                    throw new Error("Unknown traversal type");
            }
        } catch (e) {
            console.error(e);
            throw new Error("Invalid traversal combination. Unable to construct tree.");
        }
    },

    // Inorder + Preorder
    // arr1: Inorder, arr2: Preorder
    buildFromInPre(inorder, preorder) {
        if (inorder.length === 0 || preorder.length === 0) return null;

        const rootVal = preorder[0];
        const root = new TreeNode(rootVal);

        const rootIndex = inorder.indexOf(rootVal);
        if (rootIndex === -1) throw new Error(`Node ${rootVal} not found in inorder sequence`);

        const leftInorder = inorder.slice(0, rootIndex);
        const rightInorder = inorder.slice(rootIndex + 1);

        // Preorder: Root, Left, Right
        // Left part length matches leftInorder length
        const leftPreorder = preorder.slice(1, 1 + leftInorder.length);
        const rightPreorder = preorder.slice(1 + leftInorder.length);

        root.left = this.buildFromInPre(leftInorder, leftPreorder);
        root.right = this.buildFromInPre(rightInorder, rightPreorder);

        return root;
    },

    // Inorder + Postorder
    // arr1: Inorder, arr2: Postorder
    buildFromInPost(inorder, postorder) {
        if (inorder.length === 0 || postorder.length === 0) return null;

        // Postorder: Left, Right, Root
        const rootVal = postorder[postorder.length - 1];
        const root = new TreeNode(rootVal);

        const rootIndex = inorder.indexOf(rootVal);
        if (rootIndex === -1) throw new Error(`Node ${rootVal} not found in inorder sequence`);

        const leftInorder = inorder.slice(0, rootIndex);
        const rightInorder = inorder.slice(rootIndex + 1);

        // Postorder split based on lengths
        const leftPostorder = postorder.slice(0, leftInorder.length);
        const rightPostorder = postorder.slice(leftInorder.length, postorder.length - 1);

        root.left = this.buildFromInPost(leftInorder, leftPostorder);
        root.right = this.buildFromInPost(rightInorder, rightPostorder);

        return root;
    },

    // Preorder + Postorder
    // arr1: Preorder, arr2: Postorder
    // Note: FBT assumption or left-preference for ambiguity
    buildFromPrePost(preorder, postorder) {
        if (preorder.length === 0) return null;

        const rootVal = preorder[0];
        const root = new TreeNode(rootVal);

        if (preorder.length === 1) return root;

        // preorder[1] is the root of the left subtree (if it exists)
        const leftRootVal = preorder[1];

        // Find leftRootVal in postorder to determine the boundary of left subtree
        // Postorder: [ ...left... ] [ ...right... ] Root
        const leftRootIndexInPost = postorder.indexOf(leftRootVal);

        // Everything up to and including leftRootIndexInPost is the left subtree
        const leftSize = leftRootIndexInPost + 1;

        const leftPre = preorder.slice(1, 1 + leftSize);
        const leftPost = postorder.slice(0, leftSize);

        const rightPre = preorder.slice(1 + leftSize);
        const rightPost = postorder.slice(leftSize, postorder.length - 1);

        root.left = this.buildFromPrePost(leftPre, leftPost);
        root.right = this.buildFromPrePost(rightPre, rightPost);

        return root;
    }
};
