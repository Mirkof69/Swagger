/**
 * ========================================
 * PREDEFINED TOPOLOGIES MODULE
 * OSPF Simulator Pro v5.0
 * ========================================
 */

import { generateRandomIP } from './utils.js';

// ================================
// TOPOLOGY TEMPLATES
// ================================

/**
 * Simple topology (3 routers in a line)
 */
export const simpleTopology = {
    name: 'Simple Network',
    description: '3 routers in a linear topology',
    nodes: [
        { id: 'R1', label: 'Router 1', area: '0.0.0.0', x: -200, y: 0 },
        { id: 'R2', label: 'Router 2', area: '0.0.0.0', x: 0, y: 0 },
        { id: 'R3', label: 'Router 3', area: '0.0.0.0', x: 200, y: 0 }
    ],
    edges: [
        { from: 'R1', to: 'R2', bandwidth: 100 },
        { from: 'R2', to: 'R3', bandwidth: 100 }
    ]
};

/**
 * Triangle topology (3 routers fully connected)
 */
export const triangleTopology = {
    name: 'Triangle Network',
    description: '3 routers in a triangle with full connectivity',
    nodes: [
        { id: 'R1', label: 'Router 1', area: '0.0.0.0', x: 0, y: -150 },
        { id: 'R2', label: 'Router 2', area: '0.0.0.0', x: -130, y: 75 },
        { id: 'R3', label: 'Router 3', area: '0.0.0.0', x: 130, y: 75 }
    ],
    edges: [
        { from: 'R1', to: 'R2', bandwidth: 100 },
        { from: 'R2', to: 'R3', bandwidth: 100 },
        { from: 'R3', to: 'R1', bandwidth: 100 }
    ]
};

/**
 * Star topology (1 core + 5 edge routers)
 */
export const starTopology = {
    name: 'Star Network',
    description: 'Hub and spoke topology with 1 core and 5 edge routers',
    nodes: [
        { id: 'Core', label: 'Core Router', area: '0.0.0.0', x: 0, y: 0 },
        { id: 'R1', label: 'Router 1', area: '0.0.0.1', x: 0, y: -200 },
        { id: 'R2', label: 'Router 2', area: '0.0.0.1', x: 190, y: -62 },
        { id: 'R3', label: 'Router 3', area: '0.0.0.1', x: 118, y: 162 },
        { id: 'R4', label: 'Router 4', area: '0.0.0.1', x: -118, y: 162 },
        { id: 'R5', label: 'Router 5', area: '0.0.0.1', x: -190, y: -62 }
    ],
    edges: [
        { from: 'Core', to: 'R1', bandwidth: 1000 },
        { from: 'Core', to: 'R2', bandwidth: 1000 },
        { from: 'Core', to: 'R3', bandwidth: 1000 },
        { from: 'Core', to: 'R4', bandwidth: 1000 },
        { from: 'Core', to: 'R5', bandwidth: 1000 }
    ]
};

/**
 * Ring topology (6 routers in a ring)
 */
export const ringTopology = {
    name: 'Ring Network',
    description: '6 routers connected in a ring',
    nodes: [
        { id: 'R1', label: 'Router 1', area: '0.0.0.0', x: 0, y: -200 },
        { id: 'R2', label: 'Router 2', area: '0.0.0.0', x: 173, y: -100 },
        { id: 'R3', label: 'Router 3', area: '0.0.0.0', x: 173, y: 100 },
        { id: 'R4', label: 'Router 4', area: '0.0.0.0', x: 0, y: 200 },
        { id: 'R5', label: 'Router 5', area: '0.0.0.0', x: -173, y: 100 },
        { id: 'R6', label: 'Router 6', area: '0.0.0.0', x: -173, y: -100 }
    ],
    edges: [
        { from: 'R1', to: 'R2', bandwidth: 100 },
        { from: 'R2', to: 'R3', bandwidth: 100 },
        { from: 'R3', to: 'R4', bandwidth: 100 },
        { from: 'R4', to: 'R5', bandwidth: 100 },
        { from: 'R5', to: 'R6', bandwidth: 100 },
        { from: 'R6', to: 'R1', bandwidth: 100 }
    ]
};

/**
 * Mesh topology (4 routers fully meshed)
 */
export const meshTopology = {
    name: 'Full Mesh Network',
    description: '4 routers with full mesh connectivity',
    nodes: [
        { id: 'R1', label: 'Router 1', area: '0.0.0.0', x: -150, y: -150 },
        { id: 'R2', label: 'Router 2', area: '0.0.0.0', x: 150, y: -150 },
        { id: 'R3', label: 'Router 3', area: '0.0.0.0', x: 150, y: 150 },
        { id: 'R4', label: 'Router 4', area: '0.0.0.0', x: -150, y: 150 }
    ],
    edges: [
        { from: 'R1', to: 'R2', bandwidth: 1000 },
        { from: 'R1', to: 'R3', bandwidth: 1000 },
        { from: 'R1', to: 'R4', bandwidth: 1000 },
        { from: 'R2', to: 'R3', bandwidth: 1000 },
        { from: 'R2', to: 'R4', bandwidth: 1000 },
        { from: 'R3', to: 'R4', bandwidth: 1000 }
    ]
};

/**
 * Campus network topology
 */
export const campusTopology = {
    name: 'Campus Network',
    description: 'Typical campus network with core, distribution, and access layers',
    nodes: [
        // Core layer
        { id: 'Core1', label: 'Core 1', area: '0.0.0.0', x: -100, y: -250 },
        { id: 'Core2', label: 'Core 2', area: '0.0.0.0', x: 100, y: -250 },

        // Distribution layer
        { id: 'Dist1', label: 'Distribution 1', area: '0.0.0.1', x: -200, y: 0 },
        { id: 'Dist2', label: 'Distribution 2', area: '0.0.0.1', x: 0, y: 0 },
        { id: 'Dist3', label: 'Distribution 3', area: '0.0.0.1', x: 200, y: 0 },

        // Access layer
        { id: 'Access1', label: 'Access 1', area: '0.0.0.2', x: -300, y: 250 },
        { id: 'Access2', label: 'Access 2', area: '0.0.0.2', x: -150, y: 250 },
        { id: 'Access3', label: 'Access 3', area: '0.0.0.2', x: 0, y: 250 },
        { id: 'Access4', label: 'Access 4', area: '0.0.0.2', x: 150, y: 250 },
        { id: 'Access5', label: 'Access 5', area: '0.0.0.2', x: 300, y: 250 }
    ],
    edges: [
        // Core interconnection
        { from: 'Core1', to: 'Core2', bandwidth: 10000 },

        // Core to Distribution
        { from: 'Core1', to: 'Dist1', bandwidth: 10000 },
        { from: 'Core1', to: 'Dist2', bandwidth: 10000 },
        { from: 'Core1', to: 'Dist3', bandwidth: 10000 },
        { from: 'Core2', to: 'Dist1', bandwidth: 10000 },
        { from: 'Core2', to: 'Dist2', bandwidth: 10000 },
        { from: 'Core2', to: 'Dist3', bandwidth: 10000 },

        // Distribution interconnection
        { from: 'Dist1', to: 'Dist2', bandwidth: 1000 },
        { from: 'Dist2', to: 'Dist3', bandwidth: 1000 },

        // Distribution to Access
        { from: 'Dist1', to: 'Access1', bandwidth: 1000 },
        { from: 'Dist1', to: 'Access2', bandwidth: 1000 },
        { from: 'Dist2', to: 'Access2', bandwidth: 1000 },
        { from: 'Dist2', to: 'Access3', bandwidth: 1000 },
        { from: 'Dist2', to: 'Access4', bandwidth: 1000 },
        { from: 'Dist3', to: 'Access4', bandwidth: 1000 },
        { from: 'Dist3', to: 'Access5', bandwidth: 1000 }
    ]
};

/**
 * ISP network topology
 */
export const ispTopology = {
    name: 'ISP Network',
    description: 'Internet Service Provider network with backbone and regional routers',
    nodes: [
        // Backbone
        { id: 'BB1', label: 'Backbone 1', area: '0.0.0.0', x: -200, y: -150 },
        { id: 'BB2', label: 'Backbone 2', area: '0.0.0.0', x: 0, y: -150 },
        { id: 'BB3', label: 'Backbone 3', area: '0.0.0.0', x: 200, y: -150 },

        // Regional routers
        { id: 'R1', label: 'Regional 1', area: '0.0.0.1', x: -300, y: 50 },
        { id: 'R2', label: 'Regional 2', area: '0.0.0.1', x: -100, y: 50 },
        { id: 'R3', label: 'Regional 3', area: '0.0.0.1', x: 100, y: 50 },
        { id: 'R4', label: 'Regional 4', area: '0.0.0.1', x: 300, y: 50 },

        // Edge routers
        { id: 'E1', label: 'Edge 1', area: '0.0.0.2', x: -300, y: 200 },
        { id: 'E2', label: 'Edge 2', area: '0.0.0.2', x: -100, y: 200 },
        { id: 'E3', label: 'Edge 3', area: '0.0.0.2', x: 100, y: 200 },
        { id: 'E4', label: 'Edge 4', area: '0.0.0.2', x: 300, y: 200 }
    ],
    edges: [
        // Backbone mesh
        { from: 'BB1', to: 'BB2', bandwidth: 100000 },
        { from: 'BB2', to: 'BB3', bandwidth: 100000 },
        { from: 'BB1', to: 'BB3', bandwidth: 100000 },

        // Backbone to Regional
        { from: 'BB1', to: 'R1', bandwidth: 10000 },
        { from: 'BB1', to: 'R2', bandwidth: 10000 },
        { from: 'BB2', to: 'R2', bandwidth: 10000 },
        { from: 'BB2', to: 'R3', bandwidth: 10000 },
        { from: 'BB3', to: 'R3', bandwidth: 10000 },
        { from: 'BB3', to: 'R4', bandwidth: 10000 },

        // Regional to Edge
        { from: 'R1', to: 'E1', bandwidth: 1000 },
        { from: 'R2', to: 'E2', bandwidth: 1000 },
        { from: 'R3', to: 'E3', bandwidth: 1000 },
        { from: 'R4', to: 'E4', bandwidth: 1000 }
    ]
};

/**
 * Data center topology
 */
export const datacenterTopology = {
    name: 'Data Center',
    description: 'Spine-Leaf data center architecture',
    nodes: [
        // Spine routers
        { id: 'Spine1', label: 'Spine 1', area: '0.0.0.0', x: -150, y: -200 },
        { id: 'Spine2', label: 'Spine 2', area: '0.0.0.0', x: -50, y: -200 },
        { id: 'Spine3', label: 'Spine 3', area: '0.0.0.0', x: 50, y: -200 },
        { id: 'Spine4', label: 'Spine 4', area: '0.0.0.0', x: 150, y: -200 },

        // Leaf routers
        { id: 'Leaf1', label: 'Leaf 1', area: '0.0.0.1', x: -250, y: 50 },
        { id: 'Leaf2', label: 'Leaf 2', area: '0.0.0.1', x: -150, y: 50 },
        { id: 'Leaf3', label: 'Leaf 3', area: '0.0.0.1', x: -50, y: 50 },
        { id: 'Leaf4', label: 'Leaf 4', area: '0.0.0.1', x: 50, y: 50 },
        { id: 'Leaf5', label: 'Leaf 5', area: '0.0.0.1', x: 150, y: 50 },
        { id: 'Leaf6', label: 'Leaf 6', area: '0.0.0.1', x: 250, y: 50 }
    ],
    edges: [
        // All spines to all leaves (full mesh)
        ...['Spine1', 'Spine2', 'Spine3', 'Spine4'].flatMap(spine =>
            ['Leaf1', 'Leaf2', 'Leaf3', 'Leaf4', 'Leaf5', 'Leaf6'].map(leaf => ({
                from: spine,
                to: leaf,
                bandwidth: 40000
            }))
        )
    ]
};

/**
 * Hierarchical topology
 */
export const hierarchicalTopology = {
    name: 'Hierarchical Network',
    description: 'Three-tier hierarchical network architecture',
    nodes: [
        // Tier 1 - Core
        { id: 'T1-1', label: 'Tier 1-1', area: '0.0.0.0', x: 0, y: -300 },

        // Tier 2 - Distribution
        { id: 'T2-1', label: 'Tier 2-1', area: '0.0.0.1', x: -150, y: -100 },
        { id: 'T2-2', label: 'Tier 2-2', area: '0.0.0.1', x: 150, y: -100 },

        // Tier 3 - Access
        { id: 'T3-1', label: 'Tier 3-1', area: '0.0.0.2', x: -250, y: 100 },
        { id: 'T3-2', label: 'Tier 3-2', area: '0.0.0.2', x: -150, y: 100 },
        { id: 'T3-3', label: 'Tier 3-3', area: '0.0.0.2', x: -50, y: 100 },
        { id: 'T3-4', label: 'Tier 3-4', area: '0.0.0.2', x: 50, y: 100 },
        { id: 'T3-5', label: 'Tier 3-5', area: '0.0.0.2', x: 150, y: 100 },
        { id: 'T3-6', label: 'Tier 3-6', area: '0.0.0.2', x: 250, y: 100 }
    ],
    edges: [
        // Core to Distribution
        { from: 'T1-1', to: 'T2-1', bandwidth: 10000 },
        { from: 'T1-1', to: 'T2-2', bandwidth: 10000 },

        // Distribution to Access
        { from: 'T2-1', to: 'T3-1', bandwidth: 1000 },
        { from: 'T2-1', to: 'T3-2', bandwidth: 1000 },
        { from: 'T2-1', to: 'T3-3', bandwidth: 1000 },
        { from: 'T2-2', to: 'T3-4', bandwidth: 1000 },
        { from: 'T2-2', to: 'T3-5', bandwidth: 1000 },
        { from: 'T2-2', to: 'T3-6', bandwidth: 1000 }
    ]
};

// ================================
// TOPOLOGY COLLECTION
// ================================

export const topologies = {
    simple: simpleTopology,
    triangle: triangleTopology,
    star: starTopology,
    ring: ringTopology,
    mesh: meshTopology,
    campus: campusTopology,
    isp: ispTopology,
    datacenter: datacenterTopology,
    hierarchical: hierarchicalTopology
};

/**
 * Get topology by name
 * @param {string} name - Topology name
 * @returns {Object|null}
 */
export function getTopology(name) {
    return topologies[name] || null;
}

/**
 * Get all topology names
 * @returns {Array}
 */
export function getTopologyNames() {
    return Object.keys(topologies);
}

/**
 * Get all topologies
 * @returns {Object}
 */
export function getAllTopologies() {
    return topologies;
}

/**
 * Process topology for network (add IPs, costs, etc.)
 * @param {Object} topology - Raw topology object
 * @returns {Object}
 */
export function processTopology(topology) {
    const processed = {
        name: topology.name,
        description: topology.description,
        nodes: [],
        edges: []
    };

    // Process nodes
    topology.nodes.forEach((node, index) => {
        processed.nodes.push({
            ...node,
            routerId: generateRandomIP('10.0.0'),
            loopback: generateRandomIP('192.168.0'),
            priority: node.area === '0.0.0.0' ? 10 : 1
        });
    });

    // Process edges
    topology.edges.forEach((edge, index) => {
        processed.edges.push({
            ...edge,
            id: `link_${index}`,
            cost: null, // Will be calculated from bandwidth
            delay: 1,
            status: 'up'
        });
    });

    return processed;
}

// ================================
// EXPORT DEFAULT
// ================================

export default {
    topologies,
    getTopology,
    getTopologyNames,
    getAllTopologies,
    processTopology
};
