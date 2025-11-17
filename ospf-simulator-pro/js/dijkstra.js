/**
 * ========================================
 * DIJKSTRA'S ALGORITHM MODULE
 * OSPF Simulator Pro v5.0
 * ========================================
 */

import logger from './logger.js';

// ================================
// PRIORITY QUEUE CLASS
// ================================

class PriorityQueue {
    constructor() {
        this.values = [];
    }

    /**
     * Enqueue element with priority
     * @param {*} value - Element value
     * @param {number} priority - Priority (lower is higher priority)
     */
    enqueue(value, priority) {
        this.values.push({ value, priority });
        this.sort();
    }

    /**
     * Dequeue element with highest priority
     * @returns {*}
     */
    dequeue() {
        return this.values.shift();
    }

    /**
     * Sort queue by priority
     */
    sort() {
        this.values.sort((a, b) => a.priority - b.priority);
    }

    /**
     * Check if queue is empty
     * @returns {boolean}
     */
    isEmpty() {
        return this.values.length === 0;
    }

    /**
     * Get queue size
     * @returns {number}
     */
    size() {
        return this.values.length;
    }
}

// ================================
// GRAPH CLASS
// ================================

class Graph {
    constructor() {
        this.nodes = new Map();
    }

    /**
     * Add node to graph
     * @param {string} node - Node identifier
     */
    addNode(node) {
        if (!this.nodes.has(node)) {
            this.nodes.set(node, new Map());
        }
    }

    /**
     * Add edge between nodes
     * @param {string} node1 - First node
     * @param {string} node2 - Second node
     * @param {number} weight - Edge weight/cost
     */
    addEdge(node1, node2, weight) {
        this.addNode(node1);
        this.addNode(node2);
        this.nodes.get(node1).set(node2, weight);
        this.nodes.get(node2).set(node1, weight); // Undirected graph
    }

    /**
     * Get neighbors of a node
     * @param {string} node - Node identifier
     * @returns {Map}
     */
    getNeighbors(node) {
        return this.nodes.get(node) || new Map();
    }

    /**
     * Get all nodes
     * @returns {Array}
     */
    getNodes() {
        return Array.from(this.nodes.keys());
    }

    /**
     * Remove node from graph
     * @param {string} node - Node identifier
     */
    removeNode(node) {
        // Remove edges to this node
        for (const [n, neighbors] of this.nodes.entries()) {
            neighbors.delete(node);
        }
        // Remove node itself
        this.nodes.delete(node);
    }

    /**
     * Remove edge between nodes
     * @param {string} node1 - First node
     * @param {string} node2 - Second node
     */
    removeEdge(node1, node2) {
        if (this.nodes.has(node1)) {
            this.nodes.get(node1).delete(node2);
        }
        if (this.nodes.has(node2)) {
            this.nodes.get(node2).delete(node1);
        }
    }

    /**
     * Clear graph
     */
    clear() {
        this.nodes.clear();
    }

    /**
     * Get graph size
     * @returns {Object}
     */
    size() {
        let edgeCount = 0;
        for (const neighbors of this.nodes.values()) {
            edgeCount += neighbors.size;
        }
        return {
            nodes: this.nodes.size,
            edges: edgeCount / 2 // Undirected, so divide by 2
        };
    }
}

// ================================
// DIJKSTRA'S ALGORITHM
// ================================

/**
 * Run Dijkstra's algorithm
 * @param {Graph} graph - Graph object
 * @param {string} start - Start node
 * @param {string} end - End node (optional)
 * @returns {Object} - Distances and previous nodes
 */
export function dijkstra(graph, start, end = null) {
    const distances = {};
    const previous = {};
    const pq = new PriorityQueue();
    const visited = new Set();

    // Initialize distances
    for (const node of graph.getNodes()) {
        distances[node] = node === start ? 0 : Infinity;
        previous[node] = null;
    }

    // Enqueue start node
    pq.enqueue(start, 0);

    logger.debug(`Starting Dijkstra from ${start}`, 'OSPF');

    while (!pq.isEmpty()) {
        const { value: current } = pq.dequeue();

        // Skip if already visited
        if (visited.has(current)) continue;
        visited.add(current);

        // If we reached the target, we can stop
        if (end && current === end) break;

        // Get neighbors
        const neighbors = graph.getNeighbors(current);

        for (const [neighbor, weight] of neighbors.entries()) {
            if (visited.has(neighbor)) continue;

            const alt = distances[current] + weight;

            if (alt < distances[neighbor]) {
                distances[neighbor] = alt;
                previous[neighbor] = current;
                pq.enqueue(neighbor, alt);

                logger.debug(
                    `Updated distance to ${neighbor}: ${alt} via ${current}`,
                    'OSPF'
                );
            }
        }
    }

    return { distances, previous };
}

/**
 * Get shortest path between two nodes
 * @param {Graph} graph - Graph object
 * @param {string} start - Start node
 * @param {string} end - End node
 * @returns {Object} - Path and total cost
 */
export function getShortestPath(graph, start, end) {
    const { distances, previous } = dijkstra(graph, start, end);

    // Build path
    const path = [];
    let current = end;

    while (current !== null) {
        path.unshift(current);
        current = previous[current];
    }

    // Check if path exists
    if (path[0] !== start) {
        logger.warn(`No path found from ${start} to ${end}`, 'OSPF');
        return {
            path: [],
            cost: Infinity,
            exists: false
        };
    }

    logger.info(`Shortest path from ${start} to ${end}: ${path.join(' -> ')}`, 'OSPF');

    return {
        path,
        cost: distances[end],
        exists: true
    };
}

/**
 * Get all shortest paths from a source node
 * @param {Graph} graph - Graph object
 * @param {string} source - Source node
 * @returns {Object} - All shortest paths
 */
export function getAllShortestPaths(graph, source) {
    const { distances, previous } = dijkstra(graph, source);
    const paths = {};

    for (const node of graph.getNodes()) {
        if (node === source) {
            paths[node] = {
                path: [source],
                cost: 0,
                exists: true
            };
            continue;
        }

        // Build path
        const path = [];
        let current = node;

        while (current !== null) {
            path.unshift(current);
            current = previous[current];
        }

        // Check if path exists
        if (path[0] !== source) {
            paths[node] = {
                path: [],
                cost: Infinity,
                exists: false
            };
        } else {
            paths[node] = {
                path,
                cost: distances[node],
                exists: true
            };
        }
    }

    return paths;
}

/**
 * Build routing table for a node
 * @param {Graph} graph - Graph object
 * @param {string} router - Router node
 * @returns {Array} - Routing table entries
 */
export function buildRoutingTable(graph, router) {
    const paths = getAllShortestPaths(graph, router);
    const routingTable = [];

    for (const [destination, pathInfo] of Object.entries(paths)) {
        if (destination === router) continue;
        if (!pathInfo.exists) continue;

        // Next hop is the second node in the path
        const nextHop = pathInfo.path.length > 1 ? pathInfo.path[1] : null;

        routingTable.push({
            destination,
            nextHop,
            cost: pathInfo.cost,
            path: pathInfo.path
        });
    }

    // Sort by destination
    routingTable.sort((a, b) => a.destination.localeCompare(b.destination));

    return routingTable;
}

/**
 * Calculate SPF tree for OSPF area
 * @param {Graph} graph - Graph object
 * @param {string} root - Root router
 * @returns {Object} - SPF tree
 */
export function calculateSPFTree(graph, root) {
    const { distances, previous } = dijkstra(graph, root);
    const tree = {
        root,
        nodes: [],
        edges: []
    };

    // Build tree nodes
    for (const [node, distance] of Object.entries(distances)) {
        if (distance === Infinity) continue;

        tree.nodes.push({
            id: node,
            distance,
            isRoot: node === root
        });
    }

    // Build tree edges
    for (const [node, prev] of Object.entries(previous)) {
        if (prev === null) continue;

        tree.edges.push({
            from: prev,
            to: node,
            cost: distances[node] - distances[prev]
        });
    }

    logger.info(`SPF tree calculated for ${root}: ${tree.nodes.length} nodes, ${tree.edges.length} edges`, 'OSPF');

    return tree;
}

/**
 * Find all paths between two nodes (not just shortest)
 * @param {Graph} graph - Graph object
 * @param {string} start - Start node
 * @param {string} end - End node
 * @param {number} maxPaths - Maximum number of paths to find
 * @returns {Array} - All paths found
 */
export function findAllPaths(graph, start, end, maxPaths = 10) {
    const allPaths = [];
    const currentPath = [start];
    const visited = new Set([start]);

    function dfs(current) {
        if (current === end) {
            allPaths.push([...currentPath]);
            return;
        }

        if (allPaths.length >= maxPaths) return;

        const neighbors = graph.getNeighbors(current);

        for (const [neighbor] of neighbors.entries()) {
            if (visited.has(neighbor)) continue;

            currentPath.push(neighbor);
            visited.add(neighbor);
            dfs(neighbor);
            currentPath.pop();
            visited.delete(neighbor);
        }
    }

    dfs(start);

    // Calculate costs for each path
    const pathsWithCosts = allPaths.map(path => {
        let cost = 0;
        for (let i = 0; i < path.length - 1; i++) {
            const node1 = path[i];
            const node2 = path[i + 1];
            cost += graph.getNeighbors(node1).get(node2) || 0;
        }
        return { path, cost };
    });

    // Sort by cost
    pathsWithCosts.sort((a, b) => a.cost - b.cost);

    return pathsWithCosts;
}

/**
 * Check graph connectivity
 * @param {Graph} graph - Graph object
 * @returns {Object} - Connectivity information
 */
export function checkConnectivity(graph) {
    const nodes = graph.getNodes();
    if (nodes.length === 0) {
        return {
            isConnected: true,
            components: 0,
            details: []
        };
    }

    const visited = new Set();
    const components = [];

    function bfs(start) {
        const queue = [start];
        const component = new Set();
        visited.add(start);
        component.add(start);

        while (queue.length > 0) {
            const current = queue.shift();
            const neighbors = graph.getNeighbors(current);

            for (const [neighbor] of neighbors.entries()) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    component.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }

        return Array.from(component);
    }

    // Find all connected components
    for (const node of nodes) {
        if (!visited.has(node)) {
            const component = bfs(node);
            components.push(component);
        }
    }

    return {
        isConnected: components.length === 1,
        components: components.length,
        details: components
    };
}

/**
 * Find bridges (critical links) in the network
 * @param {Graph} graph - Graph object
 * @returns {Array} - Bridge edges
 */
export function findBridges(graph) {
    const bridges = [];
    const visited = new Map();
    const low = new Map();
    const parent = new Map();
    let time = 0;

    function dfs(u) {
        visited.set(u, time);
        low.set(u, time);
        time++;

        const neighbors = graph.getNeighbors(u);

        for (const [v] of neighbors.entries()) {
            if (!visited.has(v)) {
                parent.set(v, u);
                dfs(v);

                low.set(u, Math.min(low.get(u), low.get(v)));

                // Check if edge u-v is a bridge
                if (low.get(v) > visited.get(u)) {
                    bridges.push([u, v]);
                }
            } else if (v !== parent.get(u)) {
                low.set(u, Math.min(low.get(u), visited.get(v)));
            }
        }
    }

    // Run DFS from all unvisited nodes
    for (const node of graph.getNodes()) {
        if (!visited.has(node)) {
            parent.set(node, null);
            dfs(node);
        }
    }

    logger.info(`Found ${bridges.length} bridge(s) in the network`, 'OSPF');

    return bridges;
}

/**
 * Calculate network diameter (longest shortest path)
 * @param {Graph} graph - Graph object
 * @returns {Object} - Diameter information
 */
export function calculateDiameter(graph) {
    const nodes = graph.getNodes();
    let maxDistance = 0;
    let maxPath = [];

    for (const source of nodes) {
        const paths = getAllShortestPaths(graph, source);

        for (const [dest, pathInfo] of Object.entries(paths)) {
            if (pathInfo.exists && pathInfo.cost > maxDistance) {
                maxDistance = pathInfo.cost;
                maxPath = pathInfo.path;
            }
        }
    }

    return {
        diameter: maxDistance,
        path: maxPath
    };
}

// ================================
// EXPORT
// ================================

export default {
    PriorityQueue,
    Graph,
    dijkstra,
    getShortestPath,
    getAllShortestPaths,
    buildRoutingTable,
    calculateSPFTree,
    findAllPaths,
    checkConnectivity,
    findBridges,
    calculateDiameter
};
