const fs = require('fs');
const file = 'c:/Users/User/.gemini/antigravity/scratch/sat-pointer-admin - Ver3/app.js';
let content = fs.readFileSync(file, 'utf8');

const cleanerRenderHtml = `
            return \`
                <div class="project-folder mb-2">
                    <!-- Project Root -->
                    <div class="project-root-item flex-align-center gap-2 font-bold text-sm p-2 rounded-md cursor-pointer transition-all \${isExpanded ? 'bg-blue-50 text-primary' : 'hover:bg-gray-50'}" 
                         onclick="app.toggleProjectTree('\${p.id}')">
                        <i data-feather="\${isExpanded ? 'chevron-down' : 'chevron-right'}" style="width:14px; color:\${isExpanded ? 'var(--primary)' : '#94a3b8'};"></i>
                        <i data-feather="box" style="width:16px; color:\${isExpanded ? 'var(--primary)' : '#64748b'};"></i> 
                        <span style="flex-grow: 1;">\${p.name}</span>
                        <button class="settings-btn btn btn-xxs btn-outline flex-align-center" onclick="event.stopPropagation(); app.showProjectWizard('\${p.id}')" style="padding: 2px 6px;">
                            <i data-feather="settings" style="width:12px; margin-right:4px;"></i> 설정
                        </button>
                    </div>
                    
                    <div class="ml-6 border-l border-gray-100 pl-4 space-y-4 overflow-hidden" 
                         style="display: \${isExpanded ? 'block' : 'none'}; padding-top: 10px; padding-bottom: 10px;">
                        
                        <!-- 1. Design Models -->
                        <div>
                            <div class="flex-align-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2 opacity-70">3D 설계 모델</div>
                            <div class="space-y-0.5">
                                \${p.modelGroups.design.map(m => {
                                    const isActive = this.selectedModelName === m.name;
                                    return \`
                                        <div class="model-item flex-between gap-2 text-xs py-1.5 px-2 rounded-md transition-all cursor-pointer \${isActive ? 'active' : 'text-gray-500'}" 
                                             onclick="app.selectModel('\${m.name}')">
                                            <div class="flex-align-center gap-2">
                                                <i data-feather="file-text" style="width:11px; opacity:0.6;"></i>
                                                <span>\${m.name}</span>
                                            </div>
                                            <span class="text-[9px] opacity-40">\${m.date}</span>
                                        </div>
                                    \`;
                                }).join('')}
                            </div>
                        </div>

                        <!-- 2. Survey Models -->
                        <div>
                            <div class="flex-align-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2 opacity-70">현장 측량 모델</div>
                            <div class="space-y-0.5">
                                \${p.modelGroups.survey.map(m => {
                                    const isActive = this.selectedModelName === m.name;
                                    return \`
                                        <div class="model-item flex-between gap-2 text-xs py-1.5 px-2 rounded-md transition-all cursor-pointer \${isActive ? 'active' : 'text-gray-500'}" 
                                             onclick="app.selectModel('\${m.name}')">
                                            <div class="flex-align-center gap-2">
                                                <i data-feather="image" style="width:11px; opacity:0.6;"></i>
                                                <span>\${m.name}</span>
                                            </div>
                                            <span class="text-[9px] opacity-40">\${m.date}</span>
                                        </div>
                                    \`;
                                }).join('')}
                            </div>
                        </div>

                        <!-- 3. Devices -->
                        <div>
                            <div class="flex-align-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2 opacity-70">투입 장비 현황</div>
                            <div class="space-y-0.5">
                                \${devicesInProject.map(d => \`
                                    <div class="device-item flex-align-center gap-2 text-xs py-1.5 px-2 text-gray-500">
                                        <div class="pulse-dot" style="background:\${d.status === '연결됨' ? 'var(--success)' : 'var(--border)'};"></div>
                                        <span class="font-medium">\${d.id}</span>
                                        <span class="text-[10px] text-gray-300 ml-auto">\${d.worker}</span>
                                    </div>
                                \`).join('')}
                                \${devicesInProject.length === 0 ? '<div class="text-[10px] text-gray-300 italic px-2">배정 장비 없음</div>' : ''}
                            </div>
                        </div>
                    </div>
                </div>
            \`;`;

const oldRenderHtmlRegex = /return \`[\s\S]*?<div class=\"project-folder mb-2\">[\s\S]*?<!-- Project Root -->[\s\S]*?<\/div>[\s\S]*?<div class=\"ml-6 border-l-2 border-blue-50 pl-4 space-y-4 overflow-hidden\"[\s\S]*?<\/div>[\s\S]*?<\/div>[\s\S]*?\`;/;
content = content.replace(oldRenderHtmlRegex, cleanerRenderHtml);

fs.writeFileSync(file, content, 'utf8');
console.log('app.js successfully updated with cleaner sidebar.');
