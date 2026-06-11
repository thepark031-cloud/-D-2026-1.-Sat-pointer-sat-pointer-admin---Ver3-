const fs = require('fs');
const file = 'c:/Users/User/.gemini/antigravity/scratch/sat-pointer-admin - Ver3/style.css';
const css = `
/* --- Live Viewer Sidebar Refinement --- */
.project-folder {
    border-radius: var(--radius);
    transition: var(--transition);
}
.project-root-item {
    position: relative;
    padding: 10px 12px !important;
}
.project-root-item .settings-btn {
    opacity: 0;
    transform: scale(0.9);
    transition: var(--transition);
}
.project-root-item:hover .settings-btn {
    opacity: 1;
    transform: scale(1);
}
.model-item, .device-item {
    position: relative;
    padding: 8px 12px;
    border-radius: var(--radius-sm);
    transition: var(--transition);
}
.model-item:hover, .device-item:hover {
    background: rgba(37, 99, 235, 0.04);
}
.model-item.active {
    background: var(--primary-light) !important;
    color: var(--primary) !important;
    font-weight: 700;
}
.pulse-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
}
.sidebar-footer {
    background: white;
    border-top: 1px solid var(--border);
}
.device-visibility-toggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    background: #f8fafc;
    border-radius: var(--radius);
    border: 1px solid var(--border-light);
}
`;
fs.appendFileSync(file, css);
console.log('CSS appended successfully.');
