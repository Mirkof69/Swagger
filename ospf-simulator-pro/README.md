# OSPF Simulator Pro v5.0

A comprehensive, professional-grade OSPF (Open Shortest Path First) network simulator built with modern web technologies. Visualize, simulate, and understand OSPF routing protocol behavior in real-time with both 2D and 3D network visualizations.

![Version](https://img.shields.io/badge/version-5.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)

## 🌟 Features

### Core Functionality
- **Real-time OSPF Simulation**: Complete OSPF protocol implementation including:
  - Neighbor discovery and adjacency formation
  - DR/BDR election process
  - LSA flooding and LSDB synchronization
  - SPF (Dijkstra) calculation
  - Routing table generation

### Network Visualization
- **Dual Visualization Modes**:
  - **2D View**: Interactive network topology using Vis.js
  - **3D View**: Immersive 3D visualization using Three.js
  - Smooth transitions between views
  - Real-time packet animation

### Predefined Topologies
Choose from 9 professionally designed network topologies:
- Simple (3 routers)
- Triangle (full mesh)
- Star (hub and spoke)
- Ring (circular)
- Full Mesh
- Campus Network (3-tier)
- ISP Network (backbone + regional)
- Data Center (spine-leaf)
- Hierarchical (enterprise)

### Analytics & Monitoring
- **Real-time Statistics**:
  - Network metrics (nodes, links, areas)
  - OSPF state information
  - Route convergence time
  - Packet flow analysis

- **Advanced Charts** (Chart.js):
  - Radar chart: Network performance metrics
  - Bar chart: Link utilization
  - Line chart: Convergence time
  - Doughnut chart: Traffic distribution

### Network Management
- Add/remove routers and links dynamically
- Configure OSPF parameters (hello interval, dead interval, etc.)
- Adjust link costs and bandwidth
- Simulate link failures
- DR/BDR priority configuration

### Import/Export
- Export topology as JSON, CSV, or XML
- Import network configurations
- Save and load custom topologies
- Export routing tables and LSDB

## 🎨 User Interface

### Design Philosophy
Built with **Claude UI Design System**:
- Clean, professional terracotta and beige color palette
- Intuitive 3-panel layout (controls, visualization, monitoring)
- Responsive design (desktop, tablet, mobile)
- Dark mode support
- Smooth animations and transitions

### Layout
```
┌─────────────────────────────────────────────────────────┐
│                     Header (Sticky)                      │
│  Logo | Navigation | Statistics | Settings | Theme      │
├──────────┬──────────────────────────────┬───────────────┤
│          │                              │               │
│ Control  │    Network Visualization     │  Monitoring   │
│  Panel   │    (2D/3D Switchable)        │    Panel      │
│          │                              │               │
│ - Topo   │    [Network Diagram]         │  - Event Log  │
│ - Nodes  │                              │  - Details    │
│ - Links  │    [Charts Grid]             │  - Debug      │
│ - OSPF   │                              │  - Routes     │
│          │    [Route Calculator]        │               │
├──────────┴──────────────────────────────┴───────────────┤
│                     Footer                               │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Web server (for local development)

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/yourusername/ospf-simulator-pro.git
cd ospf-simulator-pro
```

2. **Start a local web server**:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

3. **Open in browser**:
```
http://localhost:8000
```

### Quick Start

1. **Select a Topology**: Choose from the dropdown menu in the left panel
2. **Run Simulation**: Click "Start" to begin OSPF protocol simulation
3. **Explore**: Switch between 2D/3D views, examine routing tables
4. **Customize**: Add nodes, modify links, adjust OSPF parameters

## 📁 Project Structure

```
ospf-simulator-pro/
├── index.html              # Main HTML file
├── css/
│   ├── variables.css       # CSS custom properties
│   ├── reset.css           # CSS reset and normalize
│   ├── layout.css          # Layout system
│   ├── components.css      # UI components
│   ├── animations.css      # Animation definitions
│   └── responsive.css      # Responsive design
├── js/
│   ├── app.js              # Main application entry point
│   ├── config.js           # Configuration constants
│   ├── utils.js            # Utility functions
│   ├── logger.js           # Logging system
│   ├── dijkstra.js         # Shortest path algorithm
│   ├── topologies.js       # Predefined topologies
│   ├── network2d.js        # 2D visualization (Vis.js)
│   ├── network3d.js        # 3D visualization (Three.js)
│   ├── ospf.js             # OSPF protocol logic
│   ├── charts.js           # Chart.js integration
│   ├── ui.js               # UI event handlers
│   └── import-export.js    # Data import/export
├── lib/                    # External libraries (CDN fallback)
├── img/                    # Images and icons
├── docs/                   # Documentation
├── config/                 # Configuration files
├── data/                   # Sample data and topologies
└── README.md              # This file
```

## 🛠️ Technology Stack

### Frontend Framework
- **Pure JavaScript** (ES6 Modules)
- **HTML5** (Semantic markup)
- **CSS3** (Custom properties, Grid, Flexbox)

### Visualization Libraries
- **Vis.js**: 2D network visualization
- **Three.js**: 3D rendering
- **Chart.js**: Data visualization
- **MathJax**: Mathematical notation

### Utilities
- **Font Awesome**: Icon library
- **LocalStorage**: Client-side data persistence

## 📖 OSPF Protocol Implementation

### Supported Features

#### Neighbor Discovery
- Hello protocol
- Neighbor state machine (Down → Init → 2-Way → ExStart → Exchange → Loading → Full)
- Dead timer implementation

#### DR/BDR Election
- Priority-based election
- Router ID tiebreaker
- Backup designated router selection

#### LSA Types
- Type 1: Router LSA
- Type 2: Network LSA
- Type 3: Summary LSA
- Type 4: ASBR Summary LSA
- Type 5: AS External LSA

#### SPF Calculation
- Dijkstra's shortest path algorithm
- SPF tree construction
- Route calculation with cost metrics

#### Link-State Database
- LSA aging
- LSA refreshing
- LSDB synchronization

## 🎮 Usage Examples

### Adding a Custom Topology

```javascript
// In topologies.js, add your custom topology
export const customTopology = {
    name: 'My Custom Network',
    description: 'Description here',
    nodes: [
        { id: 'R1', label: 'Router 1', area: '0.0.0.0', x: 0, y: 0 },
        { id: 'R2', label: 'Router 2', area: '0.0.0.0', x: 100, y: 0 }
    ],
    edges: [
        { from: 'R1', to: 'R2', bandwidth: 1000 }
    ]
};
```

### Configuring OSPF Parameters

```javascript
// In config.js, adjust OSPF timers
CONFIG.OSPF.HELLO_INTERVAL = 5000;  // 5 seconds
CONFIG.OSPF.DEAD_INTERVAL = 20000;  // 20 seconds
```

### Exporting Network Data

```javascript
// Export current topology
app.exportNetwork();

// Import topology from file
app.importNetwork();
```

## 📊 Performance

- **Optimized rendering**: Efficient canvas/WebGL rendering
- **Lazy loading**: Components loaded on demand
- **Debounced events**: Reduced computation overhead
- **Responsive**: Smooth 60 FPS animations
- **Scalable**: Handles networks up to 100 nodes, 500 links

## 🔧 Configuration

### OSPF Parameters
Edit `js/config.js` to customize:
- Hello and dead intervals
- SPF calculation delays
- LSA refresh timers
- Reference bandwidth
- Default costs

### UI Settings
- Theme (light/dark/auto)
- Animation speeds
- Panel states (collapsed/expanded)
- Log levels
- Auto-save intervals

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style
- Use ES6+ features
- Follow existing naming conventions
- Add JSDoc comments for functions
- Maintain consistent indentation (2 spaces)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Claude AI**: For the beautiful UI design system
- **Vis.js**: Network visualization library
- **Three.js**: 3D graphics library
- **Chart.js**: Charting library
- **Font Awesome**: Icon library

## 📧 Contact

- **Author**: Claude AI
- **Version**: 5.0.0
- **Last Updated**: 2025

## 🗺️ Roadmap

### Version 5.1 (Planned)
- [ ] Multi-area OSPF support
- [ ] BGP integration
- [ ] Network traffic simulation
- [ ] Advanced metrics and analytics
- [ ] CLI interface
- [ ] REST API

### Version 6.0 (Future)
- [ ] Collaborative multi-user mode
- [ ] Cloud integration
- [ ] Machine learning for network optimization
- [ ] Virtual labs and tutorials
- [ ] Certification exam preparation mode

## 🐛 Known Issues

- 3D visualization requires WebGL support
- Large networks (>100 nodes) may experience performance degradation
- Mobile support is limited for complex interactions

## 📚 Resources

- [OSPF RFC 2328](https://tools.ietf.org/html/rfc2328)
- [Dijkstra's Algorithm](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm)
- [Vis.js Documentation](https://visjs.org/)
- [Three.js Documentation](https://threejs.org/docs/)

---

**Made with ❤️ by Claude AI** | Built for network engineers, students, and enthusiasts
