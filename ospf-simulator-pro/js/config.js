/**
 * ========================================
 * CONFIGURATION MODULE
 * OSPF Simulator Pro v5.0
 * ========================================
 */

export const CONFIG = {
    // ================================
    // APPLICATION INFO
    // ================================
    APP: {
        NAME: 'OSPF Simulator Pro',
        VERSION: '5.0.0',
        AUTHOR: 'Claude AI',
        BUILD_DATE: new Date().toISOString()
    },

    // ================================
    // OSPF PROTOCOL CONFIGURATION
    // ================================
    OSPF: {
        // Protocol timers (in milliseconds)
        HELLO_INTERVAL: 10000,        // 10 seconds
        DEAD_INTERVAL: 40000,         // 40 seconds (4 x HELLO_INTERVAL)
        LSA_REFRESH_INTERVAL: 1800000, // 30 minutes
        LSA_MAX_AGE: 3600000,         // 1 hour
        SPF_DELAY: 5000,              // 5 seconds (delay before running SPF)
        SPF_HOLD_TIME: 10000,         // 10 seconds (minimum time between SPF runs)

        // OSPF Areas
        BACKBONE_AREA: '0.0.0.0',
        DEFAULT_AREA: '0.0.0.1',

        // Router types
        ROUTER_TYPES: {
            INTERNAL: 'Internal Router',
            ABR: 'Area Border Router',
            ASBR: 'AS Boundary Router',
            BACKBONE: 'Backbone Router'
        },

        // Network types
        NETWORK_TYPES: {
            POINT_TO_POINT: 'Point-to-Point',
            BROADCAST: 'Broadcast',
            NBMA: 'Non-Broadcast Multiple Access',
            POINT_TO_MULTIPOINT: 'Point-to-Multipoint'
        },

        // Router states
        ROUTER_STATES: {
            DOWN: 'Down',
            INIT: 'Init',
            TWO_WAY: '2-Way',
            EXSTART: 'ExStart',
            EXCHANGE: 'Exchange',
            LOADING: 'Loading',
            FULL: 'Full'
        },

        // LSA types
        LSA_TYPES: {
            ROUTER_LSA: 1,
            NETWORK_LSA: 2,
            SUMMARY_LSA_IP: 3,
            SUMMARY_LSA_ASBR: 4,
            AS_EXTERNAL_LSA: 5
        },

        // Default costs
        DEFAULT_REFERENCE_BANDWIDTH: 100000000, // 100 Mbps
        COST_CALCULATION: 'auto', // 'auto' or 'manual'

        // Priority for DR/BDR election
        DEFAULT_PRIORITY: 1,
        DR_PRIORITY: 10,
        BDR_PRIORITY: 5
    },

    // ================================
    // NETWORK VISUALIZATION (2D)
    // ================================
    VIS_2D: {
        // Physics options
        PHYSICS: {
            enabled: true,
            barnesHut: {
                gravitationalConstant: -8000,
                centralGravity: 0.3,
                springLength: 150,
                springConstant: 0.04,
                damping: 0.09,
                avoidOverlap: 0.1
            },
            stabilization: {
                enabled: true,
                iterations: 1000,
                updateInterval: 25
            }
        },

        // Node styling
        NODES: {
            shape: 'dot',
            size: 25,
            font: {
                size: 14,
                color: '#1A1A1A',
                face: 'Arial'
            },
            borderWidth: 2,
            borderWidthSelected: 4,
            color: {
                border: '#C15F3C',
                background: '#F4F3EE',
                highlight: {
                    border: '#9F4A2E',
                    background: '#D17456'
                },
                hover: {
                    border: '#B05436',
                    background: '#E8E6DD'
                }
            }
        },

        // Edge styling
        EDGES: {
            width: 2,
            color: {
                color: '#B1ADA1',
                highlight: '#C15F3C',
                hover: '#D17456',
                inherit: false
            },
            smooth: {
                enabled: true,
                type: 'continuous',
                roundness: 0.5
            },
            font: {
                size: 12,
                align: 'middle',
                color: '#6B6B6B',
                strokeWidth: 0
            },
            arrows: {
                to: {
                    enabled: false,
                    scaleFactor: 0.5
                }
            }
        },

        // Interaction options
        INTERACTION: {
            hover: true,
            tooltipDelay: 200,
            zoomView: true,
            dragView: true,
            dragNodes: true,
            selectable: true,
            selectConnectedEdges: true,
            hoverConnectedEdges: true,
            multiselect: true,
            keyboard: {
                enabled: true,
                bindToWindow: false
            }
        },

        // Layout options
        LAYOUT: {
            randomSeed: 42,
            improvedLayout: true,
            hierarchical: {
                enabled: false,
                levelSeparation: 150,
                nodeSpacing: 100,
                treeSpacing: 200,
                direction: 'UD',
                sortMethod: 'hubsize'
            }
        }
    },

    // ================================
    // NETWORK VISUALIZATION (3D)
    // ================================
    VIS_3D: {
        // Camera settings
        CAMERA: {
            position: { x: 0, y: 200, z: 300 },
            fov: 75,
            near: 0.1,
            far: 10000
        },

        // Node settings
        NODE: {
            radius: 8,
            segments: 32,
            color: 0xC15F3C,
            emissive: 0x9F4A2E,
            metalness: 0.3,
            roughness: 0.7
        },

        // Link settings
        LINK: {
            color: 0xB1ADA1,
            opacity: 0.6,
            linewidth: 2
        },

        // Animation settings
        ANIMATION: {
            enabled: true,
            speed: 0.001,
            autoRotate: false,
            autoRotateSpeed: 0.5
        },

        // Lighting
        LIGHTS: {
            ambient: {
                color: 0xF4F3EE,
                intensity: 0.5
            },
            directional: {
                color: 0xFFFFFF,
                intensity: 0.8,
                position: { x: 100, y: 100, z: 100 }
            }
        }
    },

    // ================================
    // CHARTS CONFIGURATION
    // ================================
    CHARTS: {
        // Global options
        GLOBAL: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 2,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    enabled: true,
                    mode: 'index',
                    intersect: false
                }
            }
        },

        // Color scheme (Claude UI colors)
        COLORS: {
            primary: 'rgba(193, 95, 60, 0.8)',
            success: 'rgba(122, 138, 94, 0.8)',
            warning: 'rgba(204, 136, 68, 0.8)',
            info: 'rgba(123, 148, 166, 0.8)',
            danger: 'rgba(184, 101, 77, 0.8)',
            secondary: 'rgba(177, 173, 161, 0.8)'
        },

        // Chart types default configs
        RADAR: {
            scale: {
                ticks: {
                    beginAtZero: true
                }
            }
        },

        BAR: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        },

        LINE: {
            tension: 0.4,
            fill: true
        },

        DOUGHNUT: {
            cutout: '60%'
        }
    },

    // ================================
    // NETWORK DEFAULTS
    // ================================
    NETWORK: {
        // Default node properties
        NODE_DEFAULTS: {
            type: 'router',
            area: '0.0.0.1',
            priority: 1,
            loopback: '10.0.0.1',
            interfaces: []
        },

        // Default link properties
        LINK_DEFAULTS: {
            bandwidth: 100,  // Mbps
            delay: 1,        // ms
            cost: null,      // Auto-calculated if null
            status: 'up'
        },

        // Bandwidth presets (Mbps)
        BANDWIDTH_PRESETS: {
            '10 Mbps': 10,
            '100 Mbps': 100,
            '1 Gbps': 1000,
            '10 Gbps': 10000,
            '40 Gbps': 40000,
            '100 Gbps': 100000
        },

        // Link types
        LINK_TYPES: {
            ETHERNET: 'Ethernet',
            FASTETHERNET: 'FastEthernet',
            GIGABITETHERNET: 'GigabitEthernet',
            TENGIGABITETHERNET: '10GigabitEthernet',
            SERIAL: 'Serial',
            VIRTUAL: 'Virtual'
        }
    },

    // ================================
    // UI CONFIGURATION
    // ================================
    UI: {
        // Animation durations (ms)
        ANIMATION_DURATION: 300,
        FAST_ANIMATION: 150,
        SLOW_ANIMATION: 500,

        // Notification durations (ms)
        NOTIFICATION_DURATION: 5000,
        ERROR_DURATION: 10000,
        WARNING_DURATION: 7000,

        // Auto-save interval (ms)
        AUTOSAVE_INTERVAL: 60000, // 1 minute

        // Max log entries
        MAX_LOG_ENTRIES: 1000,

        // Debounce delays (ms)
        SEARCH_DEBOUNCE: 300,
        RESIZE_DEBOUNCE: 150,

        // Theme
        DEFAULT_THEME: 'light', // 'light', 'dark', or 'auto'

        // View modes
        VIEW_MODES: {
            '2D': '2d',
            '3D': '3d',
            'SPLIT': 'split'
        },

        // Panel states
        PANELS: {
            LEFT: { collapsed: false },
            RIGHT: { collapsed: false }
        }
    },

    // ================================
    // SIMULATION CONFIGURATION
    // ================================
    SIMULATION: {
        // Simulation speeds
        SPEEDS: {
            SLOW: 2000,
            NORMAL: 1000,
            FAST: 500,
            REALTIME: 100
        },

        // Default speed
        DEFAULT_SPEED: 1000,

        // Step mode
        STEP_MODE: false,

        // Auto-start simulation
        AUTO_START: false,

        // Max simulation steps
        MAX_STEPS: 10000,

        // Packet animation
        PACKET_ANIMATION: {
            enabled: true,
            duration: 1000,
            color: '#7A8A5E'
        }
    },

    // ================================
    // EXPORT/IMPORT CONFIGURATION
    // ================================
    EXPORT: {
        // File formats
        FORMATS: {
            JSON: 'json',
            CSV: 'csv',
            XML: 'xml',
            TEXT: 'txt'
        },

        // Default format
        DEFAULT_FORMAT: 'json',

        // Include in export
        INCLUDE: {
            topology: true,
            routes: true,
            lsdb: true,
            statistics: true,
            logs: false
        },

        // Export options
        OPTIONS: {
            prettify: true,
            includeTimestamp: true,
            includeVersion: true
        }
    },

    // ================================
    // LOGGING CONFIGURATION
    // ================================
    LOGGING: {
        // Log levels
        LEVELS: {
            DEBUG: 0,
            INFO: 1,
            WARNING: 2,
            ERROR: 3,
            CRITICAL: 4
        },

        // Default log level
        DEFAULT_LEVEL: 1, // INFO

        // Console logging
        CONSOLE_ENABLED: true,

        // Log formatting
        TIMESTAMP_FORMAT: 'HH:mm:ss.SSS',
        DATE_FORMAT: 'YYYY-MM-DD',

        // Log categories
        CATEGORIES: {
            OSPF: 'OSPF',
            NETWORK: 'Network',
            UI: 'UI',
            SIMULATION: 'Simulation',
            SYSTEM: 'System'
        }
    },

    // ================================
    // VALIDATION RULES
    // ================================
    VALIDATION: {
        // IP Address regex
        IP_REGEX: /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,

        // Router ID regex
        ROUTER_ID_REGEX: /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,

        // Area ID regex
        AREA_ID_REGEX: /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,

        // Node name regex (alphanumeric, underscore, hyphen)
        NODE_NAME_REGEX: /^[a-zA-Z0-9_-]{1,32}$/,

        // Constraints
        MAX_NODES: 100,
        MAX_LINKS: 500,
        MAX_AREAS: 20,
        MIN_BANDWIDTH: 1,
        MAX_BANDWIDTH: 100000,
        MIN_COST: 1,
        MAX_COST: 65535
    },

    // ================================
    // STORAGE CONFIGURATION
    // ================================
    STORAGE: {
        // LocalStorage keys
        KEYS: {
            TOPOLOGY: 'ospf_topology',
            SETTINGS: 'ospf_settings',
            THEME: 'ospf_theme',
            PANEL_STATE: 'ospf_panel_state',
            RECENT_FILES: 'ospf_recent_files'
        },

        // Storage limits
        MAX_RECENT_FILES: 10,

        // Auto-save
        AUTOSAVE_ENABLED: true
    },

    // ================================
    // KEYBOARD SHORTCUTS
    // ================================
    SHORTCUTS: {
        // Simulation controls
        START_STOP: 'Space',
        STEP: 'S',
        RESET: 'R',

        // View controls
        TOGGLE_2D_3D: 'V',
        ZOOM_IN: '+',
        ZOOM_OUT: '-',
        FIT_VIEW: 'F',

        // Edit controls
        ADD_NODE: 'N',
        ADD_LINK: 'L',
        DELETE: 'Delete',

        // Panel controls
        TOGGLE_LEFT_PANEL: 'Ctrl+1',
        TOGGLE_RIGHT_PANEL: 'Ctrl+2',
        TOGGLE_CONSOLE: 'Ctrl+`',

        // File operations
        SAVE: 'Ctrl+S',
        OPEN: 'Ctrl+O',
        EXPORT: 'Ctrl+E',

        // Other
        HELP: 'F1',
        SETTINGS: 'Ctrl+,',
        SEARCH: 'Ctrl+F'
    },

    // ================================
    // API ENDPOINTS (for future use)
    // ================================
    API: {
        BASE_URL: '',
        ENDPOINTS: {
            SAVE_TOPOLOGY: '/api/topology/save',
            LOAD_TOPOLOGY: '/api/topology/load',
            VALIDATE: '/api/validate',
            EXPORT: '/api/export'
        },
        TIMEOUT: 30000 // 30 seconds
    },

    // ================================
    // DEVELOPMENT MODE
    // ================================
    DEV: {
        ENABLED: false,
        DEBUG_MODE: false,
        VERBOSE_LOGGING: false,
        SHOW_FPS: false,
        SHOW_STATS: false
    }
};

/**
 * Get a configuration value by path
 * @param {string} path - Dot-separated path (e.g., 'OSPF.HELLO_INTERVAL')
 * @returns {*} Configuration value
 */
export function getConfig(path) {
    const keys = path.split('.');
    let value = CONFIG;

    for (const key of keys) {
        if (value && typeof value === 'object' && key in value) {
            value = value[key];
        } else {
            return undefined;
        }
    }

    return value;
}

/**
 * Set a configuration value by path
 * @param {string} path - Dot-separated path
 * @param {*} value - New value
 */
export function setConfig(path, value) {
    const keys = path.split('.');
    const lastKey = keys.pop();
    let obj = CONFIG;

    for (const key of keys) {
        if (!(key in obj)) {
            obj[key] = {};
        }
        obj = obj[key];
    }

    obj[lastKey] = value;
}

/**
 * Load configuration from localStorage
 */
export function loadConfig() {
    try {
        const saved = localStorage.getItem('ospf_config');
        if (saved) {
            const savedConfig = JSON.parse(saved);
            Object.assign(CONFIG, savedConfig);
        }
    } catch (error) {
        console.error('Error loading configuration:', error);
    }
}

/**
 * Save configuration to localStorage
 */
export function saveConfig() {
    try {
        localStorage.setItem('ospf_config', JSON.stringify(CONFIG));
    } catch (error) {
        console.error('Error saving configuration:', error);
    }
}

// Export default
export default CONFIG;
