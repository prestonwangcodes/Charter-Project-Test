// Charter Dashboard Application Logic

// ==========================================
// 1. Initial Application State (Mock Data)
// ==========================================

let companyDirectory = [
  { id: 'emp-1', name: 'Alexander Wright', email: 'alex.wright@apex.com', title: 'Chief Executive Officer', passport: 'US83729482', expiry: '2029-11-14', dob: '1974-05-12', nationality: 'United States', ktn: '982740928' },
  { id: 'emp-2', name: 'Elena Rostova', email: 'elena.rostova@apex.com', title: 'VP of Global Expansion', passport: 'RU19284021', expiry: '2027-08-22', dob: '1983-10-04', nationality: 'Russian Federation', ktn: '' },
  { id: 'emp-3', name: 'Marcus Vance', email: 'marcus.vance@apex.com', title: 'Chief Technology Officer', passport: 'US47281938', expiry: '2026-07-10', dob: '1980-02-18', nationality: 'United States', ktn: '981247923' },
  { id: 'emp-4', name: 'Sarah Jenkins', email: 'sarah.jenkins@apex.com', title: 'Global Travel Director', passport: 'US90284729', expiry: '2031-03-25', dob: '1985-09-30', nationality: 'United States', ktn: '985720481' },
  { id: 'emp-5', name: 'Kenji Sato', email: 'kenji.sato@apex.com', title: 'Head of Asia Pacific', passport: 'JP48293849', expiry: '2028-12-05', dob: '1978-04-22', nationality: 'Japan', ktn: '984029482' },
  { id: 'emp-6', name: 'Diana Prince', email: 'diana.prince@apex.com', title: 'General Counsel', passport: 'US38294829', expiry: '2026-06-20', dob: '1981-11-03', nationality: 'United States', ktn: '986520394' }, // Expiring soon
  { id: 'emp-7', name: 'David Miller', email: 'david.miller@apex.com', title: 'Director of Security', passport: 'UK92830482', expiry: '2030-01-15', dob: '1976-08-14', nationality: 'United Kingdom', ktn: '981048291' },
  { id: 'emp-8', name: 'Sophie Dubois', email: 'sophie.dubois@apex.com', title: 'HR Lead Europe', passport: 'FR39281048', expiry: '2025-11-30', dob: '1989-07-25', nationality: 'France', ktn: '' } // Expiring soon
];

let flights = [
  // Past Flights
  {
    id: 'fl-past-1',
    from: 'KTEB',
    to: 'KASE',
    fromCity: 'Teterboro, NJ',
    toCity: 'Aspen, CO',
    date: '2026-06-01',
    time: '09:00',
    aircraft: 'Bombardier Challenger 350',
    tail: 'N350AP',
    capacity: 9,
    status: 'Past',
    manifest: [
      { name: 'Alexander Wright', passport: 'US83729482', dob: '1974-05-12', expiry: '2029-11-14', nationality: 'United States' },
      { name: 'Elena Rostova', passport: 'RU19284021', dob: '1983-10-04', expiry: '2027-08-22', nationality: 'Russian Federation' },
      { name: 'David Miller', passport: 'UK92830482', dob: '1976-08-14', expiry: '2030-01-15', nationality: 'United Kingdom' }
    ]
  },
  {
    id: 'fl-past-2',
    from: 'KSFO',
    to: 'KTEB',
    fromCity: 'San Francisco, CA',
    toCity: 'Teterboro, NJ',
    date: '2026-05-28',
    time: '14:30',
    aircraft: 'Gulfstream G650',
    tail: 'N728AP',
    capacity: 14,
    status: 'Past',
    manifest: [
      { name: 'Alexander Wright', passport: 'US83729482', dob: '1974-05-12', expiry: '2029-11-14', nationality: 'United States' },
      { name: 'Marcus Vance', passport: 'US47281938', dob: '1980-02-18', expiry: '2026-07-10', nationality: 'United States' },
      { name: 'Sarah Jenkins', passport: 'US90284729', dob: '1985-09-30', expiry: '2031-03-25', nationality: 'United States' },
      { name: 'Kenji Sato', passport: 'JP48293849', dob: '1978-04-22', expiry: '2028-12-05', nationality: 'Japan' }
    ]
  },
  // Upcoming / Active Flights
  {
    id: 'fl-active-1',
    from: 'KJFK',
    to: 'EGLL',
    fromCity: 'New York, NY',
    toCity: 'London, UK',
    date: '2026-06-09',
    time: '08:00',
    aircraft: 'Bombardier Global 7500',
    tail: 'N900AP',
    capacity: 16,
    status: 'Active',
    manifest: [
      { name: 'Alexander Wright', passport: 'US83729482', dob: '1974-05-12', expiry: '2029-11-14', nationality: 'United States' },
      { name: 'Elena Rostova', passport: 'RU19284021', dob: '1983-10-04', expiry: '2027-08-22', nationality: 'Russian Federation' },
      { name: 'Diana Prince', passport: 'US38294829', dob: '1981-11-03', expiry: '2026-06-20', nationality: 'United States' }
    ]
  },
  {
    id: 'fl-upcoming-1',
    from: 'KTEB',
    to: 'LFPG',
    fromCity: 'Teterboro, NJ',
    toCity: 'Paris, FR',
    date: '2026-06-12',
    time: '19:00',
    aircraft: 'Gulfstream G650',
    tail: 'N728AP',
    capacity: 14,
    status: 'Scheduled',
    manifest: [] 
  },
  {
    id: 'fl-upcoming-2',
    from: 'EGLL',
    to: 'LSGG',
    fromCity: 'London, UK',
    toCity: 'Geneva, CH',
    date: '2026-06-15',
    time: '11:15',
    aircraft: 'Cessna Citation Latitude',
    tail: 'N550AP',
    capacity: 8,
    status: 'Scheduled',
    manifest: [
      { name: 'Sophie Dubois', passport: 'FR39281048', dob: '1989-07-25', expiry: '2025-11-30', nationality: 'France' }
    ]
  },
  {
    id: 'fl-upcoming-3',
    from: 'VHHH',
    to: 'RJTT',
    fromCity: 'Hong Kong, HK',
    toCity: 'Tokyo, JP',
    date: '2026-06-20',
    time: '13:00',
    aircraft: 'Bombardier Challenger 350',
    tail: 'N350AP',
    capacity: 9,
    status: 'Scheduled',
    manifest: []
  }
];

const fleetJets = [
  { model: 'Bombardier Global 7500', tail: 'N900AP', capacity: 16, speed: 'Mach 0.925', range: '7,700 nm', status: 'In Flight' },
  { model: 'Gulfstream G650', tail: 'N728AP', capacity: 14, speed: 'Mach 0.925', range: '7,000 nm', status: 'Ready' },
  { model: 'Bombardier Challenger 350', tail: 'N350AP', capacity: 9, speed: 'Mach 0.83', range: '3,200 nm', status: 'Ready' },
  { model: 'Cessna Citation Latitude', tail: 'N550AP', capacity: 8, speed: '446 ktas', range: '2,700 nm', status: 'Maintenance' }
];

let billingInvoices = [
  { id: 'INV-9824', date: '2026-06-09', route: 'KJFK → EGLL', amount: '$92,000', method: 'Visa ending 9284', status: 'Pending Approval' },
  { id: 'INV-9823', date: '2026-06-01', route: 'KTEB → KASE', amount: '$48,200', method: 'Visa ending 9284', status: 'Paid' },
  { id: 'INV-9822', date: '2026-05-28', route: 'KSFO → KTEB', amount: '$68,500', method: 'Visa ending 9284', status: 'Paid' },
  { id: 'INV-9821', date: '2026-05-10', route: 'EGLL → LSGG', amount: '$24,100', method: 'Visa ending 9284', status: 'Paid' }
];

let operationsLog = [
  { id: 1, time: '10 mins ago', type: 'warning', text: 'Passenger Diana Prince\'s passport expires in 11 days. Renewal alert issued.' },
  { id: 2, time: '1 hour ago', type: 'info', text: 'Sarah Jenkins updated passenger records for CEO Alexander Wright.' },
  { id: 3, time: '4 hours ago', type: 'success', text: 'Flight fl-past-1 (Teterboro to Aspen) completed manifest sync.' },
  { id: 4, time: '1 day ago', type: 'info', text: 'Corporate account billing auto-drafted payment for Invoice INV-9823.' }
];

// Active state for manifest editor
let activeFlightId = null;
let currentManifestTemp = [];

// ==========================================
// 2. Application Init & Navigation
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initRadarSimulation();
  renderDashboardData();
  renderFlightsList();
  renderDirectory();
  renderFleet();
  renderCalendar();
  renderBilling();
  initCSVDragAndDrop();
  
  // Set dynamic date pickers default to today
  const today = new Date().toISOString().split('T')[0];
  if (document.getElementById('emp-expiry')) document.getElementById('emp-expiry').min = today;
  if (document.getElementById('psg-expiry')) document.getElementById('psg-expiry').min = today;
});

function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const tabName = item.getAttribute('data-tab');
      switchTab(tabName);
    });
  });
}

function switchTab(tabName) {
  // Update sidebar active classes
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  const activeNavItem = document.querySelector(`.nav-item[data-tab="${tabName}"]`);
  if (activeNavItem) activeNavItem.classList.add('active');
  
  // Hide all views
  document.querySelectorAll('.dashboard-tab').forEach(tab => tab.classList.remove('active'));
  
  // Show target view
  const targetView = document.getElementById(`view-${tabName}`);
  if (targetView) targetView.classList.add('active');
  
  // Update header titles
  const titles = {
    dashboard: { main: 'Corporate Dashboard', sub: 'Welcome back, Sarah. Here is your corporate fleet summary.' },
    bookings: { main: 'Charter Bookings', sub: 'Setup passenger manifests, copy rosters, or upload flight manifests.' },
    fleet: { main: 'Private Fleet Pool', sub: 'Inspect aircraft details, passenger limits, and range specifications.' },
    schedules: { main: 'Flight Schedules', sub: 'View June 2026 flight allocations in a calendar interface.' },
    passengers: { main: 'Passenger Directory', sub: 'Manage saved profiles, TSA PreCheck credentials, and passport validity.' },
    profiles: { main: 'Coordinator & Travel Preferences', sub: 'Manage corporate profiles and default catering/cabin preferences.' },
    billing: { main: 'Corporate Billing', sub: 'Track charter invoice history, statement due balances, and credit details.' },
    reports: { main: 'Spend & Usage Reports', sub: 'Review corporate charter spend analysis, carbon offset offsets, and routing metrics.' }
  };
  
  if (titles[tabName]) {
    document.getElementById('page-title').innerText = titles[tabName].main;
    document.getElementById('page-subtitle').innerText = titles[tabName].sub;
  }

  // Handle specific tab re-render requirements
  if (tabName === 'dashboard') {
    renderDashboardData();
  } else if (tabName === 'bookings') {
    closeManifestEditor();
    renderFlightsList();
  } else if (tabName === 'passengers') {
    renderDirectory();
  } else if (tabName === 'schedules') {
    renderCalendar();
  } else if (tabName === 'billing') {
    renderBilling();
  }
}

// Helper to push updates into Dashboard Log
function logActivity(text, type = 'info') {
  operationsLog.unshift({
    id: Date.now(),
    time: 'Just now',
    type: type,
    text: text
  });
  if (operationsLog.length > 8) operationsLog.pop();
}

// ==========================================
// 3. Render Dashboard View Data
// ==========================================

function renderDashboardData() {
  // Update Overview statistics counts
  document.getElementById('stat-bookings-count').innerText = flights.filter(f => f.status !== 'Past').length;
  document.getElementById('stat-passenger-count').innerText = companyDirectory.length;
  
  // Render Recent Activity Logs
  const container = document.getElementById('dashboard-recent-activity');
  if (!container) return;
  container.innerHTML = '';
  
  operationsLog.forEach(log => {
    let iconClass = 'fa-circle-info text-primary';
    let cardBorder = 'var(--border-color)';
    
    if (log.type === 'success') {
      iconClass = 'fa-circle-check';
    } else if (log.type === 'warning') {
      iconClass = 'fa-triangle-exclamation';
    }

    const card = document.createElement('div');
    card.className = 'flight-card';
    card.style.padding = '0.75rem 1rem';
    card.innerHTML = `
      <div style="display:flex; align-items:center; gap: 0.75rem; width: 100%;">
        <div class="aircraft-icon" style="width:30px; height:30px; border-radius:6px;">
          <i class="fa-solid ${iconClass}" style="${log.type === 'warning' ? 'color:var(--color-warning);' : log.type === 'success' ? 'color:var(--color-success);' : 'color:var(--color-primary);'}"></i>
        </div>
        <div style="flex-grow:1;">
          <p style="font-size:0.8rem; font-weight:500; line-height:1.3;">${log.text}</p>
        </div>
        <span style="font-size:0.65rem; color:var(--text-muted); white-space:nowrap; margin-left: auto;">${log.time}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

// ==========================================
// 4. Live Jet Tracker Map Target Updates
// ==========================================

let mapTargets = [
  { id: 'tgt-1', callsign: 'N900AP (KJFK→EGLL)', x: 45, y: 35, speedX: 0.12, speedY: -0.04 },
  { id: 'tgt-2', callsign: 'N728AP (KSFO→KTEB)', x: 65, y: 70, speedX: -0.08, speedY: -0.1 },
  { id: 'tgt-3', callsign: 'N350AP (VHHH→RJTT)', x: 25, y: 55, speedX: 0.06, speedY: 0.06 }
];

function initRadarSimulation() {
  const radarContainer = document.getElementById('radar-tracker');
  if (!radarContainer) return;
  
  // Render targets initially
  mapTargets.forEach(tgt => {
    const el = document.createElement('div');
    el.id = tgt.id;
    el.className = 'radar-target';
    el.innerHTML = `
      <i class="fa-solid fa-plane"></i>
      <span class="radar-target-label">${tgt.callsign}</span>
    `;
    radarContainer.appendChild(el);
  });
  
  // Update targets
  setInterval(() => {
    mapTargets.forEach(tgt => {
      tgt.x += tgt.speedX;
      tgt.y += tgt.speedY;
      
      if (tgt.x < 5 || tgt.x > 95) tgt.speedX *= -1;
      if (tgt.y < 5 || tgt.y > 95) tgt.speedY *= -1;
      
      const el = document.getElementById(tgt.id);
      if (el) {
        el.style.left = `${tgt.x}%`;
        el.style.top = `${tgt.y}%`;
        
        const angle = Math.atan2(tgt.speedY, tgt.speedX) * (180 / Math.PI);
        const icon = el.querySelector('i');
        if (icon) {
          icon.style.transform = `rotate(${angle + 45}deg)`;
        }
      }
    });
  }, 150);
}

// ==========================================
// 5. Bookings Flight List & Roster Manifest
// ==========================================

function renderFlightsList() {
  const tbody = document.getElementById('flights-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';
  
  flights.forEach(f => {
    let badgeHtml = '';
    if (f.status === 'Past') {
      badgeHtml = `<span class="badge badge-success">Completed (${f.manifest.length})</span>`;
    } else if (f.manifest.length === 0) {
      badgeHtml = `<span class="badge badge-danger">No Manifest</span>`;
    } else if (f.manifest.length < 3) {
      badgeHtml = `<span class="badge badge-warning">Incomplete (${f.manifest.length}/${f.capacity})</span>`;
    } else {
      badgeHtml = `<span class="badge badge-success">Ready (${f.manifest.length}/${f.capacity})</span>`;
    }

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <div style="font-weight: 600;">${f.from} <i class="fa-solid fa-arrow-right" style="font-size: 0.75rem; color:var(--text-muted); margin: 0 4px;"></i> ${f.to}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">${f.status === 'Active' ? 'Active Flight' : f.status + ' Flight'}</div>
      </td>
      <td>
        <div style="font-size: 0.85rem;">${f.fromCity} to ${f.toCity}</div>
      </td>
      <td>
        <div style="font-weight: 500; font-size: 0.85rem;">${formatDate(f.date)}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">${f.time}</div>
      </td>
      <td>
        <div style="font-size: 0.85rem; font-weight: 600;">${f.aircraft}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">${f.tail}</div>
      </td>
      <td>${badgeHtml}</td>
      <td>
        ${f.status === 'Past' 
          ? `<button class="btn btn-secondary btn-sm" onclick="showToast('Past records cannot be modified.', 'info')" style="padding: 0.35rem 0.65rem; font-size:0.7rem;">View-Only</button>`
          : `<button class="btn btn-accent btn-sm" onclick="openManifestEditor('${f.id}')" style="padding: 0.35rem 0.65rem; font-size:0.7rem;"><i class="fa-solid fa-user-pen"></i> Manifest</button>`
        }
      </td>
    `;
    tbody.appendChild(row);
  });
}

function openManifestEditor(flightId) {
  const flight = flights.find(f => f.id === flightId);
  if (!flight) return;
  
  activeFlightId = flightId;
  currentManifestTemp = JSON.parse(JSON.stringify(flight.manifest));
  
  document.getElementById('flights-list-view').style.display = 'none';
  document.getElementById('manifest-editor-view').style.display = 'block';
  
  document.getElementById('editor-flight-route').innerText = `Roster Setup: ${flight.from} → ${flight.to}`;
  document.getElementById('editor-flight-details').innerText = `${flight.aircraft} • ${flight.tail} • ${formatDate(flight.date)} at ${flight.time}`;
  
  const copySelect = document.getElementById('copy-manifest-select');
  copySelect.innerHTML = '<option value="">Clone Past Manifest...</option>';
  
  flights.filter(f => f.id !== flightId && f.manifest.length > 0).forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.innerText = `${f.from}→${f.to} (${formatDate(f.date)}) - ${f.manifest.length} Pax`;
    copySelect.appendChild(opt);
  });
  
  document.getElementById('directory-picker-search').value = '';
  renderManifestWorkspace();
  showToast(`Manifest editor opened.`, 'info');
}

function closeManifestEditor() {
  activeFlightId = null;
  currentManifestTemp = [];
  document.getElementById('flights-list-view').style.display = 'block';
  document.getElementById('manifest-editor-view').style.display = 'none';
}

function renderManifestWorkspace() {
  const flight = flights.find(f => f.id === activeFlightId);
  if (!flight) return;
  
  const tbody = document.getElementById('manifest-passengers-tbody');
  const emptyState = document.getElementById('manifest-empty-state');
  const countSpan = document.getElementById('manifest-count');
  const capacityBadge = document.getElementById('manifest-capacity-badge');
  
  tbody.innerHTML = '';
  countSpan.innerText = currentManifestTemp.length;
  
  capacityBadge.innerText = `Capacity: ${currentManifestTemp.length} / ${flight.capacity}`;
  if (currentManifestTemp.length > flight.capacity) {
    capacityBadge.className = 'badge badge-danger';
  } else if (currentManifestTemp.length === flight.capacity) {
    capacityBadge.className = 'badge badge-success';
  } else {
    capacityBadge.className = 'badge badge-warning';
  }
  
  if (currentManifestTemp.length === 0) {
    emptyState.style.display = 'block';
    tbody.parentElement.style.display = 'none';
  } else {
    emptyState.style.display = 'none';
    tbody.parentElement.style.display = 'table';
    
    currentManifestTemp.forEach((pax, index) => {
      const isExpired = new Date(pax.expiry) < new Date();
      const isSoon = new Date(pax.expiry) < new Date(new Date().setDate(new Date().getDate() + 90));
      
      let passportBadge = `<span style="font-family:monospace;">${pax.passport}</span>`;
      if (isExpired) {
        passportBadge += ` <span class="badge badge-danger" style="font-size:0.55rem; padding: 0.1rem 0.25rem;"><i class="fa-solid fa-triangle-exclamation"></i> EXPIRED</span>`;
      } else if (isSoon) {
        passportBadge += ` <span class="badge badge-warning" style="font-size:0.55rem; padding: 0.1rem 0.25rem;"><i class="fa-solid fa-clock"></i> WARNING</span>`;
      }

      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <div class="table-profile-cell">
            <div class="table-avatar">${getInitials(pax.name)}</div>
            <div class="table-profile-info">
              <span class="table-profile-name" style="font-weight:600;">${pax.name}</span>
            </div>
          </div>
        </td>
        <td>${passportBadge}</td>
        <td>${pax.dob ? formatDate(pax.dob) : 'N/A'}</td>
        <td>${pax.nationality}</td>
        <td>
          <button class="btn btn-danger btn-icon-only btn-sm" onclick="removePassengerFromManifest(${index})" title="Remove">
            <i class="fa-solid fa-user-minus"></i>
          </button>
        </td>
      `;
      tbody.appendChild(row);
    });
  }
  
  renderDirectoryPicker();
}

function renderDirectoryPicker() {
  const container = document.getElementById('picker-directory-list');
  if (!container) return;
  container.innerHTML = '';
  
  const searchVal = document.getElementById('directory-picker-search').value.toLowerCase();
  
  const filtered = companyDirectory.filter(emp => 
    emp.name.toLowerCase().includes(searchVal) || 
    emp.title.toLowerCase().includes(searchVal)
  );
  
  filtered.forEach(emp => {
    const isAdded = currentManifestTemp.some(pax => pax.passport === emp.passport);
    const item = document.createElement('div');
    item.className = 'picker-item';
    
    if (isAdded) {
      item.innerHTML = `
        <div class="picker-info">
          <span class="picker-name">${emp.name}</span>
          <span class="picker-title">${emp.title}</span>
        </div>
        <div class="picker-added-check"><i class="fa-solid fa-circle-check"></i></div>
      `;
      item.onclick = () => {
        const idx = currentManifestTemp.findIndex(p => p.passport === emp.passport);
        if (idx !== -1) removePassengerFromManifest(idx);
      };
    } else {
      item.innerHTML = `
        <div class="picker-info">
          <span class="picker-name">${emp.name}</span>
          <span class="picker-title">${emp.title}</span>
        </div>
        <div class="picker-icon-add"><i class="fa-solid fa-plus"></i></div>
      `;
      item.onclick = () => {
        addPassengerFromDirectory(emp);
      };
    }
    container.appendChild(item);
  });
}

function filterPickerDirectory(val) {
  renderDirectoryPicker();
}

function addPassengerFromDirectory(emp) {
  if (currentManifestTemp.some(pax => pax.passport === emp.passport)) {
    showToast(`${emp.name} already in manifest`, 'warning');
    return;
  }
  
  currentManifestTemp.push({
    name: emp.name,
    passport: emp.passport,
    dob: emp.dob,
    expiry: emp.expiry,
    nationality: emp.nationality
  });
  
  renderManifestWorkspace();
  showToast(`Added ${emp.name}`, 'success');
}

function removePassengerFromManifest(index) {
  const removedPax = currentManifestTemp[index];
  currentManifestTemp.splice(index, 1);
  renderManifestWorkspace();
  if (removedPax) {
    showToast(`Removed ${removedPax.name}`, 'info');
  }
}

function copyManifestFromFlight(sourceFlightId) {
  if (!sourceFlightId) return;
  const sourceFlight = flights.find(f => f.id === sourceFlightId);
  if (!sourceFlight || sourceFlight.manifest.length === 0) return;
  
  const confirmCopy = currentManifestTemp.length === 0 || confirm("Overwrite current manifest?");
  if (!confirmCopy) {
    document.getElementById('copy-manifest-select').value = '';
    return;
  }
  
  currentManifestTemp = JSON.parse(JSON.stringify(sourceFlight.manifest));
  renderManifestWorkspace();
  document.getElementById('copy-manifest-select').value = '';
  showToast(`Copied manifest (${sourceFlight.manifest.length} passengers)`, 'success');
}

// CSV Manifest Loader
function initCSVDragAndDrop() {
  const dragArea = document.getElementById('csv-drag-area');
  if (!dragArea) return;
  
  ['dragenter', 'dragover'].forEach(name => {
    dragArea.addEventListener(name, (e) => {
      e.preventDefault();
      dragArea.classList.add('dragover');
    });
  });
  
  ['dragleave', 'drop'].forEach(name => {
    dragArea.addEventListener(name, (e) => {
      e.preventDefault();
      dragArea.classList.remove('dragover');
    });
  });
  
  dragArea.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    if (files.length > 0) handleCSVFile(files[0]);
  });
}

function handleCSVFileSelected(event) {
  const file = event.target.files[0];
  if (file) handleCSVFile(file);
}

function handleCSVFile(file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    parseCSVManifestText(e.target.result);
  };
  reader.readAsText(file);
}

function parseCSVManifestText(text) {
  try {
    const lines = text.split(/\n/);
    let addedCount = 0;
    
    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue;
      const cols = lines[i].split(',').map(c => c.trim().replace(/^["']|["']$/g, ''));
      if (cols.length < 2) continue;
      
      const name = cols[0];
      const passport = cols[1];
      const expiry = cols[2] || '2030-01-01';
      const dob = cols[3] || '1980-01-01';
      const nationality = cols[4] || 'United States';
      
      if (currentManifestTemp.some(p => p.passport === passport)) continue;
      
      currentManifestTemp.push({ name, passport, expiry, dob, nationality });
      addedCount++;
    }
    
    renderManifestWorkspace();
    closeModal('modal-csv');
    showToast(`CSV Parsed: added ${addedCount} passengers`, 'success');
  } catch (err) {
    showToast('Failed to parse CSV', 'danger');
  }
}

function loadDemoCSV() {
  const demoCSV = `name,passport,expiry,dob,nationality
Marcus Aurelius,IT29384918,2030-04-18,1979-04-26,Italy
Isabella Rossellini,IT39281048,2028-09-02,1981-06-18,Italy
Jean-Paul Belmondo,FR92810398,2027-10-15,1985-04-09,France`;
  parseCSVManifestText(demoCSV);
}

function handlePassengerSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('psg-name').value;
  const passport = document.getElementById('psg-passport').value;
  const expiry = document.getElementById('psg-expiry').value;
  const dob = document.getElementById('psg-dob').value;
  const nationality = document.getElementById('psg-nationality').value;
  
  if (currentManifestTemp.some(p => p.passport === passport)) {
    showToast(`Passport already exists in manifest`, 'warning');
    return;
  }
  
  currentManifestTemp.push({ name, passport, expiry, dob, nationality });
  renderManifestWorkspace();
  closeModal('modal-passenger');
  document.getElementById('form-passenger').reset();
  showToast(`Passenger added manually`, 'success');
}

function saveCurrentManifest() {
  const flightIndex = flights.findIndex(f => f.id === activeFlightId);
  if (flightIndex === -1) return;
  
  flights[flightIndex].manifest = JSON.parse(JSON.stringify(currentManifestTemp));
  
  logActivity(`Manifest updated for flight to ${flights[flightIndex].toCity} (${currentManifestTemp.length} passengers)`, 'success');
  
  renderFlightsList();
  closeManifestEditor();
  showToast('Manifest saved & locked.', 'success');
}

// ==========================================
// 6. Fleet View Tab
// ==========================================

function renderFleet() {
  const container = document.getElementById('fleet-jets-container');
  if (!container) return;
  container.innerHTML = '';
  
  fleetJets.forEach(jet => {
    let statusClass = 'badge-success';
    if (jet.status === 'In Flight') statusClass = 'badge-accent';
    else if (jet.status === 'Maintenance') statusClass = 'badge-warning';

    const card = document.createElement('div');
    card.className = 'flight-card';
    card.style.flexDirection = 'column';
    card.style.alignItems = 'flex-start';
    card.style.gap = '0.75rem';
    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <div class="aircraft-icon"><i class="fa-solid fa-plane-up"></i></div>
          <div>
            <h4 style="font-weight:600; font-size:0.9rem;">${jet.model}</h4>
            <span style="font-family:monospace; font-size:0.7rem; color:var(--text-muted);">${jet.tail}</span>
          </div>
        </div>
        <span class="badge ${statusClass}">${jet.status}</span>
      </div>
      
      <div style="width:100%; display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; font-size:0.75rem; border-top:1px solid var(--border-color); padding-top:0.5rem;">
        <div><span style="color:var(--text-muted);">Capacity:</span> ${jet.capacity} seats</div>
        <div><span style="color:var(--text-muted);">Range:</span> ${jet.range}</div>
        <div><span style="color:var(--text-muted);">Speed:</span> ${jet.speed}</div>
      </div>
    `;
    container.appendChild(card);
  });
}

// ==========================================
// 7. Schedules Tab (Calendar logic)
// ==========================================

function renderCalendar() {
  const grid = document.getElementById('calendar-days-grid');
  if (!grid) return;
  grid.innerHTML = '';
  
  // June 2026 starts on Monday (1 day offset if Sunday is index 0)
  // Let's draw 1 empty cell for Sunday
  const emptyCell = document.createElement('div');
  emptyCell.className = 'calendar-day empty';
  grid.appendChild(emptyCell);
  
  // June has 30 days
  for (let day = 1; day <= 30; day++) {
    const dayCell = document.createElement('div');
    dayCell.className = 'calendar-day';
    if (day === 9) dayCell.classList.add('today'); // Let's set June 9 as "Today" matching our current local time simulation
    
    dayCell.innerHTML = `<span class="day-number">${day}</span>`;
    
    // Look up if any flight falls on this day in June 2026
    const dateStr = `2026-06-${day < 10 ? '0' + day : day}`;
    const dayFlights = flights.filter(f => f.date === dateStr);
    
    dayFlights.forEach(f => {
      const eventEl = document.createElement('div');
      eventEl.className = `calendar-event ${f.status === 'Active' ? 'event-active' : 'event-scheduled'}`;
      eventEl.innerText = `${f.from}→${f.to} (${f.tail})`;
      eventEl.title = `${f.aircraft} - Departs ${f.time}`;
      eventEl.onclick = (e) => {
        e.stopPropagation();
        switchTab('bookings');
        if (f.status !== 'Past') {
          openManifestEditor(f.id);
        } else {
          showToast(`Locked past flight records.`, 'info');
        }
      };
      dayCell.appendChild(eventEl);
    });
    
    grid.appendChild(dayCell);
  }
}

// ==========================================
// 8. Roster Directory Management
// ==========================================

function renderDirectory() {
  const tbody = document.getElementById('directory-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';
  
  const searchVal = document.getElementById('directory-main-search').value.toLowerCase();
  
  const filtered = companyDirectory.filter(emp => 
    emp.name.toLowerCase().includes(searchVal) || 
    emp.email.toLowerCase().includes(searchVal) || 
    emp.title.toLowerCase().includes(searchVal) || 
    emp.passport.toLowerCase().includes(searchVal)
  );
  
  filtered.forEach(emp => {
    const isExpired = new Date(emp.expiry) < new Date();
    const isSoon = new Date(emp.expiry) < new Date(new Date().setDate(new Date().getDate() + 90));
    
    let expiryHtml = `<span class="badge badge-success">Valid</span>`;
    if (isExpired) {
      expiryHtml = `<span class="badge badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> Expired</span>`;
    } else if (isSoon) {
      expiryHtml = `<span class="badge badge-warning"><i class="fa-solid fa-clock"></i> Expiring</span>`;
    }

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <div class="table-profile-cell">
          <div class="table-avatar">${getInitials(emp.name)}</div>
          <div class="table-profile-info">
            <span class="table-profile-name">${emp.name}</span>
            <span class="table-profile-email">${emp.email}</span>
          </div>
        </div>
      </td>
      <td><div style="font-size: 0.8rem; font-weight: 500;">${emp.title}</div></td>
      <td>
        <div style="font-family: monospace; font-size: 0.8rem;">${emp.passport}</div>
        <div style="font-size: 0.65rem; color: var(--text-muted);">${emp.nationality}</div>
      </td>
      <td>
        <div style="font-size: 0.8rem; font-weight: 500; margin-bottom: 0.15rem;">${formatDate(emp.expiry)}</div>
        ${expiryHtml}
      </td>
      <td><span style="font-family: monospace; font-size: 0.8rem;">${emp.ktn || '<span style="color:var(--text-dim);">None</span>'}</span></td>
      <td>
        <div style="display:flex; gap:0.35rem;">
          <button class="btn btn-secondary btn-icon-only btn-sm" onclick="showToast('Profile editing is simulated.', 'info')" title="Edit">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button class="btn btn-danger btn-icon-only btn-sm" onclick="deleteDirectoryProfile('${emp.id}')" title="Delete">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function filterMainDirectory(val) {
  renderDirectory();
}

function deleteDirectoryProfile(empId) {
  const index = companyDirectory.findIndex(emp => emp.id === empId);
  if (index === -1) return;
  
  const empName = companyDirectory[index].name;
  if (confirm(`Remove ${empName} from the roster?`)) {
    companyDirectory.splice(index, 1);
    renderDirectory();
    logActivity(`Passenger profile for ${empName} was deleted from database.`, 'warning');
    showToast(`Removed profile`, 'info');
  }
}

function handleEmployeeSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('emp-name').value;
  const email = document.getElementById('emp-email').value;
  const title = document.getElementById('emp-title').value;
  const passport = document.getElementById('emp-passport').value;
  const expiry = document.getElementById('emp-expiry').value;
  const dob = document.getElementById('emp-dob').value;
  const nationality = document.getElementById('emp-nationality').value;
  const ktn = document.getElementById('emp-ktn').value;
  
  if (companyDirectory.some(emp => emp.passport === passport)) {
    showToast(`Passenger already exists in database`, 'warning');
    return;
  }
  
  const newEmp = {
    id: `emp-${Date.now()}`,
    name, email, title: title || 'Staff Member', passport, expiry, dob, nationality, ktn
  };
  
  companyDirectory.push(newEmp);
  renderDirectory();
  closeModal('modal-employee');
  document.getElementById('form-employee').reset();
  
  logActivity(`New passenger profile created for ${name}.`, 'success');
  showToast(`Profile created for ${name}`, 'success');
}

// ==========================================
// 9. Billing Ledger Tab Rendering
// ==========================================

function renderBilling() {
  const container = document.getElementById('billing-ledger-list');
  if (!container) return;
  container.innerHTML = '';
  
  billingInvoices.forEach(inv => {
    let statBadge = '';
    if (inv.status === 'Paid') {
      statBadge = '<span class="badge badge-success">Paid</span>';
    } else {
      statBadge = '<span class="badge badge-warning">Pending Approval</span>';
    }

    const item = document.createElement('div');
    item.className = 'invoice-item';
    item.innerHTML = `
      <div style="display:flex; align-items:center; gap:0.75rem;">
        <div class="aircraft-icon" style="width:32px; height:32px;"><i class="fa-solid fa-file-invoice-dollar"></i></div>
        <div>
          <h4 style="font-size:0.85rem; font-weight:600;">${inv.id} (${inv.route})</h4>
          <span style="font-size:0.7rem; color:var(--text-muted);">${formatDate(inv.date)} • ${inv.method}</span>
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:0.85rem;">
        <span style="font-weight:700; font-size:0.9rem;">${inv.amount}</span>
        ${statBadge}
        <button class="btn btn-secondary btn-icon-only btn-sm" onclick="showToast('Downloading invoice PDF is a prototype shortcut.', 'success')" title="Download Statement">
          <i class="fa-solid fa-download"></i>
        </button>
      </div>
    `;
    container.appendChild(item);
  });
}

// ==========================================
// 10. Preference Submits
// ==========================================

function handlePreferencesSubmit(e) {
  e.preventDefault();
  const catering = document.querySelector('input[name="catering"]:checked').value;
  const seatingEls = document.querySelectorAll('input[name="seating"]:checked');
  const seating = Array.from(seatingEls).map(el => el.value).join(', ') || 'Standard Layout';
  const airport = document.getElementById('pref-airport').value;
  
  logActivity(`Global travel preferences updated: Hub ${airport}, Cabin layout set to ${seating}.`, 'info');
  showToast('Preferences updated successfully!', 'success');
}

// ==========================================
// 11. General Helper functions
// ==========================================

function openModal(modalId) {
  document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

function openAddEmployeeModal() {
  openModal('modal-employee');
}

function openAddPassengerModal() {
  openModal('modal-passenger');
}

function openCSVModal() {
  openModal('modal-csv');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getInitials(name) {
  if (!name) return '??';
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

function showToast(message, type = 'info') {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'fa-circle-info';
  if (type === 'success') icon = 'fa-circle-check';
  else if (type === 'warning') icon = 'fa-triangle-exclamation';
  else if (type === 'danger') icon = 'fa-circle-exclamation';
  
  toast.innerHTML = `
    <i class="fa-solid ${icon}"></i>
    <div class="toast-content">${message}</div>
  `;
  
  stack.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3500);
}
