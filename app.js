/**
 * Consolidated Project Management & Live Viewer Integration
 */

// --- Supabase Config ---
const SUPABASE_URL = 'https://zbldmlnsadiohexkcfax.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpibGRtbG5zYWRpb2hleGtjZmF4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwMTkyMzUsImV4cCI6MjA5MzU5NTIzNX0.-mAc_RUKlUsQaYgwxaT6RaUj790Xc6kNcVWXaXJjqc0'; // 여기에 anon 키를 입력해주세요.

let _supabase = null;
try {
    if (typeof supabase !== 'undefined' && SUPABASE_URL.includes('supabase.co')) {
        _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
} catch (e) {
    console.warn('Supabase initialization failed.', e);
}

// --- Mock Data ---
const WORKER_LIST = [
    { id: 'w1', name: '김철수', phone: '010-1234-5678', role: 'worker', status: '가용' },
    { id: 'w2', name: '이영희', phone: '010-2345-6789', role: 'worker', status: '가용' },
    { id: 'w3', name: '박지민', phone: '010-3456-7890', role: 'admin', status: '현장투입' },
    { id: 'w4', name: '최동현', phone: '010-4567-8901', role: 'worker', status: '가용' },
    { id: 'w5', name: '정우성', phone: '010-5678-9012', role: 'admin', status: '현장투입' }
];

const PROJECT_LIST = [
    {
        id: 'p1', name: '[충남] 대산-당진 시공 2공구', status: '활성', createdAt: '2024-04-01',
        lat: 36.9532, lon: 126.5421, region: '충남 서산시',
        modelGroups: {
            design: [
                { name: '원지형 모델', date: '2024-04-01' },
                { name: '전면 BIM 설계 v1.2', date: '2024-04-25' }
            ],
            survey: [
                { name: '본태 측량 (착공전)', date: '2024-04-02' },
                { name: '중간태 5차 드론측량', date: '2024-04-28' }
            ]
        },
        config: { coord: 'KOREA 중부 (5186)', geoid: '국가18 (KNGeoid18)', epoch: 5, pdop: 3.0, tolh: 0.03, tolv: 0.05, quality: 'FLOAT', interval: 1.0 }
    },
    {
        id: 'p2', name: '[수도권] A공구 도로 지하매설물 공사', status: '활성', createdAt: '2024-04-05',
        lat: 37.5665, lon: 126.9780, region: '서울/경기',
        modelGroups: {
            design: [{ name: '지하매설물 통합BIM', date: '2024-04-20' }],
            survey: [{ name: '현장 본태 측량', date: '2024-04-06' }]
        },
        config: { coord: 'KOREA 중부 (5186)', geoid: '국가18 (KNGeoid18)', epoch: 5, pdop: 3.0, tolh: 0.03, tolv: 0.05, quality: 'FLOAT', interval: 1.0 }
    },
    {
        id: 'p3', name: '[강원] B지구 스마트 교량 건설현장', status: '활성', createdAt: '2024-04-10',
        lat: 37.8228, lon: 128.1555, region: '강원도 삼척시',
        modelGroups: {
            design: [
                { name: '교량 설계모델 v2', date: '2024-04-22' },
                { name: '주변 지형 모델', date: '2024-04-15' }
            ],
            survey: [
                { name: '본태 측량', date: '2024-04-11' },
                { name: '8회차 시공 측량', date: '2024-04-28' }
            ]
        },
        config: { coord: 'KOREA 중부 (5186)', geoid: '국가18 (KNGeoid18)', epoch: 5, pdop: 3.0, tolh: 0.03, tolv: 0.05, quality: 'FLOAT', interval: 1.0 }
    }
];

let INITIAL_DEVICES = [
    { id: 'SP-Alpha-1', serial: 'SN-2024-001', worker: '김철수', phone: '010-1234-5678', project: '[수도권] A공구 도로 지하매설물 공사', status: '연결됨', rtk: 'FIX', battery: 85, lastComm: '방금 전', calibDate: '2025-01-10', lat: 37.5665, lon: 126.9780, role: 'worker', vrsUser: 'user_alpha01', memo: '', configSyncStatus: '동기화 완료', config: { coord: 'KOREA 중부 (5186)', geoid: '국가18 (KNGeoid18)', epoch: 5, pdop: 3.0, tolh: 0.03, tolv: 0.05, quality: 'FLOAT', interval: 1.0 } },
    { id: 'SP-Alpha-2', serial: 'SN-2024-002', worker: '이영희', phone: '010-2345-6789', project: '[수도권] A공구 도로 지하매설물 공사', status: '연결됨', rtk: 'FIX', battery: 92, lastComm: '3분 전', calibDate: '2025-02-15', lat: 37.5670, lon: 126.9785, role: 'worker', vrsUser: 'user_alpha02', memo: '', configSyncStatus: '동기화 완료', config: { coord: 'KOREA 중부 (5186)', geoid: '국가18 (KNGeoid18)', epoch: 5, pdop: 3.0, tolh: 0.03, tolv: 0.05, quality: 'FLOAT', interval: 1.0 } },
    { id: 'SP-Beta-1', serial: 'SN-2024-011', worker: '미배정', phone: '', project: '미투입', status: '준비', rtk: 'FLOAT', battery: 45, lastComm: '방금 전', calibDate: '2024-12-20', lat: 37.8228, lon: 128.1555, role: 'worker', vrsUser: 'user_beta01', memo: '', configSyncStatus: '미배정', config: null },
    { id: 'SP-Beta-2', serial: 'SN-2024-012', worker: '최동현', phone: '010-4567-8901', project: '미투입', status: '점검필요', rtk: 'SINGLE', battery: 12, lastComm: '1일 전', calibDate: '2024-05-01', lat: 37.5, lon: 127.0, role: 'worker', vrsUser: 'user_beta02', memo: '배터리 소모 빠름', configSyncStatus: '미배정', config: null },
    { id: 'SP-Gamma-1', serial: 'SN-2024-021', worker: '정우성', phone: '010-5678-9012', project: '[충남] 대산-당진 시공 2공구', status: '연결됨', rtk: 'FIX', battery: 78, lastComm: '10분 전', calibDate: '2025-03-05', lat: 36.9532, lon: 126.5421, role: 'admin', vrsUser: 'admin_gamma01', memo: '', configSyncStatus: '동기화 완료', config: { coord: 'KOREA 중부 (5186)', geoid: '국가18 (KNGeoid18)', epoch: 5, pdop: 3.0, tolh: 0.03, tolv: 0.05, quality: 'FLOAT', interval: 1.0 } },
    { id: 'SP-Ready-1', serial: 'SN-2024-101', worker: '미배정', phone: '', project: '미투입', status: '준비', rtk: 'FIX', battery: 100, lastComm: '-', calibDate: '2025-06-20', lat: 37.0, lon: 127.0, role: 'worker', vrsUser: 'ready_user01', memo: '', configSyncStatus: '미배정', config: null }
];

class App {
    constructor() {
        window.app = this;
        this.currentViewId = 'live-viewer-view';
        this.setupStep = 1;
        this.selectedField = null;
        this.selectedFieldName = '';
        this.wizardWorkers = [];
        this.workers = [...WORKER_LIST];
        this.devices = [...INITIAL_DEVICES];
        this.deviceFilter = 'all'; // Filter state: all, operating, waiting

        // Data Management State
        this.dataLevel = 1;
        this.dataSelectedProject = null;
        this.dataSelectedDevice = null;
        this.dataSelectedWorker = null;
        this.dataIsSiteWide = false;
        this.dataViewType = 'point';
        this.dataLevel2Mode = 'device';

        this.config = {
            vrs: { host: 'vrs3.ngii.go.kr', port: 2101, user: '', pass: '' }
        };

        this.viewer = null;
        this.deviceEntities = {};
        this.expandedProjectId = null;
        this.selectedModelName = null;

        this.init();
    }

    init() {
        this.renderDashboard();
        this.renderLiveViewer();
        this.renderDataManagement();
        this.setupCesium();
        this.setupEventListeners();

        // Sync initial view state
        this.navigateTo(this.currentViewId);

        // Supabase 데이터 불러오기 (비활성화됨)
        // this.loadPersistedData();

        setInterval(() => this.simulateRealTimeData(), 5000);
    }

    async loadPersistedData(projectId) {
        if (!_supabase || !projectId) return;
        try {
            const { data, error } = await _supabase
                .from('project_workers')
                .select('*')
                .eq('project_id', projectId);

            if (error) throw error;
            if (data) {
                this.wizardWorkers = data;
                this.renderWizardWorkerList();
            }
        } catch (e) { console.error('Supabase load error:', e); }
    }

    setupEventListeners() {
        const toggleVis = document.getElementById('toggle-device-visibility');
        if (toggleVis) {
            toggleVis.onchange = (e) => this.toggleDeviceVisibility(e.target.checked);
        }
    }

    toggleDeviceVisibility(isVisible) {
        if (!this.viewer) return;
        Object.values(this.deviceEntities).forEach(entity => {
            entity.show = isVisible;
        });
    }

    updateDeviceStatus(id, status) {
        const d = this.devices.find(x => x.id === id);
        if (d) {
            d.status = status;
            this.renderDashboard();
        }
    }

    setDeviceFilter(filter) {
        this.deviceFilter = filter;
        this.renderDeviceDashboard();
    }

    // --- Navigation ---
    navigateTo(viewId) {
        this.currentViewId = viewId;
        document.querySelectorAll('.nav-item').forEach(nav => {
            nav.classList.remove('active');
            if (nav.getAttribute('onclick')?.includes(viewId)) nav.classList.add('active');
        });

        document.querySelectorAll('.view-section').forEach(view => {
            view.style.display = view.id === viewId ? 'block' : 'none';
        });

        const titleMap = {
            'dashboard-view': '장비 등록',
            'live-viewer-view': '통합 관제',
            'data-management-view': '데이터 관리'
        };
        const elTitle = document.getElementById('topbar-title');
        if (elTitle) elTitle.innerText = titleMap[viewId] || '관리 시스템';

        if (viewId === 'dashboard-view') {
            this.renderDashboard();
            if (this.dashboardMap) {
                setTimeout(() => this.dashboardMap.invalidateSize(), 100);
            }
        }
        if (viewId === 'live-viewer-view') {
            this.renderLiveViewer();
            if (this.viewer) setTimeout(() => this.viewer.resize(), 100);
        }
        if (viewId === 'data-management-view') {
            this.dataLevel = 1;
            this.renderDataManagement();
        }

        if (typeof feather !== 'undefined') feather.replace();
    }

    // --- Dashboard ---
    renderDashboard() {
        this.updateStats();
        this.renderDeviceDashboard();
        this.renderProjectModelDashboard();
    }

    updateStats() {
        const total = this.devices.length;
        // 운영 중: 현장 투입 상태이며 고장/점검 중이 아님
        const operating = this.devices.filter(d => d.project && d.project !== '미투입' && d.status !== '고장' && d.status !== '점검 중').length;
        // 가용 가능: 미투입 상태이며 대기 중인 장비
        const ready = this.devices.filter(d => (!d.project || d.project === '미투입') && (d.status === '대기 중' || d.status === '준비' || !d.status)).length;
        // 점검 필요: 점검 중 상태인 장비
        const repair = this.devices.filter(d => d.status === '점검 중' || d.status === '점검필요').length;
        // 고장: 고장 상태인 장비
        const broken = this.devices.filter(d => d.status === '고장').length;

        if (document.getElementById('stat-total-assets')) document.getElementById('stat-total-assets').innerText = total;
        if (document.getElementById('stat-operating-devices')) document.getElementById('stat-operating-devices').innerText = operating;
        if (document.getElementById('stat-ready-devices')) document.getElementById('stat-ready-devices').innerText = ready;
        if (document.getElementById('stat-repair-devices')) document.getElementById('stat-repair-devices').innerText = repair;
        if (document.getElementById('stat-broken-devices')) document.getElementById('stat-broken-devices').innerText = broken;
    }

    renderDeviceDashboard() {
        const tbody = document.getElementById('dashboard-device-tbody');
        if (!tbody) return;

        const filtered = this.devices.filter(d => {
            if (this.deviceFilter === 'operating') return d.project !== '미투입';
            if (this.deviceFilter === 'waiting') return d.project === '미투입';
            return true;
        }).sort((a, b) => {
            const aOp = a.project !== '미투입' ? 1 : 0;
            const bOp = b.project !== '미투입' ? 1 : 0;
            return bOp - aOp; // Deployed (1) comes before Waiting (0)
        });

        tbody.innerHTML = filtered.map(d => {
            const isOperating = d.project !== '미투입';
            const rowBg = isOperating ? 'background: #f0fdf4;' : '';
            
            // Status Options & Colors
            const statusOptions = ['대기 중', '점검 중', '고장', '분실'];
            const getStatusColor = (s) => {
                if (isOperating) return '#10b981';
                if (s === '점검 중') return '#f59e0b';
                if (s === '고장') return '#ef4444';
                if (s === '분실') return '#64748b';
                return '#3b82f6';
            };

            const statusControl = isOperating
                ? `<span class="badge" style="background: #10b981; color: white; padding: 4px 10px; min-width: 80px; text-align: center; font-size: 11px;">운영 중</span>`
                : `<select class="excel-input" style="width: 85px; height: 28px; font-size: 11px; border-radius: 6px; padding: 0 4px; font-weight: 700; cursor: pointer; border-color: ${getStatusColor(d.status)};" onchange="app.updateDeviceStatus('${d.id}', this.value)">
                    ${statusOptions.map(opt => `<option value="${opt}" ${d.status === opt || (d.status === '준비' && opt === '대기 중') || (d.status === '점검필요' && opt === '점검 중') ? 'selected' : ''}>${opt}</option>`).join('')}
                   </select>`;

            return `
                <tr style="${rowBg} transition: all 0.2s;">
                    <td>
                        <div class="flex-align-center gap-3">
                            <div class="status-dot" style="background: ${getStatusColor(d.status)}; width: 8px; height: 8px; border-radius: 50%; box-shadow: 0 0 8px ${getStatusColor(d.status)}44;"></div>
                            <div>
                                <div class="font-bold text-sm">${d.id}</div>
                                <div class="text-xxs text-gray">${d.serial}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div class="text-xs ${isOperating ? 'font-extrabold text-green-700' : 'text-gray-400'}">
                            <i data-feather="${isOperating ? 'play-circle' : 'archive'}" style="width:12px; margin-right:4px;"></i>
                            ${isOperating ? d.project : '본사 창고 (대기)'}
                        </div>
                    </td>
                    <td class="text-center text-xs text-gray">${d.lastComm}</td>
                    <td class="text-right">
                        ${statusControl}
                    </td>
                </tr>
            `;
        }).join('');

        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.filter === this.deviceFilter);
        });

        if (typeof feather !== 'undefined') feather.replace();
    }

    updateDeviceStatus(deviceId, newStatus) {
        const device = this.devices.find(d => d.id === deviceId);
        if (device) {
            device.status = newStatus;
            this.updateStats();
            this.renderDeviceDashboard();
        }
    }

    renderProjectModelDashboard() {
        const container = document.getElementById('dashboard-project-model-list');
        if (!container) return;
        container.innerHTML = PROJECT_LIST.map(p => `
            <div class="project-model-card card mb-4">
                <div class="flex-between mb-3">
                    <h4 class="font-bold text-sm">${p.name}</h4>
                    <span class="badge ${p.status === '활성' ? 'badge-success' : 'badge-warning'}">${p.status}</span>
                </div>
                <div class="grid-2 text-xxs">
                    <div><span class="text-gray">3D 설계:</span> ${p.modelGroups.design.length}건</div>
                    <div><span class="text-gray">드론 측량:</span> ${p.modelGroups.survey.length}건</div>
                </div>
                <div class="mt-4"><button class="btn btn-xs btn-outline w-full" onclick="app.showProjectWizard('${p.id}')">투입 및 정밀도 설정</button></div>
            </div>
        `).join('');
    }

    // --- Project Management (Single Page Modal) ---
    showProjectWizard(projectId) {
        const p = PROJECT_LIST.find(x => x.id === projectId);
        if (!p) return;
        this.selectedField = projectId;
        this.selectedFieldName = p.name;

        const modal = document.getElementById('modal-project-wizard');
        if (modal) modal.style.display = 'flex';

        document.getElementById('wizard-title').innerText = `[${p.name}] 현장 기기 배정 및 설정`;

        // Reset policy status style
        const badge = document.getElementById('policy-applied-badge');
        const container = document.getElementById('policy-section-container');
        if (badge) badge.style.display = 'none';
        if (container) container.style.background = '#fcfdfe';

        // Load project config values into inputs
        const config = p.config || { coord: 'KOREA 중부 (5186)', geoid: '국가18 (KNGeoid18)', epoch: 5, pdop: 3.0, tolh: 0.03, tolv: 0.05, quality: 'FLOAT', interval: 1.0 };
        
        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.value = val;
        };

        setVal('p-coord', config.coord);
        setVal('p-geoid', config.geoid);
        setVal('p-epoch', config.epoch);
        setVal('p-pdop', config.pdop);
        setVal('p-tolh', config.tolh);
        setVal('p-tolv', config.tolv);
        setVal('p-quality', config.quality);
        setVal('p-interval', config.interval);

        // Populate device select dropdown (available devices not in this project, plus "미투입")
        const select = document.getElementById('p-device-select');
        if (select) {
            const availableDevices = this.devices.filter(d => d.project !== p.name);
            select.innerHTML = '<option value="">선택해주세요...</option>' + availableDevices.map(d => {
                const suffix = d.project && d.project !== '미투입' ? ` (${d.project} 배정 중)` : ' (미투입)';
                return `<option value="${d.id}">${d.id} [${d.serial}]${suffix}</option>`;
            }).join('');
        }

        // Render device list table
        this.renderWizardDeviceList();

        if (typeof feather !== 'undefined') feather.replace();
    }

    renderWizardDeviceList() {
        const tbody = document.getElementById('p-device-list-tbody');
        const noMsg = document.getElementById('p-no-device');
        if (!tbody) return;

        const assignedDevices = this.devices.filter(d => d.project === this.selectedFieldName);

        if (assignedDevices.length === 0) {
            tbody.innerHTML = '';
            if (noMsg) noMsg.style.display = 'block';
            return;
        }
        if (noMsg) noMsg.style.display = 'none';

        tbody.innerHTML = assignedDevices.map(d => {
            let syncStatusHtml = '';
            if (d.configSyncStatus === '동기화 완료') {
                syncStatusHtml = `<span style="display: inline-block; padding: 4px 8px; border-radius: 6px; font-size: 10px; font-weight: 800; border: 1px solid #dcfce7; background: #f0fdf4; color: #166534; display: flex; align-items: center; gap: 4px; justify-content: center; max-width: 110px; margin: 0 auto;">
                    <i data-feather="check" style="width:10px; height:10px;"></i> 동기화 완료
                </span>`;
            } else if (d.configSyncStatus === '대기 중') {
                syncStatusHtml = `<span style="display: inline-block; padding: 4px 8px; border-radius: 6px; font-size: 10px; font-weight: 800; border: 1px solid #fef3c7; background: #fffbeb; color: #d97706; display: flex; align-items: center; gap: 4px; justify-content: center; max-width: 110px; margin: 0 auto;">
                    <i data-feather="clock" style="width:10px; height:10px;"></i> 대기 중
                </span>`;
            } else {
                syncStatusHtml = `<span style="display: inline-block; padding: 4px 8px; border-radius: 6px; font-size: 10px; font-weight: 800; border: 1px solid #f1f5f9; background: #f8fafc; color: #94a3b8; text-align: center; max-width: 110px; margin: 0 auto;">
                    미배정
                </span>`;
            }

            return `
                <tr style="border-bottom: 1px solid #f1f5f9;">
                    <td style="padding: 12px 15px; font-size: 13px; font-weight: 700; color: #334155;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 24px; height: 24px; border-radius: 6px; background: #eff6ff; color: #2563eb; display: flex; align-items: center; justify-content: center;"><i data-feather="cpu" style="width:12px; height:12px;"></i></div>
                            <div>
                                <div style="font-size: 12px; font-weight: 800; color: #1e293b;">${d.id}</div>
                                <div style="font-size: 9px; color: #94a3b8; font-weight: 500;">${d.serial}</div>
                            </div>
                        </div>
                    </td>
                    <td style="padding: 12px 15px; font-size: 12px; color: #334155; font-weight: 700;">
                        <div style="font-weight: 700;">${d.worker || '미지정'}</div>
                        <div style="font-size: 10px; color: #64748b; font-weight: 500;">${d.phone || '-'}</div>
                    </td>
                    <td style="padding: 12px 15px; text-align: center;">
                        ${syncStatusHtml}
                    </td>
                    <td style="padding: 12px 15px; text-align: right;">
                        <div style="display: flex; justify-content: flex-end; gap: 6px;">
                            <button class="btn btn-xxs btn-primary" style="padding: 4px 10px; font-size: 10px; border-radius: 6px;" onclick="app.syncDeviceConfig('${d.id}')">동기화</button>
                            <button style="width: 28px; height: 28px; border-radius: 6px; border: 1px solid #fee2e2; background: #fef2f2; color: #ef4444; cursor: pointer; display: flex; align-items: center; justify-content: center;" onclick="app.removeDeviceFromProject('${d.id}')"><i data-feather="trash-2" style="width:12px;"></i></button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        if (typeof feather !== 'undefined') feather.replace();
    }

    addDeviceToProject() {
        const deviceSelect = document.getElementById('p-device-select');
        const workerNameInput = document.getElementById('p-device-worker-name');
        const workerPhoneInput = document.getElementById('p-device-worker-phone');

        if (!deviceSelect) return;
        const deviceId = deviceSelect.value;
        if (!deviceId) {
            alert('배정할 기기를 선택해주세요.');
            return;
        }

        const name = workerNameInput.value.trim();
        const phone = workerPhoneInput.value.trim();

        const device = this.devices.find(d => d.id === deviceId);
        if (device) {
            device.project = this.selectedFieldName;
            device.worker = name || '미지정';
            device.phone = phone || '';
            device.configSyncStatus = '대기 중';
            device.status = '연결됨';
        }

        // Reset inputs
        deviceSelect.value = '';
        workerNameInput.value = '';
        workerPhoneInput.value = '';

        // Reload wizard state
        this.showProjectWizard(this.selectedField);

        // Update dashboard and live viewers
        this.renderDashboard();
        this.renderLiveViewer();
    }

    removeDeviceFromProject(deviceId) {
        const device = this.devices.find(d => d.id === deviceId);
        if (device) {
            device.project = '미투입';
            device.worker = '미배정';
            device.phone = '';
            device.configSyncStatus = '미배정';
            device.config = null;
        }

        // Reload wizard state
        this.showProjectWizard(this.selectedField);

        // Update dashboard and live viewers
        this.renderDashboard();
        this.renderLiveViewer();
    }

    applyProjectSettings() {
        const p = PROJECT_LIST.find(x => x.id === this.selectedField);
        if (!p) return;

        const btn = event.currentTarget;
        const badge = document.getElementById('policy-applied-badge');
        const container = document.getElementById('policy-section-container');

        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i data-feather="loader" class="animate-spin mr-1" style="width:14px;"></i> 설정 전송 중...';
        btn.disabled = true;

        // Save project config
        p.config = {
            coord: document.getElementById('p-coord').value,
            geoid: document.getElementById('p-geoid').value,
            epoch: Number(document.getElementById('p-epoch').value),
            pdop: Number(document.getElementById('p-pdop').value),
            tolh: Number(document.getElementById('p-tolh').value),
            tolv: Number(document.getElementById('p-tolv').value),
            quality: document.getElementById('p-quality').value,
            interval: Number(document.getElementById('p-interval').value)
        };

        // Sync to all devices in project
        this.devices.forEach(d => {
            if (d.project === this.selectedFieldName) {
                d.config = { ...p.config };
                d.configSyncStatus = '동기화 완료';
            }
        });

        setTimeout(() => {
            btn.innerHTML = '<i data-feather="check" class="mr-1" style="width:14px;"></i> 설정 기기 즉시 동기화 완료';
            btn.style.background = '#059669';
            btn.disabled = false;

            if (badge) badge.style.display = 'flex';
            if (container) container.style.background = '#f0fdf4'; // 부드러운 그린 배경으로 성공 암시

            this.renderWizardDeviceList();
            if (typeof feather !== 'undefined') feather.replace();

            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                if (typeof feather !== 'undefined') feather.replace();
            }, 2000);
        }, 1000);
    }

    syncDeviceConfig(deviceId) {
        const p = PROJECT_LIST.find(x => x.id === this.selectedField);
        const device = this.devices.find(d => d.id === deviceId);
        if (device && p) {
            device.config = { ...p.config };
            device.configSyncStatus = '동기화 완료';
            this.renderWizardDeviceList();
            alert(`[${deviceId}] 기기에 현장 환경 설정이 즉시 전달되었습니다. (블루투스 동기화 완료)`);
        }
    }

    syncAllDevices() {
        const p = PROJECT_LIST.find(x => x.id === this.selectedField);
        if (!p) return;

        const assignedDevices = this.devices.filter(d => d.project === this.selectedFieldName);
        if (assignedDevices.length === 0) {
            alert('이 현장에 배정된 기기가 없습니다.');
            return;
        }

        assignedDevices.forEach(d => {
            d.config = { ...p.config };
            d.configSyncStatus = '동기화 완료';
        });

        this.renderWizardDeviceList();
        alert(`현장 '${this.selectedFieldName}'에 배정된 모든 기기(${assignedDevices.map(d=>d.id).join(', ')})에 설정값이 일괄 Push 동기화되었습니다.`);
    }

    // --- Live Viewer (Cesium) ---
    renderLiveViewer() {
        const tree = document.getElementById('viewer-project-tree');
        if (!tree) return;

        const backBtn = document.getElementById('btn-viewer-back');
        if (backBtn) backBtn.style.display = this.expandedProjectId ? 'flex' : 'none';

        const projectsToShow = this.expandedProjectId ? PROJECT_LIST.filter(p => p.id === this.expandedProjectId) : PROJECT_LIST;
        tree.innerHTML = projectsToShow.map(p => {
            const isExpanded = this.expandedProjectId === p.id;
            const devicesInProject = this.devices.filter(d => d.project === p.name);
            return `
                <div class="project-folder mb-2">
                    <div class="project-root-item cursor-pointer transition-all ${isExpanded ? 'bg-blue-50' : 'hover:bg-gray-50'}" onclick="app.toggleProjectTree('${p.id}')" style="display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 12px; border: 1px solid ${isExpanded ? '#dbeafe' : 'transparent'}; margin-bottom: 6px;">
                        <div style="display: flex; align-items: center; gap: 8px; width: 100%;">
                            <i data-feather="${isExpanded ? 'chevron-down' : 'chevron-right'}" style="width:14px; color: #94a3b8;"></i>
                            <i data-feather="box" style="width:16px; color: ${isExpanded ? '#2563eb' : '#64748b'};"></i> 
                            <span style="flex-grow: 1; font-weight: 700; font-size: 13px; color: #1e293b; word-break: break-all; line-height: 1.4;">${p.name}</span>
                        </div>
                        <div style="display: flex; align-items: center; padding-left: 22px;">
                            <button class="settings-btn btn btn-xxs btn-primary" onclick="event.stopPropagation(); window.app.showProjectWizard('${p.id}')" style="padding: 4px 10px; font-size: 10px; border-radius: 6px; box-shadow: 0 2px 4px rgba(37, 99, 235, 0.1);">
                                <i data-feather="settings" style="width:11px;"></i> 작업자 배정 및 기기 설정
                            </button>
                        </div>
                    </div>
                    <div class="ml-6 border-l border-gray-100 pl-4 space-y-4 overflow-hidden" style="display: ${isExpanded ? 'block' : 'none'}; padding: 10px 0;">
                        <div>
                            <div class="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2">3D 설계 모델</div>
                            ${p.modelGroups.design.map(m => `<div class="model-item flex-between text-xs py-1 px-2 rounded cursor-pointer ${this.selectedModelName === m.name ? 'active' : ''}" onclick="app.selectModel('${m.name}')"><span>${m.name}</span><span class="text-[9px] opacity-40">${m.date}</span></div>`).join('')}
                        </div>
                        <div>
                            <div class="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2">현장 측량 모델</div>
                            ${p.modelGroups.survey.map(m => `<div class="model-item flex-between text-xs py-1 px-2 rounded cursor-pointer ${this.selectedModelName === m.name ? 'active' : ''}" onclick="app.selectModel('${m.name}')"><span>${m.name}</span><span class="text-[9px] opacity-40">${m.date}</span></div>`).join('')}
                        </div>
                        <div>
                            <div class="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-2">현장 투입 작업자</div>
                            ${devicesInProject.map(d => {
                                const x = (204152.458 + (d.lon - 126.5421) * 100000).toFixed(2);
                                const y = (542185.721 + (d.lat - 36.9532) * 100000).toFixed(2);
                                return `
                                <div class="device-item flex-align-center gap-2 text-xs py-2 px-2 border-b border-gray-50 last:border-0">
                                    <div class="pulse-dot" style="background:${d.status === '연결됨' ? 'var(--success)' : 'var(--border)'};"></div>
                                    <div style="flex-grow: 1;">
                                        <div class="font-bold text-slate-700">${d.worker}</div>
                                        <div class="text-[9px] text-gray-400 font-mono">X:${x} Y:${y}</div>
                                    </div>
                                    <span class="text-[9px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">${d.id}</span>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        if (typeof feather !== 'undefined') feather.replace();
    }

    toggleProjectTree(projectId) {
        this.expandedProjectId = (this.expandedProjectId === projectId) ? null : projectId;
        if (this.expandedProjectId) {
            const p = PROJECT_LIST.find(x => x.id === projectId);
            if (p) {
                const all = [...p.modelGroups.design, ...p.modelGroups.survey];
                if (all.length > 0) { const latest = all.sort((a, b) => new Date(b.date) - new Date(a.date))[0]; this.selectedModelName = latest.name; }
            }
            this.flyToProject(projectId);
        } else { this.selectedModelName = null; }
        this.renderLiveViewer();
    }

    handleViewerBack() { if (this.expandedProjectId) { this.toggleProjectTree(null); this.resetMapCamera(); } else { this.navigateTo('dashboard-view'); } }
    selectModel(name) { this.selectedModelName = name; this.renderLiveViewer(); }

    setupCesium() {
        if (typeof Cesium === 'undefined') { setTimeout(() => this.setupCesium(), 1000); return; }
        this.viewer = new Cesium.Viewer('live-cesium-container', {
            imageryProvider: new Cesium.UrlTemplateImageryProvider({ url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', subdomains: ['a', 'b', 'c', 'd'] }),
            sceneMode: Cesium.SceneMode.SCENE2D, animation: false, timeline: false, baseLayerPicker: false, geocoder: false, homeButton: false, infoBox: false, selectionIndicator: false, creditContainer: document.createElement('div')
        });
        this.viewer.camera.setView({ destination: Cesium.Rectangle.fromDegrees(124, 33, 132, 39) });
        this.addProjectMarkers();
        this.updateDeviceEntities();

        // --- Marker Click Handler ---
        const handler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas);
        handler.setInputAction((click) => {
            const pickedObject = this.viewer.scene.pick(click.position);
            if (Cesium.defined(pickedObject) && pickedObject.id && pickedObject.id.id.startsWith('project-')) {
                const projectId = pickedObject.id.id.replace('project-', '');
                this.toggleProjectTree(projectId);
            }
        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
    }

    addProjectMarkers() {
        if (!this.viewer) return;
        PROJECT_LIST.forEach(p => {
            this.viewer.entities.add({ id: `project-${p.id}`, position: Cesium.Cartesian3.fromDegrees(p.lon, p.lat), billboard: { image: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png', width: 25, height: 41, verticalOrigin: Cesium.VerticalOrigin.BOTTOM }, label: { text: p.name, font: 'bold 12pt sans-serif', fillColor: Cesium.Color.DARKSLATEGRAY, outlineColor: Cesium.Color.WHITE, outlineWidth: 3, style: Cesium.LabelStyle.FILL_AND_OUTLINE, verticalOrigin: Cesium.VerticalOrigin.TOP, pixelOffset: new Cesium.Cartesian2(0, 5) } });
        });
    }

    updateDeviceEntities() {
        if (!this.viewer) return;
        const isVisible = document.getElementById('toggle-device-visibility')?.checked ?? false;
        this.devices.forEach(d => {
            if (d.lat && d.lon && d.project !== '미투입') {
                if (!this.deviceEntities[d.id]) {
                    this.deviceEntities[d.id] = this.viewer.entities.add({ id: d.id, show: isVisible, position: Cesium.Cartesian3.fromDegrees(d.lon, d.lat), point: { pixelSize: 10, color: Cesium.Color.fromCssColorString('#2563eb'), outlineColor: Cesium.Color.WHITE, outlineWidth: 2 }, label: { text: `${d.id}\n(${d.worker})`, font: '10pt sans-serif', style: Cesium.LabelStyle.FILL_AND_OUTLINE, outlineWidth: 2, verticalOrigin: Cesium.VerticalOrigin.BOTTOM, pixelOffset: new Cesium.Cartesian2(0, -15) } });
                } else { this.deviceEntities[d.id].position = Cesium.Cartesian3.fromDegrees(d.lon, d.lat); this.deviceEntities[d.id].show = isVisible; }
            }
        });
    }

    flyToProject(id) { const p = PROJECT_LIST.find(x => x.id === id); if (p && this.viewer) { this.viewer.camera.flyTo({ destination: Cesium.Cartesian3.fromDegrees(p.lon, p.lat, 2000), duration: 1.5 }); } }
    resetMapCamera() { if (this.viewer) this.viewer.camera.flyTo({ destination: Cesium.Rectangle.fromDegrees(124, 33, 132, 39) }); }

    // --- Data Management ---
    renderDataManagement() {
        const projects = document.getElementById('data-level-projects');
        const devices = document.getElementById('data-level-devices');
        const logs = document.getElementById('data-level-logs');
        const backBtnContainer = document.getElementById('data-back-btn-container');
        const mainTitle = document.getElementById('data-main-title');
        const mainSubtitle = document.getElementById('data-main-subtitle');
        if (!projects || !devices || !logs || !backBtnContainer) return;

        projects.style.display = (this.dataLevel === 1) ? 'block' : 'none';
        devices.style.display = (this.dataLevel === 2) ? 'block' : 'none';
        logs.style.display = (this.dataLevel === 3) ? 'block' : 'none';

        // Update Back Button & Titles
        if (this.dataLevel === 1) {
            backBtnContainer.innerHTML = '';
            mainTitle.innerText = '데이터 관리 및 아카이브';
            mainSubtitle.innerText = '현장별 수집 데이터를 실시간으로 모니터링하고 분석합니다.';
            
            document.getElementById('data-project-grid').innerHTML = PROJECT_LIST.map(p => `
                <div class="card p-6 cursor-pointer hover-shadow transition-all" onclick="app.selectDataProject('${p.name}')">
                    <div class="flex-between mb-3">
                        <h3 class="font-bold text-lg text-slate-800">${p.name}</h3>
                        <div class="pulse-dot" style="background: var(--success); width:6px; height:6px;"></div>
                    </div>
                    <div class="flex-align-center gap-4">
                        <div class="text-xxs font-bold text-gray-400 uppercase">최근 수집: 2분 전</div>
                        <div style="width:1px; height:10px; background:#ddd;"></div>
                        <div class="text-xxs font-bold text-blue-600">품질: Excellent</div>
                    </div>
                </div>`).join('');
            this.renderDataManagementCharts();
        } else if (this.dataLevel === 2) {
            backBtnContainer.innerHTML = `<button class="back-arrow-btn" onclick="app.dataLevel=1; app.renderDataManagement();"><i data-feather="arrow-left"></i></button>`;
            mainTitle.innerText = `${this.dataSelectedProject} 현장 작업자`;
            mainSubtitle.innerText = '데이터를 조회할 작업자를 선택해 주세요.';
            
            const workersInProject = [...new Set(this.devices.filter(d => d.project === this.dataSelectedProject).map(d => d.worker))];
            document.getElementById('data-worker-grid').innerHTML = workersInProject.map(w => `
                <div class="card p-6 hover-shadow cursor-pointer flex-align-center gap-5 border-l-4 border-blue-500 transition-all hover:-translate-y-1" onclick="app.selectDataWorker('${w}')">
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: #eff6ff; color: #2563eb; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px;">${w.charAt(0)}</div>
                    <div>
                        <div class="font-bold text-lg text-slate-800">${w}</div>
                        <div class="text-xs text-gray-400">누적 수집 데이터: 1,284건</div>
                    </div>
                </div>
            `).join('');
        } else if (this.dataLevel === 3) {
            backBtnContainer.innerHTML = `<button class="back-arrow-btn" onclick="app.dataLevel=2; app.renderDataManagement();"><i data-feather="arrow-left"></i></button>`;
            mainTitle.innerText = `${this.dataSelectedWorker} 작업자 로그`;
            mainSubtitle.innerText = `${this.dataSelectedProject} 현장에서 수집된 상세 데이터입니다.`;
            
            // Ensure Point Data tab is active by default
            const tabP = document.getElementById('tab-log-point');
            const tabT = document.getElementById('tab-log-tracking');
            if (tabP && tabT) {
                tabP.classList.toggle('active', this.dataViewType === 'point');
                tabT.classList.toggle('active', this.dataViewType === 'tracking');
            }

            this.renderLogTable();
        }
        if (typeof feather !== 'undefined') feather.replace();
    }
    selectDataProject(name) { this.dataSelectedProject = name; this.dataLevel = 2; this.renderDataManagement(); }
    selectDataWorker(name) { this.dataSelectedWorker = name; this.dataViewType = 'point'; this.dataLevel = 3; this.renderDataManagement(); }
    setDataViewType(type) { 
        this.dataViewType = type; 
        const tabP = document.getElementById('tab-log-point');
        const tabT = document.getElementById('tab-log-tracking');
        if (tabP && tabT) {
            tabP.classList.toggle('active', type === 'point');
            tabT.classList.toggle('active', type === 'tracking');
        }
        this.renderLogTable(); 
    }

    // --- Data Management Enhancements ---
    renderDataManagementCharts() {
        const container = document.getElementById('quality-chart-container');
        if (!container) return;

        const dates = ['05/05', '05/06', '05/07', '05/08', '05/09', '05/10', '오늘'];
        const pointData = [85, 92, 88, 95, 98, 94, 98.4]; 
        const trackingData = [78, 85, 82, 88, 92, 90, 93.5];

        container.innerHTML = dates.map((date, i) => `
            <div style="flex: 1; display: flex; flex-direction: column; align-items: center; position: relative; height: 100%;">
                <div style="display: flex; align-items: flex-end; gap: 4px; flex-grow: 1; width: 100%; justify-content: center;">
                    <!-- Point Data Bar -->
                    <div class="trend-bar-wrapper" style="width: 14px;">
                        <div class="trend-bar" style="height: ${pointData[i]}%; background: #3b82f6;">
                            <div class="trend-value">${pointData[i]}%</div>
                        </div>
                    </div>
                    <!-- Tracking Data Bar -->
                    <div class="trend-bar-wrapper" style="width: 14px;">
                        <div class="trend-bar" style="height: ${trackingData[i]}%; background: #6366f1;">
                            <div class="trend-value">${trackingData[i]}%</div>
                        </div>
                    </div>
                </div>
                <div style="margin-top: 10px; font-size: 10px; font-weight: 800; color: #94a3b8;">${date}</div>
            </div>
        `).join('');
    }

    renderLogTable() {
        const tbody = document.getElementById('log-table-tbody');
        const dashboard = document.getElementById('data-summary-dashboard');
        const headerRow = document.getElementById('data-table-header-row');
        const recordCountEl = document.getElementById('data-record-count');
        const tableTitle = document.getElementById('data-table-title');

        if (!tbody || !dashboard || !headerRow) return;

        // 1. Set Table Title & Headers
        const isWorkerMode = !!this.dataSelectedWorker;
        tableTitle.innerText = `${this.dataSelectedWorker} 작업자 (${this.dataViewType === 'point' ? '점 데이터' : '트래킹 데이터'})`;
        
        const headers = this.dataViewType === 'point' 
            ? ['번호', '장비 ID', '포인트명', 'X (E)', 'Y (N)', 'Z (H)', '수평오차', '상태']
            : ['번호', '장비 ID', '로그 ID', '위도', '경도', '고도', '속도(km/h)', '시간'];
        
        headerRow.innerHTML = headers.map(h => `<th>${h}</th>`).join('');

        // 2. Generate Simulated Data
        this.currentLogData = Array.from({ length: 25 }).map((_, i) => {
            const date = new Date();
            date.setSeconds(date.getSeconds() - (i * (this.dataViewType === 'point' ? 300 : 1)));
            const timeStr = date.toISOString().replace('T', ' ').substring(11, 19);
            
            // Scenario: Worker used SP-Alpha-1 for first half, then switched to SP-Alpha-2
            const deviceId = (i < 13) ? `SP-Alpha-1` : `SP-Alpha-2`;
            
            if (this.dataViewType === 'point') {
                return {
                    id: 25 - i,
                    name: `PT-${1080 + i}`,
                    deviceId: deviceId,
                    x: (204152.458 + (Math.random() * 0.5)).toFixed(3),
                    y: (542185.721 + (Math.random() * 0.5)).toFixed(3),
                    z: (32.415 + (Math.random() * 0.1)).toFixed(3),
                    hError: (0.012 + Math.random() * 0.015).toFixed(3),
                    vError: (0.024 + Math.random() * 0.020).toFixed(3),
                    status: Math.random() > 0.15 ? 'FIX' : 'FLOAT'
                };
            } else {
                // Tracking data should be continuous and move slightly
                const baseLat = 37.5665;
                const baseLon = 126.9780;
                return {
                    id: 25 - i,
                    name: `TRK-${2050 + i}`,
                    deviceId: deviceId,
                    lat: (baseLat + (i * 0.00001)).toFixed(7),
                    lon: (baseLon + (i * 0.000012)).toFixed(7),
                    alt: (45.21 + (Math.random() * 0.05)).toFixed(2),
                    speed: (3.2 + (Math.sin(i/5) * 1.5)).toFixed(1), // Varying speed
                    time: timeStr,
                    status: 'FIX'
                };
            }
        });

        // 3. Update Dashboard Stats
        if (this.dataViewType === 'point') {
            const avgH = (this.currentLogData.reduce((acc, d) => acc + parseFloat(d.hError), 0) / 25).toFixed(3);
            const avgV = (this.currentLogData.reduce((acc, d) => acc + parseFloat(d.vError), 0) / 25).toFixed(3);
            const fixRate = ((this.currentLogData.filter(d => d.status === 'FIX').length / 25) * 100).toFixed(0);
            
            dashboard.innerHTML = `
                <div class="data-summary-card">
                    <span class="label">평균 수평오차</span>
                    <div class="value" style="color: var(--success);">${avgH}m</div>
                    <div class="sub">수평 정밀도 우수</div>
                </div>
                <div class="data-summary-card">
                    <span class="label">평균 수직오차</span>
                    <div class="value" style="color: var(--info);">${avgV}m</div>
                    <div class="sub">고도 데이터 안정</div>
                </div>
                <div class="data-summary-card">
                    <span class="label">RTK FIX 비율</span>
                    <div class="value" style="color: var(--primary);">${fixRate}%</div>
                    <div class="sub">정밀 수신 상태</div>
                </div>
                <div class="data-summary-card">
                    <span class="label">오늘의 측정점</span>
                    <div class="value">142</div>
                    <div class="sub">${this.dataSelectedWorker} 작업자</div>
                </div>
            `;
        } else {
            // Tracking Dashboard also shows relevant 4 metrics
            dashboard.innerHTML = `
                <div class="data-summary-card">
                    <span class="label">총 이동 거리</span>
                    <div class="value" style="color: var(--secondary);">1.24km</div>
                    <div class="sub">오늘 누적</div>
                </div>
                <div class="data-summary-card">
                    <span class="label">누적 주행 시간</span>
                    <div class="value">02:45:12</div>
                    <div class="sub">실 가동</div>
                </div>
                <div class="data-summary-card">
                    <span class="label">평균 이동 속도</span>
                    <div class="value" style="color: var(--info);">3.2km/h</div>
                    <div class="sub">정상 속도</div>
                </div>
                <div class="data-summary-card">
                    <span class="label">로그 수집 빈도</span>
                    <div class="value">1.0s</div>
                    <div class="sub">실시간 저장 중</div>
                </div>
            `;
        }

        // 4. Render Table Rows
        recordCountEl.innerText = `총 ${this.currentLogData.length}건의 데이터`;
        tbody.innerHTML = this.currentLogData.map(d => {
            const isFix = d.status === 'FIX';
            const statusBadge = `<span class="badge ${isFix ? 'badge-success' : 'badge-warning'}">${d.status}</span>`;
            
            let cells = [];
            if (this.dataViewType === 'point') {
                cells = [
                    d.id, 
                    `<span class="font-bold text-blue-700">${d.deviceId}</span>`,
                    `<span class="font-bold text-slate-700">${d.name}</span>`,
                    d.x, d.y, d.z, 
                    `<span class="${parseFloat(d.hError) > 0.03 ? 'text-red-500 font-bold' : 'text-green-600'}">${d.hError}</span>`,
                    statusBadge
                ];
            } else {
                cells = [
                    d.id,
                    `<span class="font-bold text-blue-700">${d.deviceId}</span>`,
                    `<span class="font-bold text-indigo-600">${d.name}</span>`,
                    d.lat, d.lon, d.alt, 
                    `<span class="text-slate-600 font-medium">${d.speed}</span>`,
                    d.time
                ];
            }
            
            return `
                <tr class="log-row" onclick="app.selectLogRow(${d.id})">
                    ${cells.map(c => `<td>${c}</td>`).join('')}
                </tr>
            `;
        }).join('');

        if (typeof feather !== 'undefined') feather.replace();
    }

    exportToCSV_v2() {
        console.log("Exporting CSV v2...");
        if (!this.currentLogData || this.currentLogData.length === 0) {
            alert('내보낼 데이터가 없습니다.');
            return;
        }

        const isPoint = this.dataViewType === 'point';
        const workerName = this.dataSelectedWorker || '작업자';
        const projectName = this.dataSelectedProject || '현장';
        
        let headers = [];
        let rows = [];

        if (isPoint) {
            // FORCE EXACT HEADERS: 번호, 장비ID, 작업자, 포인트명, X, Y, Z, 위도, 경도, 타원체고, 안테나고, 관측시작시간, 관측종료시간, 관측횟수, 수평오차, 수직오차, 수신상태
            headers = ['번호', '장비ID', '작업자', '포인트명', 'X', 'Y', 'Z', '위도', '경도', '타원체고', '안테나고', '관측시작시간', '관측종료시간', '관측횟수', '수평오차', '수직오차', '수신상태'];
            
            rows = this.currentLogData.map((d, index) => {
                const now = new Date();
                const startTime = d.time || now.toTimeString().split(' ')[0];
                const endTime = new Date(now.getTime() + 5000).toTimeString().split(' ')[0];
                
                return [
                    d.id || (25 - index),
                    d.deviceId || 'SP-Alpha-1',
                    workerName,
                    d.name || `PT-${1000 + index}`,
                    d.x || '204152.000',
                    d.y || '542185.000',
                    d.z || '32.000',
                    (37.5665 + (index * 0.00001)).toFixed(7), 
                    (126.9780 + (index * 0.00001)).toFixed(7), 
                    (parseFloat(d.z || 32.0) * 1.05).toFixed(3), 
                    '1.800', 
                    startTime, 
                    endTime, 
                    '5', 
                    d.hError || '0.015',
                    d.vError || '0.025',
                    d.status || 'FIX'
                ];
            });
        } else {
            headers = ['번호', '장비ID', '작업자', '로그ID', '위도', '경도', '고도', '속도(km/h)', '수집시간', '수신상태'];
            rows = this.currentLogData.map((d, index) => [
                d.id || (25 - index),
                d.deviceId || 'SP-Alpha-1',
                workerName,
                d.name || `TRK-${2000 + index}`,
                d.lat || '37.5665',
                d.lon || '126.9780',
                d.alt || '45.00',
                d.speed || '3.5',
                d.time || '12:00:00',
                'FIX'
            ]);
        }

        const csvRows = [headers.join(',')];
        rows.forEach(row => {
            const escapedRow = row.map(value => {
                const s = String(value).replace(/"/g, '""');
                return s.includes(',') ? `"${s}"` : s;
            });
            csvRows.push(escapedRow.join(','));
        });

        const csvContent = csvRows.join('\n');
        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        
        const timestamp = new Date().toISOString().slice(0, 10);
        link.setAttribute('href', url);
        link.setAttribute('download', `${workerName}_${projectName}_${this.dataViewType}_v2_${timestamp}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    selectLogRow(id) {
        const rowData = this.currentLogData.find(d => d.id === id);
        if (!rowData) return;

        // Highlight Row
        document.querySelectorAll('.log-row').forEach(r => r.classList.remove('selected'));
        const target = Array.from(document.querySelectorAll('.log-row')).find(r => r.innerText.includes(rowData.name));
        if (target) target.classList.add('selected');

        // Show Detail Card
        const detailCard = document.getElementById('data-point-detail');
        const detailContent = document.getElementById('data-detail-content');
        if (detailCard && detailContent) {
            detailCard.style.display = 'block';
            detailContent.innerHTML = `
                <div class="flex-between"><span class="text-xxs text-gray font-bold">ID / 명칭</span><span class="font-bold">${rowData.name}</span></div>
                <div class="flex-between"><span class="text-xxs text-gray font-bold">좌표 (X, Y)</span><span class="font-mono text-xs">${rowData.x}, ${rowData.y}</span></div>
                <div class="flex-between"><span class="text-xxs text-gray font-bold">위도 / 경도</span><span class="font-mono text-xs">${rowData.lat}, ${rowData.lon}</span></div>
                <div class="flex-between"><span class="text-xxs text-gray font-bold">고도 (Z)</span><span class="font-bold text-primary">${rowData.z}m</span></div>
                <div style="height: 1px; background: #eee; margin: 8px 0;"></div>
                <div class="flex-between"><span class="text-xxs text-gray font-bold">수평 오차</span><span class="text-green-600 font-bold">${rowData.hError}m</span></div>
                <div class="flex-between"><span class="text-xxs text-gray font-bold">수직 오차</span><span class="text-green-600 font-bold">${rowData.vError}m</span></div>
                <div class="flex-between"><span class="text-xxs text-gray font-bold">수신 상태</span><span class="badge ${rowData.status === 'FIX' ? 'badge-success' : 'badge-warning'}">${rowData.status}</span></div>
            `;
        }

        // Update Mini Map (Simulated)
        const miniMap = document.getElementById('data-mini-map');
        if (miniMap) {
            miniMap.innerHTML = `
                <div style="position: relative; width: 100%; height: 100%; background: #e2e8f0; background-image: radial-gradient(#cbd5e1 1px, transparent 1px); background-size: 20px 20px;">
                    <div style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);">
                        <div class="pulse-dot" style="background: var(--primary); width: 12px; height: 12px;"></div>
                        <div style="position: absolute; top: 15px; left: 50%; transform: translateX(-50%); background: white; padding: 4px 8px; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); white-space: nowrap; font-size: 10px; font-weight: 800;">
                            ${rowData.name}
                        </div>
                    </div>
                    <div style="position: absolute; bottom: 10px; left: 10px; font-size: 9px; color: #64748b; font-weight: 700; background: rgba(255,255,255,0.8); padding: 2px 6px; border-radius: 4px;">
                        LAT: ${rowData.lat}<br>LON: ${rowData.lon}
                    </div>
                </div>
            `;
        }
    }

    applyDataFilters() {
        const btn = document.querySelector('button[onclick="app.applyDataFilters()"]');
        if (!btn) return;
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i data-feather="loader" class="animate-spin" style="width:16px;"></i>';
        if (typeof feather !== 'undefined') feather.replace();
        
        setTimeout(() => {
            this.renderLogTable();
            btn.innerHTML = originalHTML;
            if (typeof feather !== 'undefined') feather.replace();
        }, 500);
    }


    exportToCSV() {
        if (!this.currentLogData || this.currentLogData.length === 0) {
            alert('내보낼 데이터가 없습니다.');
            return;
        }

        const headers = ['번호', '포인트명', 'X', 'Y', 'Z', '위도', '경도', '타원체고', '안테나고', '관측시작시간', '관측종료시간', '관측횟수', '수평오차', '수직오차', '수신상태'];
        const rows = this.currentLogData.map(d => [
            d.id, d.pointName, d.x, d.y, d.z, d.lat, d.lon, d.ellipsoidHeight, d.antennaHeight, d.startTime, d.endTime, d.epochs, d.hError, d.vError, d.status
        ]);

        let csvContent = "\uFEFF"; // UTF-8 BOM
        csvContent += headers.join(",") + "\n";
        rows.forEach(row => {
            csvContent += row.join(",") + "\n";
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        const filename = `${this.dataSelectedProject}_${this.dataSelectedDevice}_${this.dataViewType}_${new Date().toISOString().split('T')[0]}.csv`;
        
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // --- Simulation ---
    simulateRealTimeData() {
        this.devices.forEach(d => { if (d.project !== '미투입') { d.battery = Math.max(0, d.battery - 0.01); d.lat += (Math.random() - 0.5) * 0.00001; d.lon += (Math.random() - 0.5) * 0.00001; } });
        if (this.currentViewId === 'dashboard-view') this.renderDeviceDashboard();
        if (this.currentViewId === 'live-viewer-view') this.updateDeviceEntities();
    }

    closeModal(id) { document.getElementById(id).style.display = 'none'; }

    openAddDeviceModal() {
        document.getElementById('modal-add-device').style.display = 'flex';
    }

    registerNewDevice() {
        const id = document.getElementById('new-device-id').value;
        const serial = document.getElementById('new-device-serial').value;
        const vrsHost = document.getElementById('new-device-vrs-host').value;
        const vrsPort = document.getElementById('new-device-vrs-port').value;
        const vrsUser = document.getElementById('new-device-vrs-user').value;
        const vrsPass = document.getElementById('new-device-vrs-pass').value;

        if (!id || !serial) {
            alert('ID와 시리얼 번호를 모두 입력해주세요.');
            return;
        }

        const newDevice = {
            id: id,
            serial: serial,
            worker: '미배정',
            project: '미투입',
            status: '준비',
            rtk: 'FLOAT',
            battery: 100,
            lastComm: '방금 등록',
            vrsHost: vrsHost || 'vrs3.ngii.go.kr',
            vrsPort: vrsPort || '2101',
            vrsUser: vrsUser || '-',
            vrsPass: vrsPass || '',
            memo: ''
        };

        this.devices.push(newDevice);
        this.renderDashboard();
        this.closeModal('modal-add-device');

        document.getElementById('new-device-id').value = '';
        document.getElementById('new-device-serial').value = '';
        document.getElementById('new-device-vrs-host').value = '';
        document.getElementById('new-device-vrs-port').value = '';
        document.getElementById('new-device-vrs-user').value = '';
        document.getElementById('new-device-vrs-pass').value = '';

        alert(`장비 [${id}] 가 성공적으로 등록되었습니다.`);
    }

    showDeviceHistory(id) { alert(`[${id}] 기기 히스토리 (준비 중)`); }
}

new App();
