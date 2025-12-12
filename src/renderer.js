const TreeRenderer = {
    drawTree(root, svgId) {
        const svg = document.getElementById(svgId);
        const edgesLayer = document.getElementById('edges-layer');
        const nodesLayer = document.getElementById('nodes-layer');

        // Clear previous
        edgesLayer.innerHTML = '';
        nodesLayer.innerHTML = '';

        if (!root) return;

        // 1. Calculate Coordinates
        // Strategy: Inorder traversal for X (ensures no collision), Depth for Y
        let xCounter = 0;
        let maxDepth = 0;
        const nodes = [];

        function layout(node, depth) {
            if (!node) return;

            layout(node.left, depth + 1);

            node.x = xCounter++;
            node.y = depth;
            nodes.push(node);
            maxDepth = Math.max(maxDepth, depth);

            layout(node.right, depth + 1);
        }

        layout(root, 0);

        // 2. Scaling
        // Get container dimensions
        const { width, height } = svg.getBoundingClientRect();

        // Margins
        const paddingX = 40;
        const paddingY = 60;
        const availableWidth = width - (paddingX * 2);
        const availableHeight = height - (paddingY * 2);

        // Scale factors
        // If only 1 node, centered. If more, space them out.
        const widthPerUnit = xCounter > 1 ? availableWidth / (xCounter - 1) : availableWidth / 2;
        const heightPerUnit = maxDepth > 0 ? availableHeight / maxDepth : availableHeight / 2;

        const getX = (node) => paddingX + (node.x * widthPerUnit) + (xCounter === 1 ? availableWidth / 2 - paddingX : 0);
        const getY = (node) => paddingY + (node.y * heightPerUnit);

        // 3. Render

        // Draw Edges first (so they are behind nodes)
        function drawEdges(node) {
            if (!node) return;

            const startX = getX(node);
            const startY = getY(node);

            const children = [node.left, node.right];
            children.forEach(child => {
                if (child) {
                    const endX = getX(child);
                    const endY = getY(child);

                    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
                    line.setAttribute("x1", startX);
                    line.setAttribute("y1", startY);
                    line.setAttribute("x2", endX);
                    line.setAttribute("y2", endY);
                    line.setAttribute("class", "tree-edge");
                    edgesLayer.appendChild(line);

                    drawEdges(child);
                }
            });
        }
        drawEdges(root);

        // Draw Nodes
        nodes.forEach((node, index) => {
            const cx = getX(node);
            const cy = getY(node);

            const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
            g.setAttribute("class", "tree-node node-enter");
            // Stagger animations
            g.style.animationDelay = `${index * 50}ms`;

            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute("cx", cx);
            circle.setAttribute("cy", cy);
            circle.setAttribute("r", 20); // Radius

            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", cx);
            text.setAttribute("y", cy + 1); // Slight vertical adjustment for visual center
            text.textContent = node.val;

            g.appendChild(circle);
            g.appendChild(text);

            // Hover effect logic could go here via JS or kept in CSS

            nodesLayer.appendChild(g);
        });
    }
};
