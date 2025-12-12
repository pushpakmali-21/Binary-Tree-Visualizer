// Imports removed for local file compatibility
// TreeAlgorithms and TreeRenderer are available globally

// DOM Elements
const typeSelect = document.getElementById('traversal-type');
const label1 = document.getElementById('label-1');
const input1 = document.getElementById('input-1');
const label2 = document.getElementById('label-2');
const input2 = document.getElementById('input-2');
const generateBtn = document.getElementById('generate-btn');
const errorMsg = document.getElementById('error-msg');

// Configuration for placeholders and labels
const config = {
    'in-pre': {
        label1: 'Inorder Sequence',
        label2: 'Preorder Sequence',
        placeholder1: 'e.g. 4 2 5 1 6 3 7',
        placeholder2: 'e.g. 1 2 4 5 3 6 7'
    },
    'in-post': {
        label1: 'Inorder Sequence',
        label2: 'Postorder Sequence',
        placeholder1: 'e.g. 4 2 5 1 6 3 7',
        placeholder2: 'e.g. 4 5 2 6 7 3 1'
    },
    'pre-post': {
        label1: 'Preorder Sequence',
        label2: 'Postorder Sequence',
        placeholder1: 'e.g. 1 2 4 5 3 6 7',
        placeholder2: 'e.g. 4 5 2 6 7 3 1'
    }
};

// Event Listeners
typeSelect.addEventListener('change', (e) => {
    const type = e.target.value;
    const settings = config[type];

    label1.textContent = settings.label1;
    label2.textContent = settings.label2;
    input1.placeholder = settings.placeholder1;
    input2.placeholder = settings.placeholder2;
    input1.value = '';
    input2.value = '';
    errorMsg.textContent = '';
    TreeRenderer.drawTree(null, 'tree-canvas');
});

generateBtn.addEventListener('click', () => {
    const type = typeSelect.value;
    const seq1 = input1.value;
    const seq2 = input2.value;

    errorMsg.textContent = '';

    try {
        const root = TreeAlgorithms.build(type, seq1, seq2);
        TreeRenderer.drawTree(root, 'tree-canvas');
    } catch (e) {
        errorMsg.textContent = e.message;
        TreeRenderer.drawTree(null, 'tree-canvas');
    }
});

// Initial validation/setup
window.addEventListener('resize', () => {
    // Re-draw if needed to handle resizing logic (renderer is responsive but position might get weird)
    // For now, simpler to leave as is, CSS handles most scaling.
    // Ideally we would debounce a redraw here.
});
