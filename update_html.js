const fs = require('fs');
const file = 'c:/Users/User/.gemini/antigravity/scratch/sat-pointer-admin - Ver3/index.html';
let content = fs.readFileSync(file, 'utf8');

// 1. Remove project management nav item
content = content.replace(/<div class=\"nav-item\" onclick=\"app\.navigateTo\('project-management-view'\)\" id=\"nav-projects\">[\s\S]*?<\/div>/, '');

// 2. Extract wizard and remove section 2
const wizardMatch = content.match(/<div id=\"project-setup-wizard\" style=\"display: none; height: 100%;\">([\s\S]*?)<\/div>\s*<\/section>/);
if (!wizardMatch) { console.error('wizard not found'); process.exit(1); }
const wizardContent = wizardMatch[1];

// Remove section 2 entirely
content = content.replace(/<!-- Section 2\. 프로젝트 관리 \(Operation Setup\) -->[\s\S]*?<\/section>/, '');

// 3. Add modal wizard at the end of the file, just before <div id=\"modal-add-device\"
const modalWizardHtml = `
    <!-- 프로젝트 마법사 모달 -->
    <div id="modal-project-wizard" class="modal-overlay" style="display: none; z-index: 1000; background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(4px);">
        <div class="modal-card" style="width: 90vw; max-width: 1400px; height: 85vh; border-radius: 24px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);">
            <div class="modal-header flex-between p-6 border-b bg-white">
                <h2 class="text-xl font-bold" id="wizard-title">프로젝트 설정 및 기기 전송</h2>
                <button class="icon-btn" onclick="app.hideProjectWizard()"><i data-feather="x"></i></button>
            </div>
            <div class="modal-body bg-gray-50" style="flex-grow: 1; overflow-y: auto; padding: 24px;">
                ${wizardContent.replace(/<div class=\"flex-between mb-6\">[\s\S]*?<h3 class=\"text-lg font-bold\" id=\"wizard-title\">프로젝트 설정 및 기기 전송<\/h3>\s*<\/div>/, '')}
            </div>
        </div>
    </div>
`;
content = content.replace('<!-- Modals -->', '<!-- Modals -->\n' + modalWizardHtml);

// 4. Update viewer header with + button
const viewerHeaderTarget = `<div class="viewer-header p-4 border-b">
                                <div class="flex-align-center gap-3">
                                    <button class="btn btn-sm btn-outline p-0 flex-center" style="width: 34px; height: 34px; border-radius: 6px; border-color: #ddd;" onclick="app.handleViewerBack()">
                                        <i data-feather="arrow-left" style="width: 18px; color: #333;"></i>
                                    </button>
                                    <div>
                                        <h3 class="text-sm font-bold leading-tight">통합 관제 프로젝트</h3>
                                        <div class="text-xxs text-gray-400 mt-0.5">전체 현장 시점 초기화</div>
                                    </div>
                                </div>
                            </div>`;
const viewerHeaderReplace = `<div class="viewer-header p-4 border-b flex-between">
                                <div class="flex-align-center gap-3">
                                    <button class="btn btn-sm btn-outline p-0 flex-center" style="width: 34px; height: 34px; border-radius: 6px; border-color: #ddd;" onclick="app.handleViewerBack()">
                                        <i data-feather="arrow-left" style="width: 18px; color: #333;"></i>
                                    </button>
                                    <div>
                                        <h3 class="text-sm font-bold leading-tight">통합 관제 프로젝트</h3>
                                        <div class="text-xxs text-gray-400 mt-0.5">전체 현장 시점 초기화</div>
                                    </div>
                                </div>
                                <button class="btn btn-sm btn-primary flex-center" style="width:34px; height:34px; padding:0; border-radius:6px;" onclick="app.showProjectWizard()" title="신규 현장 등록">
                                    <i data-feather="plus" style="width: 16px;"></i>
                                </button>
                            </div>`;
content = content.replace(viewerHeaderTarget, viewerHeaderReplace);

fs.writeFileSync(file, content, 'utf8');
console.log('index.html successfully updated.');
