const fs = require('fs');
const file = 'c:/Users/User/.gemini/antigravity/scratch/sat-pointer-admin - Ver3/app.js';
let content = fs.readFileSync(file, 'utf8');

// 1. renderLiveViewer
content = content.replace(
    /onclick=\"app\.toggleProjectTree\('\$\{p\.id\}'\)\">\s*<i data-feather=\"\$\{isExpanded \? 'chevron-down' : 'chevron-right'\}\" style=\"width:14px; color:\$\{isExpanded \? 'var\(--primary\)' : '#94a3b8'\}\;\"><\/i>\s*<i data-feather=\"box\" style=\"width:16px; color:\$\{isExpanded \? 'var\(--primary\)' : '#64748b'\}\;\"><\/i>\s*<span>\$\{p\.name\}<\/span>\s*<\/div>/,
    `onclick="app.toggleProjectTree('\${p.id}')">
                        <i data-feather="\${isExpanded ? 'chevron-down' : 'chevron-right'}" style="width:14px; color:\${isExpanded ? 'var(--primary)' : '#94a3b8'};"></i>
                        <i data-feather="box" style="width:16px; color:\${isExpanded ? 'var(--primary)' : '#64748b'};"></i> 
                        <span style="flex-grow: 1;">\${p.name}</span>
                        <button class="btn btn-xxs btn-outline flex-align-center" onclick="event.stopPropagation(); app.showProjectWizard('\${p.id}')" style="padding: 2px 6px;">
                            <i data-feather="settings" style="width:12px; margin-right:4px;"></i> 설정
                        </button>
                    </div>`
);

// 2. showProjectWizard
content = content.replace(
    /showProjectWizard\(projectId = null\) \{\s*document\.getElementById\('project-list-container'\)\.style\.display = 'none';\s*document\.getElementById\('project-setup-wizard'\)\.style\.display = 'block';/,
    `showProjectWizard(projectId = null) {
        document.getElementById('modal-project-wizard').style.display = 'flex';`
);

// 3. hideProjectWizard
content = content.replace(
    /hideProjectWizard\(\) \{\s*document\.getElementById\('project-list-container'\)\.style\.display = 'block';\s*document\.getElementById\('project-setup-wizard'\)\.style\.display = 'none';\s*\}/,
    `hideProjectWizard() {
        document.getElementById('modal-project-wizard').style.display = 'none';
    }`
);

// 4. finishSetup
content = content.replace(
    /alert\(\`'\$\{this\.selectedFieldName\}' 현장 설정이 저장되었습니다\.\`\);\s*this\.hideProjectWizard\(\);\s*this\.renderDashboard\(\);\s*this\.renderProjectMasterList\(\);/,
    `alert(\`'\${this.selectedFieldName}' 현장 설정이 저장되었습니다.\`);
        this.hideProjectWizard();
        this.renderLiveViewer();
        this.updateDeviceEntities();
        this.renderDashboard();`
);

fs.writeFileSync(file, content, 'utf8');
console.log('app.js successfully updated.');
