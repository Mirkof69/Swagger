/**
 * ========================================
 * UTILITY FUNCTIONS MODULE
 * OSPF Simulator Pro v5.0
 * ========================================
 */

import { CONFIG } from './config.js';

// ================================
// DOM UTILITIES
// ================================

/**
 * Get element by ID
 * @param {string} id - Element ID
 * @returns {HTMLElement|null}
 */
export function $(id) {
    return document.getElementById(id);
}

/**
 * Query selector
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - Parent element
 * @returns {HTMLElement|null}
 */
export function qs(selector, parent = document) {
    return parent.querySelector(selector);
}

/**
 * Query selector all
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - Parent element
 * @returns {NodeList}
 */
export function qsa(selector, parent = document) {
    return parent.querySelectorAll(selector);
}

/**
 * Create element with attributes
 * @param {string} tag - HTML tag
 * @param {Object} attrs - Attributes object
 * @param {string|HTMLElement} content - Content or child elements
 * @returns {HTMLElement}
 */
export function createElement(tag, attrs = {}, content = '') {
    const element = document.createElement(tag);

    Object.entries(attrs).forEach(([key, value]) => {
        if (key === 'class') {
            element.className = value;
        } else if (key === 'dataset') {
            Object.entries(value).forEach(([dataKey, dataValue]) => {
                element.dataset[dataKey] = dataValue;
            });
        } else if (key.startsWith('on')) {
            element.addEventListener(key.substring(2).toLowerCase(), value);
        } else {
            element.setAttribute(key, value);
        }
    });

    if (typeof content === 'string') {
        element.textContent = content;
    } else if (content instanceof HTMLElement) {
        element.appendChild(content);
    } else if (Array.isArray(content)) {
        content.forEach(child => {
            if (child instanceof HTMLElement) {
                element.appendChild(child);
            }
        });
    }

    return element;
}

/**
 * Add event listener with delegation
 * @param {HTMLElement} parent - Parent element
 * @param {string} event - Event name
 * @param {string} selector - CSS selector
 * @param {Function} handler - Event handler
 */
export function delegate(parent, event, selector, handler) {
    parent.addEventListener(event, (e) => {
        const target = e.target.closest(selector);
        if (target) {
            handler.call(target, e);
        }
    });
}

// ================================
// STRING UTILITIES
// ================================

/**
 * Generate unique ID
 * @param {string} prefix - ID prefix
 * @returns {string}
 */
export function generateId(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Format number with thousand separators
 * @param {number} num - Number to format
 * @returns {string}
 */
export function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Truncate string
 * @param {string} str - String to truncate
 * @param {number} maxLen - Maximum length
 * @param {string} suffix - Suffix to add
 * @returns {string}
 */
export function truncate(str, maxLen = 50, suffix = '...') {
    if (str.length <= maxLen) return str;
    return str.substring(0, maxLen - suffix.length) + suffix;
}

/**
 * Capitalize first letter
 * @param {string} str - String to capitalize
 * @returns {string}
 */
export function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Convert camelCase to kebab-case
 * @param {string} str - String to convert
 * @returns {string}
 */
export function kebabCase(str) {
    return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
}

/**
 * Convert snake_case to camelCase
 * @param {string} str - String to convert
 * @returns {string}
 */
export function camelCase(str) {
    return str.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
}

// ================================
// DATE/TIME UTILITIES
// ================================

/**
 * Format timestamp
 * @param {Date|number} date - Date object or timestamp
 * @param {string} format - Format string
 * @returns {string}
 */
export function formatTime(date = new Date(), format = 'HH:mm:ss') {
    const d = date instanceof Date ? date : new Date(date);

    const pad = (n) => n.toString().padStart(2, '0');

    const replacements = {
        'YYYY': d.getFullYear(),
        'MM': pad(d.getMonth() + 1),
        'DD': pad(d.getDate()),
        'HH': pad(d.getHours()),
        'mm': pad(d.getMinutes()),
        'ss': pad(d.getSeconds()),
        'SSS': d.getMilliseconds().toString().padStart(3, '0')
    };

    return format.replace(/YYYY|MM|DD|HH|mm|ss|SSS/g, match => replacements[match]);
}

/**
 * Get relative time string
 * @param {Date|number} date - Date object or timestamp
 * @returns {string}
 */
export function getRelativeTime(date) {
    const d = date instanceof Date ? date : new Date(date);
    const now = new Date();
    const diff = now - d;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return formatTime(d, 'YYYY-MM-DD');
}

/**
 * Format duration in milliseconds
 * @param {number} ms - Duration in milliseconds
 * @returns {string}
 */
export function formatDuration(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) {
        return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
    } else if (minutes > 0) {
        return `${minutes}m ${seconds % 60}s`;
    } else {
        return `${seconds}s`;
    }
}

// ================================
// VALIDATION UTILITIES
// ================================

/**
 * Validate IP address
 * @param {string} ip - IP address string
 * @returns {boolean}
 */
export function isValidIP(ip) {
    return CONFIG.VALIDATION.IP_REGEX.test(ip);
}

/**
 * Validate router ID
 * @param {string} routerId - Router ID string
 * @returns {boolean}
 */
export function isValidRouterId(routerId) {
    return CONFIG.VALIDATION.ROUTER_ID_REGEX.test(routerId);
}

/**
 * Validate area ID
 * @param {string} areaId - Area ID string
 * @returns {boolean}
 */
export function isValidAreaId(areaId) {
    return CONFIG.VALIDATION.AREA_ID_REGEX.test(areaId);
}

/**
 * Validate node name
 * @param {string} name - Node name
 * @returns {boolean}
 */
export function isValidNodeName(name) {
    return CONFIG.VALIDATION.NODE_NAME_REGEX.test(name);
}

/**
 * Validate number range
 * @param {number} value - Value to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {boolean}
 */
export function isInRange(value, min, max) {
    return value >= min && value <= max;
}

// ================================
// NETWORK UTILITIES
// ================================

/**
 * Calculate OSPF cost from bandwidth
 * @param {number} bandwidth - Bandwidth in Mbps
 * @param {number} referenceBandwidth - Reference bandwidth in bps
 * @returns {number}
 */
export function calculateCost(bandwidth, referenceBandwidth = CONFIG.OSPF.DEFAULT_REFERENCE_BANDWIDTH) {
    const bw = bandwidth * 1000000; // Convert Mbps to bps
    return Math.max(1, Math.floor(referenceBandwidth / bw));
}

/**
 * Convert IP address to integer
 * @param {string} ip - IP address
 * @returns {number}
 */
export function ipToInt(ip) {
    return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet), 0) >>> 0;
}

/**
 * Convert integer to IP address
 * @param {number} int - Integer representation
 * @returns {string}
 */
export function intToIp(int) {
    return [
        (int >>> 24) & 0xFF,
        (int >>> 16) & 0xFF,
        (int >>> 8) & 0xFF,
        int & 0xFF
    ].join('.');
}

/**
 * Generate random IP address in range
 * @param {string} prefix - IP prefix (e.g., '10.0')
 * @returns {string}
 */
export function generateRandomIP(prefix = '10.0') {
    const parts = prefix.split('.');
    while (parts.length < 4) {
        parts.push(Math.floor(Math.random() * 256));
    }
    return parts.join('.');
}

/**
 * Calculate subnet mask from CIDR
 * @param {number} cidr - CIDR notation (e.g., 24)
 * @returns {string}
 */
export function cidrToMask(cidr) {
    const mask = -1 << (32 - cidr);
    return intToIp(mask);
}

// ================================
// DATA STRUCTURE UTILITIES
// ================================

/**
 * Deep clone object
 * @param {*} obj - Object to clone
 * @returns {*}
 */
export function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj.getTime());
    if (obj instanceof Array) return obj.map(item => deepClone(item));
    if (obj instanceof Object) {
        const cloned = {};
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                cloned[key] = deepClone(obj[key]);
            }
        }
        return cloned;
    }
}

/**
 * Deep merge objects
 * @param {Object} target - Target object
 * @param {...Object} sources - Source objects
 * @returns {Object}
 */
export function deepMerge(target, ...sources) {
    if (!sources.length) return target;
    const source = sources.shift();

    if (isObject(target) && isObject(source)) {
        for (const key in source) {
            if (isObject(source[key])) {
                if (!target[key]) Object.assign(target, { [key]: {} });
                deepMerge(target[key], source[key]);
            } else {
                Object.assign(target, { [key]: source[key] });
            }
        }
    }

    return deepMerge(target, ...sources);
}

/**
 * Check if value is object
 * @param {*} item - Value to check
 * @returns {boolean}
 */
export function isObject(item) {
    return item && typeof item === 'object' && !Array.isArray(item);
}

/**
 * Get nested property value
 * @param {Object} obj - Object
 * @param {string} path - Property path (e.g., 'a.b.c')
 * @param {*} defaultValue - Default value if not found
 * @returns {*}
 */
export function getNestedValue(obj, path, defaultValue = undefined) {
    const keys = path.split('.');
    let value = obj;

    for (const key of keys) {
        if (value && typeof value === 'object' && key in value) {
            value = value[key];
        } else {
            return defaultValue;
        }
    }

    return value;
}

/**
 * Set nested property value
 * @param {Object} obj - Object
 * @param {string} path - Property path
 * @param {*} value - Value to set
 */
export function setNestedValue(obj, path, value) {
    const keys = path.split('.');
    const lastKey = keys.pop();
    let current = obj;

    for (const key of keys) {
        if (!(key in current)) {
            current[key] = {};
        }
        current = current[key];
    }

    current[lastKey] = value;
}

// ================================
// ARRAY UTILITIES
// ================================

/**
 * Remove item from array
 * @param {Array} arr - Array
 * @param {*} item - Item to remove
 * @returns {Array}
 */
export function removeItem(arr, item) {
    const index = arr.indexOf(item);
    if (index > -1) {
        arr.splice(index, 1);
    }
    return arr;
}

/**
 * Shuffle array
 * @param {Array} arr - Array to shuffle
 * @returns {Array}
 */
export function shuffle(arr) {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

/**
 * Get unique values from array
 * @param {Array} arr - Array
 * @returns {Array}
 */
export function unique(arr) {
    return [...new Set(arr)];
}

/**
 * Group array by property
 * @param {Array} arr - Array of objects
 * @param {string|Function} key - Property name or function
 * @returns {Object}
 */
export function groupBy(arr, key) {
    return arr.reduce((result, item) => {
        const group = typeof key === 'function' ? key(item) : item[key];
        (result[group] = result[group] || []).push(item);
        return result;
    }, {});
}

// ================================
// DEBOUNCE/THROTTLE UTILITIES
// ================================

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function}
 */
export function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in ms
 * @returns {Function}
 */
export function throttle(func, limit = 300) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ================================
// COLOR UTILITIES
// ================================

/**
 * Convert hex color to RGB
 * @param {string} hex - Hex color code
 * @returns {Object}
 */
export function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

/**
 * Convert RGB to hex color
 * @param {number} r - Red (0-255)
 * @param {number} g - Green (0-255)
 * @param {number} b - Blue (0-255)
 * @returns {string}
 */
export function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(x => {
        const hex = x.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    }).join('');
}

/**
 * Generate random color
 * @returns {string}
 */
export function randomColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}

// ================================
// STORAGE UTILITIES
// ================================

/**
 * Save to localStorage
 * @param {string} key - Storage key
 * @param {*} value - Value to save
 */
export function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

/**
 * Load from localStorage
 * @param {string} key - Storage key
 * @param {*} defaultValue - Default value if not found
 * @returns {*}
 */
export function loadFromStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return defaultValue;
    }
}

/**
 * Remove from localStorage
 * @param {string} key - Storage key
 */
export function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
    }
}

/**
 * Clear all localStorage
 */
export function clearStorage() {
    try {
        localStorage.clear();
        return true;
    } catch (error) {
        console.error('Error clearing localStorage:', error);
        return false;
    }
}

// ================================
// DOWNLOAD UTILITIES
// ================================

/**
 * Download data as file
 * @param {string} data - File data
 * @param {string} filename - File name
 * @param {string} mimeType - MIME type
 */
export function downloadFile(data, filename, mimeType = 'text/plain') {
    const blob = new Blob([data], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = createElement('a', {
        href: url,
        download: filename
    });
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Download JSON data
 * @param {Object} data - Data to download
 * @param {string} filename - File name
 */
export function downloadJSON(data, filename = 'data.json') {
    const json = JSON.stringify(data, null, 2);
    downloadFile(json, filename, 'application/json');
}

/**
 * Download CSV data
 * @param {Array} data - Array of objects
 * @param {string} filename - File name
 */
export function downloadCSV(data, filename = 'data.csv') {
    if (data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csv = [
        headers.join(','),
        ...data.map(row => headers.map(header => {
            const value = row[header];
            return typeof value === 'string' && value.includes(',')
                ? `"${value}"`
                : value;
        }).join(','))
    ].join('\n');

    downloadFile(csv, filename, 'text/csv');
}

// ================================
// MATH UTILITIES
// ================================

/**
 * Clamp value between min and max
 * @param {number} value - Value to clamp
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number}
 */
export function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

/**
 * Linear interpolation
 * @param {number} a - Start value
 * @param {number} b - End value
 * @param {number} t - Interpolation factor (0-1)
 * @returns {number}
 */
export function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
}

/**
 * Map value from one range to another
 * @param {number} value - Input value
 * @param {number} inMin - Input minimum
 * @param {number} inMax - Input maximum
 * @param {number} outMin - Output minimum
 * @param {number} outMax - Output maximum
 * @returns {number}
 */
export function mapRange(value, inMin, inMax, outMin, outMax) {
    return outMin + (outMax - outMin) * (value - inMin) / (inMax - inMin);
}

/**
 * Round to decimal places
 * @param {number} value - Value to round
 * @param {number} decimals - Number of decimal places
 * @returns {number}
 */
export function roundTo(value, decimals = 2) {
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
}

// Export all utilities as default
export default {
    $, qs, qsa, createElement, delegate,
    generateId, formatNumber, truncate, capitalize, kebabCase, camelCase,
    formatTime, getRelativeTime, formatDuration,
    isValidIP, isValidRouterId, isValidAreaId, isValidNodeName, isInRange,
    calculateCost, ipToInt, intToIp, generateRandomIP, cidrToMask,
    deepClone, deepMerge, isObject, getNestedValue, setNestedValue,
    removeItem, shuffle, unique, groupBy,
    debounce, throttle,
    hexToRgb, rgbToHex, randomColor,
    saveToStorage, loadFromStorage, removeFromStorage, clearStorage,
    downloadFile, downloadJSON, downloadCSV,
    clamp, lerp, mapRange, roundTo
};
