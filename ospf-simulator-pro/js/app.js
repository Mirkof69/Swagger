/**
 * ========================================
 * MAIN APPLICATION MODULE
 * OSPF Simulator Pro v5.0
 * ========================================
 */

import { CONFIG } from './config.js';
import logger from './logger.js';
import * as utils from './utils.js';
import dijkstra from './dijkstra.js';
import topologies from './topologies.js';

// ================================
// APPLICATION STATE
// ================================

const state = {
    network: {
        nodes: [],
        edges: []
    },
    simulation: {
        running: false,
        speed: CONFIG.SIMULATION.DEFAULT_SPEED,
        step: 0
    },
    view: {
        mode: '2d',
        theme: 'light'
    },
    ospf: {
        lsdb: new Map(),
        routingTables: new Map(),
        neighborships: new Map()
    }
};

// ================================
// INITIALIZATION
// ================================

/**
 * Initialize application
 */
async function init() {
    try {
        logger.info('Initializing OSPF Simulator Pro v5.0', 'System');

        // Initialize logger
        const logContainer = utils.$('event-log-container');
        if (logContainer) {
            logger.init(logContainer);
        }

        // Load configuration
        loadConfig();

        // Initialize UI
        initUI();

        // Initialize network visualization
        initNetwork();

        // Initialize event listeners
        initEventListeners();

        // Load default topology
        loadDefaultTopology();

        // Hide loading overlay
        hideLoadingOverlay();

        logger.info('Application initialized successfully', 'System');
    } catch (error) {
        logger.error('Failed to initialize application', 'System', error);
        console.error(error);
    }
}

/**
 * Load configuration from storage
 */
function loadConfig() {
    const savedTheme = utils.loadFromStorage(CONFIG.STORAGE.KEYS.THEME);
    if (savedTheme) {
        state.view.theme = savedTheme;
        applyTheme(savedTheme);
    }

    const savedSettings = utils.loadFromStorage(CONFIG.STORAGE.KEYS.SETTINGS);
    if (savedSettings) {
        Object.assign(CONFIG, savedSettings);
    }
}

/**
 * Initialize UI components
 */
function initUI() {
    logger.debug('Initializing UI components', 'UI');

    // Set version info
    const versionEl = utils.qs('.header-version');
    if (versionEl) {
        versionEl.textContent = `v${CONFIG.APP.VERSION}`;
    }

    // Initialize topology selector
    initTopologySelector();

    // Initialize view mode tabs
    initViewModes();

    // Update statistics
    updateStatistics();
}

/**
 * Initialize topology selector
 */
function initTopologySelector() {
    const selector = utils.$('topology-select');
    if (!selector) return;

    // Clear existing options
    selector.innerHTML = '';

    // Add topologies
    const topoNames = topologies.getTopologyNames();
    topoNames.forEach(name => {
        const topo = topologies.getTopology(name);
        const option = utils.createElement('option', { value: name }, topo.name);
        selector.appendChild(option);
    });
}

/**
 * Initialize view mode tabs
 */
function initViewModes() {
    const tabs = utils.qsa('.nav-btn[data-view]');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const viewMode = tab.dataset.view;
            switchView(viewMode);
        });
    });
}

/**
 * Initialize network visualization
 */
function initNetwork() {
    logger.debug('Initializing network visualization', 'Network');

    const container2d = utils.$('network-2d');
    const container3d = utils.$('network-3d');

    if (container2d) {
        // Initialize 2D visualization (would use vis.js here)
        logger.info('2D visualization initialized', 'Network');
    }

    if (container3d) {
        // Initialize 3D visualization (would use three.js here)
        logger.info('3D visualization initialized', 'Network');
    }
}

/**
 * Initialize event listeners
 */
function initEventListeners() {
    // Topology selector
    const topoSelect = utils.$('topology-select');
    if (topoSelect) {
        topoSelect.addEventListener('change', (e) => {
            loadTopology(e.target.value);
        });
    }

    // Simulation controls
    const startBtn = utils.$('btn-start');
    const pauseBtn = utils.$('btn-pause');
    const stopBtn = utils.$('btn-stop');
    const stepBtn = utils.$('btn-step');

    if (startBtn) startBtn.addEventListener('click', startSimulation);
    if (pauseBtn) pauseBtn.addEventListener('click', pauseSimulation);
    if (stopBtn) stopBtn.addEventListener('click', stopSimulation);
    if (stepBtn) stepBtn.addEventListener('click', stepSimulation);

    // Add node/link buttons
    const addNodeBtn = utils.$('btn-add-node');
    const addLinkBtn = utils.$('btn-add-link');

    if (addNodeBtn) addNodeBtn.addEventListener('click', addNode);
    if (addLinkBtn) addLinkBtn.addEventListener('click', addLink);

    // Theme toggle
    const themeBtn = utils.$('btn-theme');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }

    // Export/Import
    const exportBtn = utils.$('btn-export');
    const importBtn = utils.$('btn-import');

    if (exportBtn) exportBtn.addEventListener('click', exportNetwork);
    if (importBtn) importBtn.addEventListener('click', importNetwork);

    // Clear logs
    const clearLogsBtn = utils.$('btn-clear-logs');
    if (clearLogsBtn) {
        clearLogsBtn.addEventListener('click', () => logger.clear());
    }
}

// ================================
// TOPOLOGY MANAGEMENT
// ================================

/**
 * Load default topology
 */
function loadDefaultTopology() {
    loadTopology('simple');
}

/**
 * Load topology by name
 * @param {string} name - Topology name
 */
function loadTopology(name) {
    logger.info(`Loading topology: ${name}`, 'Network');

    const topology = topologies.getTopology(name);
    if (!topology) {
        logger.error(`Topology not found: ${name}`, 'Network');
        return;
    }

    const processed = topologies.processTopology(topology);

    state.network.nodes = processed.nodes;
    state.network.edges = processed.edges;

    updateNetwork();
    updateStatistics();

    logger.info(`Topology loaded: ${topology.name} (${processed.nodes.length} nodes, ${processed.edges.length} edges)`, 'Network');
}

/**
 * Update network visualization
 */
function updateNetwork() {
    // Update 2D view
    updateNetwork2D();

    // Update 3D view
    updateNetwork3D();

    // Update link table
    updateLinkTable();
}

/**
 * Update 2D network visualization
 */
function updateNetwork2D() {
    logger.debug('Updating 2D visualization', 'Network');
    // Implementation would use vis.js
}

/**
 * Update 3D network visualization
 */
function updateNetwork3D() {
    logger.debug('Updating 3D visualization', 'Network');
    // Implementation would use three.js
}

/**
 * Update link table
 */
function updateLinkTable() {
    const tbody = utils.qs('#link-table tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    state.network.edges.forEach(edge => {
        const row = utils.createElement('tr');
        row.innerHTML = `
            <td>${edge.from}</td>
            <td>${edge.to}</td>
            <td>${edge.bandwidth} Mbps</td>
            <td>${utils.calculateCost(edge.bandwidth)}</td>
            <td><span class="badge badge-${edge.status === 'up' ? 'success' : 'danger'}">${edge.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// ================================
// SIMULATION CONTROL
// ================================

/**
 * Start simulation
 */
function startSimulation() {
    if (state.simulation.running) return;

    logger.info('Starting OSPF simulation', 'Simulation');
    state.simulation.running = true;
    state.simulation.step = 0;

    // Run OSPF protocol
    runOSPF();

    updateUI();
}

/**
 * Pause simulation
 */
function pauseSimulation() {
    logger.info('Pausing simulation', 'Simulation');
    state.simulation.running = false;
    updateUI();
}

/**
 * Stop simulation
 */
function stopSimulation() {
    logger.info('Stopping simulation', 'Simulation');
    state.simulation.running = false;
    state.simulation.step = 0;

    // Reset OSPF state
    resetOSPF();

    updateUI();
}

/**
 * Step simulation
 */
function stepSimulation() {
    logger.info('Stepping simulation', 'Simulation');
    state.simulation.step++;

    // Run one OSPF step
    runOSPFStep();

    updateUI();
}

/**
 * Run OSPF protocol
 */
function runOSPF() {
    logger.info('Running OSPF protocol', 'OSPF');

    // Phase 1: Neighbor discovery
    discoverNeighbors();

    // Phase 2: LSA flooding
    floodLSAs();

    // Phase 3: SPF calculation
    calculateSPF();

    // Phase 4: Build routing tables
    buildRoutingTables();
}

/**
 * Run single OSPF step
 */
function runOSPFStep() {
    logger.debug(`OSPF step ${state.simulation.step}`, 'OSPF');
    // Implementation would depend on current step
}

/**
 * Reset OSPF state
 */
function resetOSPF() {
    state.ospf.lsdb.clear();
    state.ospf.routingTables.clear();
    state.ospf.neighborships.clear();

    logger.info('OSPF state reset', 'OSPF');
}

/**
 * Discover OSPF neighbors
 */
function discoverNeighbors() {
    logger.info('Discovering OSPF neighbors', 'OSPF');

    state.network.edges.forEach(edge => {
        if (edge.status !== 'up') return;

        // Create bidirectional neighborships
        const key1 = `${edge.from}-${edge.to}`;
        const key2 = `${edge.to}-${edge.from}`;

        state.ospf.neighborships.set(key1, {
            router: edge.from,
            neighbor: edge.to,
            state: 'Full',
            priority: 1
        });

        state.ospf.neighborships.set(key2, {
            router: edge.to,
            neighbor: edge.from,
            state: 'Full',
            priority: 1
        });
    });

    logger.info(`Discovered ${state.ospf.neighborships.size / 2} neighbor relationships`, 'OSPF');
}

/**
 * Flood LSAs
 */
function floodLSAs() {
    logger.info('Flooding LSAs', 'OSPF');

    state.network.nodes.forEach(node => {
        const lsa = {
            routerId: node.id,
            area: node.area,
            type: 1,
            seqNum: 1,
            age: 0,
            links: []
        };

        // Find all links for this router
        state.network.edges.forEach(edge => {
            if (edge.from === node.id) {
                lsa.links.push({
                    to: edge.to,
                    cost: utils.calculateCost(edge.bandwidth)
                });
            } else if (edge.to === node.id) {
                lsa.links.push({
                    to: edge.from,
                    cost: utils.calculateCost(edge.bandwidth)
                });
            }
        });

        state.ospf.lsdb.set(node.id, lsa);
    });

    logger.info(`Generated ${state.ospf.lsdb.size} LSAs`, 'OSPF');
}

/**
 * Calculate SPF
 */
function calculateSPF() {
    logger.info('Calculating SPF', 'OSPF');

    // Build graph from LSDB
    const graph = new dijkstra.Graph();

    state.ospf.lsdb.forEach(lsa => {
        lsa.links.forEach(link => {
            graph.addEdge(lsa.routerId, link.to, link.cost);
        });
    });

    // Calculate SPF for each router
    state.network.nodes.forEach(node => {
        const spfTree = dijkstra.calculateSPFTree(graph, node.id);
        logger.debug(`SPF tree for ${node.id}: ${spfTree.nodes.length} nodes`, 'OSPF');
    });
}

/**
 * Build routing tables
 */
function buildRoutingTables() {
    logger.info('Building routing tables', 'OSPF');

    // Build graph from LSDB
    const graph = new dijkstra.Graph();

    state.ospf.lsdb.forEach(lsa => {
        lsa.links.forEach(link => {
            graph.addEdge(lsa.routerId, link.to, link.cost);
        });
    });

    // Build routing table for each router
    state.network.nodes.forEach(node => {
        const table = dijkstra.buildRoutingTable(graph, node.id);
        state.ospf.routingTables.set(node.id, table);
        logger.debug(`Routing table for ${node.id}: ${table.length} entries`, 'OSPF');
    });

    // Update routing table display
    updateRoutingTableDisplay();
}

/**
 * Update routing table display
 */
function updateRoutingTableDisplay() {
    const tbody = utils.qs('#routing-table tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (state.network.nodes.length === 0) return;

    // Show routing table for first node
    const firstNode = state.network.nodes[0];
    const table = state.ospf.routingTables.get(firstNode.id) || [];

    table.forEach(entry => {
        const row = utils.createElement('tr');
        row.innerHTML = `
            <td>${entry.destination}</td>
            <td>${entry.nextHop || '-'}</td>
            <td>${entry.cost}</td>
            <td>${entry.path.join(' → ')}</td>
        `;
        tbody.appendChild(row);
    });
}

// ================================
// NODE/LINK MANAGEMENT
// ================================

/**
 * Add node to network
 */
function addNode() {
    const nodeId = `R${state.network.nodes.length + 1}`;
    const node = {
        id: nodeId,
        label: `Router ${state.network.nodes.length + 1}`,
        area: '0.0.0.0',
        routerId: utils.generateRandomIP('10.0.0'),
        loopback: utils.generateRandomIP('192.168.0'),
        priority: 1,
        x: Math.random() * 400 - 200,
        y: Math.random() * 400 - 200
    };

    state.network.nodes.push(node);
    updateNetwork();
    updateStatistics();

    logger.info(`Added node: ${nodeId}`, 'Network');
}

/**
 * Add link to network
 */
function addLink() {
    if (state.network.nodes.length < 2) {
        logger.warn('Need at least 2 nodes to add a link', 'Network');
        return;
    }

    // Add link between last two nodes
    const from = state.network.nodes[state.network.nodes.length - 2].id;
    const to = state.network.nodes[state.network.nodes.length - 1].id;

    const link = {
        id: `link_${state.network.edges.length}`,
        from,
        to,
        bandwidth: 100,
        cost: null,
        delay: 1,
        status: 'up'
    };

    state.network.edges.push(link);
    updateNetwork();
    updateStatistics();

    logger.info(`Added link: ${from} → ${to}`, 'Network');
}

// ================================
// STATISTICS
// ================================

/**
 * Update statistics display
 */
function updateStatistics() {
    // Update node count
    const nodeCountEl = utils.$('stat-nodes');
    if (nodeCountEl) {
        nodeCountEl.textContent = state.network.nodes.length;
    }

    // Update link count
    const linkCountEl = utils.$('stat-links');
    if (linkCountEl) {
        linkCountEl.textContent = state.network.edges.length;
    }

    // Update area count
    const areas = new Set(state.network.nodes.map(n => n.area));
    const areaCountEl = utils.$('stat-areas');
    if (areaCountEl) {
        areaCountEl.textContent = areas.size;
    }
}

// ================================
// VIEW MANAGEMENT
// ================================

/**
 * Switch view mode
 * @param {string} mode - View mode (2d, 3d, split)
 */
function switchView(mode) {
    state.view.mode = mode;

    // Update UI
    const container2d = utils.$('network-2d');
    const container3d = utils.$('network-3d');

    if (mode === '2d') {
        if (container2d) container2d.style.display = 'block';
        if (container3d) container3d.style.display = 'none';
    } else if (mode === '3d') {
        if (container2d) container2d.style.display = 'none';
        if (container3d) container3d.style.display = 'block';
    }

    // Update active tab
    utils.qsa('.nav-btn[data-view]').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.view === mode);
    });

    logger.info(`Switched to ${mode.toUpperCase()} view`, 'UI');
}

/**
 * Toggle theme
 */
function toggleTheme() {
    const newTheme = state.view.theme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
    state.view.theme = newTheme;
    utils.saveToStorage(CONFIG.STORAGE.KEYS.THEME, newTheme);
    logger.info(`Theme changed to ${newTheme}`, 'UI');
}

/**
 * Apply theme
 * @param {string} theme - Theme name
 */
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
}

// ================================
// IMPORT/EXPORT
// ================================

/**
 * Export network
 */
function exportNetwork() {
    const data = {
        version: CONFIG.APP.VERSION,
        timestamp: new Date().toISOString(),
        network: state.network,
        ospf: {
            lsdb: Array.from(state.ospf.lsdb.entries()),
            routingTables: Array.from(state.ospf.routingTables.entries())
        }
    };

    utils.downloadJSON(data, `ospf-network-${Date.now()}.json`);
    logger.info('Network exported', 'System');
}

/**
 * Import network
 */
function importNetwork() {
    const input = utils.createElement('input', { type: 'file', accept: '.json' });

    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                state.network = data.network;

                updateNetwork();
                updateStatistics();

                logger.info('Network imported successfully', 'System');
            } catch (error) {
                logger.error('Failed to import network', 'System', error);
            }
        };

        reader.readAsText(file);
    });

    input.click();
}

// ================================
// UTILITY FUNCTIONS
// ================================

/**
 * Update UI state
 */
function updateUI() {
    const startBtn = utils.$('btn-start');
    const pauseBtn = utils.$('btn-pause');

    if (startBtn) {
        startBtn.disabled = state.simulation.running;
    }

    if (pauseBtn) {
        pauseBtn.disabled = !state.simulation.running;
    }
}

/**
 * Hide loading overlay
 */
function hideLoadingOverlay() {
    const overlay = utils.qs('.loading-overlay');
    if (overlay) {
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 500);
    }
}

// ================================
// EVENT HANDLERS
// ================================

// Handle window resize
window.addEventListener('resize', utils.debounce(() => {
    logger.debug('Window resized', 'UI');
    updateNetwork();
}, CONFIG.UI.RESIZE_DEBOUNCE));

// Handle before unload
window.addEventListener('beforeunload', (e) => {
    if (state.simulation.running) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// ================================
// START APPLICATION
// ================================

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ================================
// EXPORT
// ================================

export default {
    state,
    init,
    loadTopology,
    startSimulation,
    pauseSimulation,
    stopSimulation,
    addNode,
    addLink,
    exportNetwork,
    importNetwork
};
