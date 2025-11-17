/**
 * ========================================
 * LOGGING SYSTEM MODULE
 * OSPF Simulator Pro v5.0
 * ========================================
 */

import { CONFIG } from './config.js';
import { formatTime, createElement } from './utils.js';

// ================================
// LOGGER CLASS
// ================================

class Logger {
    constructor() {
        this.logs = [];
        this.maxLogs = CONFIG.UI.MAX_LOG_ENTRIES;
        this.level = CONFIG.LOGGING.DEFAULT_LEVEL;
        this.consoleEnabled = CONFIG.LOGGING.CONSOLE_ENABLED;
        this.logContainer = null;
        this.filters = {
            category: null,
            level: null,
            search: null
        };
    }

    /**
     * Initialize logger with DOM element
     * @param {HTMLElement} container - Log container element
     */
    init(container) {
        this.logContainer = container;
        this.render();
    }

    /**
     * Log debug message
     * @param {string} message - Log message
     * @param {string} category - Log category
     * @param {Object} data - Additional data
     */
    debug(message, category = 'System', data = null) {
        this.log('DEBUG', message, category, data);
    }

    /**
     * Log info message
     * @param {string} message - Log message
     * @param {string} category - Log category
     * @param {Object} data - Additional data
     */
    info(message, category = 'System', data = null) {
        this.log('INFO', message, category, data);
    }

    /**
     * Log warning message
     * @param {string} message - Log message
     * @param {string} category - Log category
     * @param {Object} data - Additional data
     */
    warn(message, category = 'System', data = null) {
        this.log('WARNING', message, category, data);
    }

    /**
     * Log error message
     * @param {string} message - Log message
     * @param {string} category - Log category
     * @param {Object} data - Additional data
     */
    error(message, category = 'System', data = null) {
        this.log('ERROR', message, category, data);
    }

    /**
     * Log critical message
     * @param {string} message - Log message
     * @param {string} category - Log category
     * @param {Object} data - Additional data
     */
    critical(message, category = 'System', data = null) {
        this.log('CRITICAL', message, category, data);
    }

    /**
     * Generic log method
     * @param {string} level - Log level
     * @param {string} message - Log message
     * @param {string} category - Log category
     * @param {Object} data - Additional data
     */
    log(level, message, category = 'System', data = null) {
        const logLevel = CONFIG.LOGGING.LEVELS[level] || 1;

        // Check if should log based on current level
        if (logLevel < this.level) return;

        const logEntry = {
            id: Date.now() + Math.random(),
            timestamp: new Date(),
            level,
            category,
            message,
            data
        };

        // Add to logs array
        this.logs.unshift(logEntry);

        // Trim logs if exceeds max
        if (this.logs.length > this.maxLogs) {
            this.logs = this.logs.slice(0, this.maxLogs);
        }

        // Console logging
        if (this.consoleEnabled) {
            this.logToConsole(logEntry);
        }

        // Update UI
        if (this.logContainer) {
            this.render();
        }

        // Emit event
        this.emit('log', logEntry);
    }

    /**
     * Log to browser console
     * @param {Object} logEntry - Log entry object
     */
    logToConsole(logEntry) {
        const { level, category, message, data } = logEntry;
        const prefix = `[${formatTime(logEntry.timestamp)}] [${category}]`;
        const output = data ? [prefix, message, data] : [prefix, message];

        switch (level) {
            case 'DEBUG':
                console.debug(...output);
                break;
            case 'INFO':
                console.info(...output);
                break;
            case 'WARNING':
                console.warn(...output);
                break;
            case 'ERROR':
            case 'CRITICAL':
                console.error(...output);
                break;
            default:
                console.log(...output);
        }
    }

    /**
     * Render logs to DOM
     */
    render() {
        if (!this.logContainer) return;

        const filteredLogs = this.getFilteredLogs();

        this.logContainer.innerHTML = '';

        if (filteredLogs.length === 0) {
            const noLogs = createElement('div', {
                class: 'no-data'
            }, [
                createElement('i', { class: 'fas fa-inbox' }),
                createElement('p', {}, 'No log entries')
            ]);
            this.logContainer.appendChild(noLogs);
            return;
        }

        filteredLogs.forEach(log => {
            const logElement = this.createLogElement(log);
            this.logContainer.appendChild(logElement);
        });
    }

    /**
     * Create log element
     * @param {Object} log - Log entry object
     * @returns {HTMLElement}
     */
    createLogElement(log) {
        const time = formatTime(log.timestamp, 'HH:mm:ss.SSS');
        const levelClass = log.level.toLowerCase();

        const logElement = createElement('div', {
            class: `log-entry ${levelClass}`,
            dataset: { logId: log.id }
        });

        const timeElement = createElement('span', { class: 'log-time' }, time);
        const categoryElement = createElement('span', { class: 'log-category' }, `[${log.category}]`);
        const messageElement = createElement('span', { class: 'log-message' }, log.message);

        logElement.appendChild(timeElement);
        logElement.appendChild(categoryElement);
        logElement.appendChild(messageElement);

        if (log.data) {
            logElement.title = JSON.stringify(log.data, null, 2);
        }

        return logElement;
    }

    /**
     * Get filtered logs
     * @returns {Array}
     */
    getFilteredLogs() {
        let filtered = [...this.logs];

        // Filter by category
        if (this.filters.category) {
            filtered = filtered.filter(log => log.category === this.filters.category);
        }

        // Filter by level
        if (this.filters.level) {
            filtered = filtered.filter(log => log.level === this.filters.level);
        }

        // Filter by search
        if (this.filters.search) {
            const search = this.filters.search.toLowerCase();
            filtered = filtered.filter(log =>
                log.message.toLowerCase().includes(search) ||
                log.category.toLowerCase().includes(search)
            );
        }

        return filtered;
    }

    /**
     * Set filter
     * @param {string} type - Filter type (category, level, search)
     * @param {string} value - Filter value
     */
    setFilter(type, value) {
        this.filters[type] = value;
        this.render();
    }

    /**
     * Clear all filters
     */
    clearFilters() {
        this.filters = {
            category: null,
            level: null,
            search: null
        };
        this.render();
    }

    /**
     * Clear all logs
     */
    clear() {
        this.logs = [];
        this.render();
        this.emit('clear');
    }

    /**
     * Export logs
     * @param {string} format - Export format (json, csv, text)
     * @returns {string}
     */
    export(format = 'json') {
        switch (format) {
            case 'json':
                return JSON.stringify(this.logs, null, 2);

            case 'csv':
                const headers = ['Timestamp', 'Level', 'Category', 'Message'];
                const rows = this.logs.map(log => [
                    formatTime(log.timestamp, 'YYYY-MM-DD HH:mm:ss'),
                    log.level,
                    log.category,
                    log.message
                ]);
                return [headers, ...rows].map(row => row.join(',')).join('\n');

            case 'text':
                return this.logs.map(log =>
                    `[${formatTime(log.timestamp)}] [${log.level}] [${log.category}] ${log.message}`
                ).join('\n');

            default:
                return '';
        }
    }

    /**
     * Import logs
     * @param {string} data - Log data
     * @param {string} format - Import format
     */
    import(data, format = 'json') {
        try {
            if (format === 'json') {
                const imported = JSON.parse(data);
                this.logs = imported.map(log => ({
                    ...log,
                    timestamp: new Date(log.timestamp)
                }));
                this.render();
                this.emit('import', { count: imported.length });
            }
        } catch (error) {
            this.error('Failed to import logs', 'System', error);
        }
    }

    /**
     * Get statistics
     * @returns {Object}
     */
    getStats() {
        const stats = {
            total: this.logs.length,
            byLevel: {},
            byCategory: {}
        };

        this.logs.forEach(log => {
            // Count by level
            stats.byLevel[log.level] = (stats.byLevel[log.level] || 0) + 1;

            // Count by category
            stats.byCategory[log.category] = (stats.byCategory[log.category] || 0) + 1;
        });

        return stats;
    }

    /**
     * Set log level
     * @param {number} level - Log level
     */
    setLevel(level) {
        this.level = level;
    }

    /**
     * Enable/disable console logging
     * @param {boolean} enabled - Enable flag
     */
    setConsoleLogging(enabled) {
        this.consoleEnabled = enabled;
    }

    /**
     * Event emitter
     * @param {string} event - Event name
     * @param {*} data - Event data
     */
    emit(event, data) {
        const customEvent = new CustomEvent(`logger:${event}`, { detail: data });
        document.dispatchEvent(customEvent);
    }

    /**
     * Add event listener
     * @param {string} event - Event name
     * @param {Function} callback - Callback function
     */
    on(event, callback) {
        document.addEventListener(`logger:${event}`, (e) => callback(e.detail));
    }
}

// ================================
// SINGLETON INSTANCE
// ================================

const logger = new Logger();

// ================================
// EXPORT
// ================================

export default logger;
export { Logger };
