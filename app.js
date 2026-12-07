/**
 * CampusFlow AI v2.1 - Robust role-aware app
 * Fixes: Sign in/out, profile menu, notifications, content population
 */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  // ---------- Auth ----------
  function getRole() { return localStorage.getItem('cf_role'); }
  function getName() { return localStorage.getItem('cf_name') || 'User'; }
  function isLoggedIn() { return !!getRole(); }

  function requireAuth() {
    if (location.pathname.endsWith('login.html')) return true;
    if (!isLoggedIn()) {
      location.href = 'login.html';
      return false;
    }
    return true;
  }

  function logout() {
    localStorage.removeItem('cf_role');
    localStorage.removeItem('cf_name');
    location.href = 'login.html';
  }

  // ---------- Navigation config ----------
  const NAV = {
    student: [
      { href: 'dashboard.html', label: 'Dashboard' },
      { href: 'timetable.html', label: 'Timetable' },
      { href: 'notes.html', label: 'Notes Hub' },
      { href: 'placements.html', label: 'Placements' },
      { href: 'events.html', label: 'Events' },
      { href: 'groups.html', label: 'Study Groups' },
      { href: 'market.html', label: 'Marketplace' },
      { href: 'community.html', label: 'Community' },
      { href: 'profile.html', label: 'My Profile' }
    ],
    faculty: [
      { href: 'faculty-dashboard.html', label: 'Faculty Home' },
      { href: 'notes.html', label: 'Notes Hub' },
      { href: 'events.html', label: 'Events' },
      { href: 'community.html', label: 'Community' },
      { href: 'profile.html', label: 'My Profile' }
    ],
    admin: [
      { href: 'admin-dashboard.html', label: 'Admin Home' },
      { href: 'dashboard.html', label: 'Student View' },
      { href: 'faculty-dashboard.html', label: 'Faculty View' },
      { href: 'placements.html', label: 'Placements' },
      { href: 'events.html', label: 'Events' },
      { href: 'community.html', label: 'Community' },
      { href: 'profile.html', label: 'My Profile' }
    ]
  };

  function buildSidebar() {
    const role = getRole() || 'student';
    const nav = $('#sidebarNav') || $('.sidebar-nav');
    if (!nav) return;

    const items = NAV[role] || NAV.student;
    const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    nav.innerHTML = items.map(i => {
      const active = current === i.href.toLowerCase() ? 'active' : '';
      return `<a href="${i.href}" class="nav-link ${active}">${i.label}</a>`;
    }).join('');

    // Sidebar user info
    const nameEl = $('#sideName') || $('.user-name');
    const avatarEl = $('#sideAvatar') || $('.avatar');
    if (nameEl) nameEl.textContent = getName();
    if (avatarEl) avatarEl.textContent = (getName()[0] || 'U').toUpperCase();
  }

  // ---------- Topbar: Profile dropdown + Notifications ----------
  function injectTopbarControls() {
    const right = $('.topbar-right');
    if (!right) return;

    // Clear existing dynamic parts to avoid duplicates, keep search if present
    const existingProfile = right.querySelector('.topbar-profile');
    if (existingProfile) existingProfile.remove();
    // Keep search box and notif if they exist, otherwise create

    let notifBtn = $('#notifBtn');
    if (!notifBtn) {
      notifBtn = document.createElement('button');
      notifBtn.className = 'btn btn-icon';
      notifBtn.id = 'notifBtn';
      notifBtn.setAttribute('aria-label', 'Notifications');
      notifBtn.innerHTML = '🔔';
      right.appendChild(notifBtn);
    }

    // Profile block
    const role = getRole() || 'student';
    const roleClass = role === 'admin' ? 'role-admin' : role === 'faculty' ? 'role-faculty' : 'role-student';
    const profileHTML = `
      <div class="topbar-profile" id="topbarProfile">
        <div class="avatar-sm" id="topAvatar">${(getName()[0] || 'U').toUpperCase()}</div>
        <span class="profile-name" id="topName">${getName()}</span>
        <span style="font-size:0.7rem;opacity:0.7;">▾</span>
        <div class="profile-dropdown" id="profileDropdown">
          <div style="padding:0.75rem 1rem;border-bottom:1px solid var(--border);">
            <strong>${getName()}</strong>
            <div><span class="role-badge ${roleClass}">${role}</span></div>
          </div>
          <a href="profile.html">👤 My Profile</a>
          <a href="login.html">🔄 Switch Role</a>
          <div class="divider"></div>
          <button type="button" id="dropdownLogout">🚪 Sign Out</button>
        </div>
      </div>`;
    right.insertAdjacentHTML('beforeend', profileHTML);

    // Also ensure a Sign Out button is available in topbar for clarity
    let logoutBtn = $('#logoutBtn');
    if (!logoutBtn) {
      logoutBtn = document.createElement('button');
      logoutBtn.className = 'btn btn-secondary btn-sm';
      logoutBtn.id = 'logoutBtn';
      logoutBtn.textContent = 'Sign Out';
      right.appendChild(logoutBtn);
    }
  }

  function initProfileDropdown() {
    const trigger = $('#topbarProfile');
    const dropdown = $('#profileDropdown');
    if (!trigger || !dropdown) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    document.addEventListener('click', () => dropdown.classList.remove('open'));
    dropdown.addEventListener('click', (e) => e.stopPropagation());

    $('#dropdownLogout')?.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  }

  // ---------- Toast & Modal ----------
  function showToast(msg, type = 'info') {
    let box = $('#toastContainer');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toastContainer';
      box.className = 'toast-container';
      document.body.appendChild(box);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    const icons = { info: 'ℹ️', success: '✅', error: '❌', warning: '⚠️' };
    t.innerHTML = `<span>${icons[type] || icons.info}</span><span>${msg}</span>`;
    box.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transform = 'translateX(40px)';
      t.style.transition = 'all 0.3s';
      setTimeout(() => t.remove(), 300);
    }, 3200);
  }

  function openModal(html) {
    let o = $('#modalOverlay');
    let b = $('#modalBody');
    if (!o) {
      // create if missing
      document.body.insertAdjacentHTML('beforeend', `
        <div class="modal-overlay" id="modalOverlay" hidden>
          <div class="modal" id="modal">
            <button class="modal-close" id="modalClose">×</button>
            <div class="modal-body" id="modalBody"></div>
          </div>
        </div>`);
      o = $('#modalOverlay');
      b = $('#modalBody');
      $('#modalClose')?.addEventListener('click', closeModal);
      o.addEventListener('click', e => { if (e.target === o) closeModal(); });
    }
    if (b) b.innerHTML = html || '';
    o.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const o = $('#modalOverlay');
    if (o) {
      o.hidden = true;
      document.body.style.overflow = '';
    }
    const b = $('#modalBody');
    if (b) b.innerHTML = '';
  }

  function initModal() {
    const o = $('#modalOverlay');
    const c = $('#modalClose');
    if (c) c.addEventListener('click', closeModal);
    if (o) {
      o.hidden = true;
      o.addEventListener('click', e => { if (e.target === o) closeModal(); });
    }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }

  function initNotifications() {
    const btn = $('#notifBtn');
    if (!btn) return;
    // Remove old listeners by cloning
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);

    newBtn.addEventListener('click', () => {
      const role = getRole() || 'student';
      let items = '';
      if (role === 'student') {
        items = `
          <div style="padding:0.75rem;background:var(--primary-50);border-radius:0.5rem;border-left:3px solid var(--primary);margin-bottom:0.5rem;">
            <strong>Deadline</strong><br><span class="text-muted" style="font-size:0.875rem;">Networks Quiz due in 3 days</span>
          </div>
          <div style="padding:0.75rem;background:var(--bg-muted);border-radius:0.5rem;margin-bottom:0.5rem;">
            <strong>Placement</strong><br><span class="text-muted" style="font-size:0.875rem;">Microsoft SWE Intern applications open</span>
          </div>
          <div style="padding:0.75rem;background:var(--bg-muted);border-radius:0.5rem;margin-bottom:0.5rem;">
            <strong>Study Group</strong><br><span class="text-muted" style="font-size:0.875rem;">DSA Warriors meeting tonight 8 PM</span>
          </div>
          <div style="padding:0.75rem;background:var(--bg-muted);border-radius:0.5rem;">
            <strong>Event</strong><br><span class="text-muted" style="font-size:0.875rem;">Google Cloud Study Jam this weekend</span>
          </div>`;
      } else if (role === 'faculty') {
        items = `
          <div style="padding:0.75rem;background:var(--primary-50);border-radius:0.5rem;border-left:3px solid var(--primary);margin-bottom:0.5rem;">
            <strong>Attendance</strong><br><span class="text-muted" style="font-size:0.875rem;">Mark attendance for CSE 3A today</span>
          </div>
          <div style="padding:0.75rem;background:var(--bg-muted);border-radius:0.5rem;margin-bottom:0.5rem;">
            <strong>Grading</strong><br><span class="text-muted" style="font-size:0.875rem;">18 submissions pending evaluation</span>
          </div>
          <div style="padding:0.75rem;background:var(--bg-muted);border-radius:0.5rem;">
            <strong>Meeting</strong><br><span class="text-muted" style="font-size:0.875rem;">Department meeting tomorrow 11 AM</span>
          </div>`;
      } else {
        items = `
          <div style="padding:0.75rem;background:var(--primary-50);border-radius:0.5rem;border-left:3px solid var(--primary);margin-bottom:0.5rem;">
            <strong>System</strong><br><span class="text-muted" style="font-size:0.875rem;">All services running normally</span>
          </div>
          <div style="padding:0.75rem;background:var(--bg-muted);border-radius:0.5rem;margin-bottom:0.5rem;">
            <strong>Users</strong><br><span class="text-muted" style="font-size:0.875rem;">12 new student registrations today</span>
          </div>
          <div style="padding:0.75rem;background:var(--bg-muted);border-radius:0.5rem;">
            <strong>Placement</strong><br><span class="text-muted" style="font-size:0.875rem;">New drive request from Wipro</span>
          </div>`;
      }
      openModal(`<h2 style="font-family:var(--font-display);margin-bottom:1rem;">Notifications</h2>${items}`);
    });
  }

  // ---------- Content population ----------
  function initCharts() {
    if (typeof Chart === 'undefined' || !window.CAMPUS_DATA) return;
    const gpaCtx = $('#gpaChart');
    if (gpaCtx) {
      new Chart(gpaCtx, {
        type: 'line',
        data: {
          labels: window.CAMPUS_DATA.gpaHistory.map(g => g.sem),
          datasets: [{
            label: 'GPA', data: window.CAMPUS_DATA.gpaHistory.map(g => g.gpa),
            borderColor: '#4f46e5', backgroundColor: 'rgba(79,70,229,0.1)',
            fill: true, tension: 0.4, pointBackgroundColor: '#4f46e5', pointRadius: 4
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { min: 7, max: 10, grid: { color: '#e2e8f0' } }, x: { grid: { display: false } } }
        }
      });
    }
    const attCtx = $('#attendanceChart');
    if (attCtx) {
      new Chart(attCtx, {
        type: 'bar',
        data: {
          labels: window.CAMPUS_DATA.attendance.map(a => a.subject),
          datasets: [{
            label: '%', data: window.CAMPUS_DATA.attendance.map(a => a.percent),
            backgroundColor: ['#4f46e5', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe'], borderRadius: 6
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, max: 100, grid: { color: '#e2e8f0' } }, x: { grid: { display: false } } }
        }
      });
    }
  }

  function initDeadlines() {
    const list = $('#deadlineList');
    if (!list) return;
    const data = (window.CAMPUS_DATA && window.CAMPUS_DATA.deadlines) || [
      { title: 'Networks Quiz', course: 'Computer Networks', due: '2025-12-10', priority: 'high' },
      { title: 'DBMS Project Submission', course: 'DBMS', due: '2025-12-12', priority: 'high' },
      { title: 'ML Assignment 3', course: 'Machine Learning', due: '2025-12-15', priority: 'medium' },
      { title: 'OS Lab Report', course: 'Operating Systems', due: '2025-12-18', priority: 'low' }
    ];
    const pri = { high: 'badge-danger', medium: 'badge-warning', low: 'badge-info' };
    list.innerHTML = data.map(d => `
      <div class="flex items-center justify-between" style="padding:0.75rem 0;border-bottom:1px solid var(--border);">
        <div><strong>${d.title}</strong><div class="text-muted" style="font-size:0.8rem;">${d.course} · Due ${d.due}</div></div>
        <span class="badge ${pri[d.priority] || 'badge-info'}">${d.priority}</span>
      </div>`).join('');
  }

  function initTimetable() {
    const wrap = $('#timetableWrap');
    if (!wrap) return;
    const data = (window.CAMPUS_DATA && window.CAMPUS_DATA.timetable) || [];
    if (!data.length) {
      wrap.innerHTML = '<div class="empty-state"><div class="icon">📅</div><p>No timetable data</p></div>';
      return;
    }
    wrap.innerHTML = data.map(day => `
      <div class="card mb-3">
        <div class="card-header"><h3 class="card-title">${day.day}</h3></div>
        <div class="card-body" style="padding:0.5rem 1.25rem;">
          ${day.slots.map(s => `
            <div class="flex justify-between" style="padding:0.5rem 0;border-bottom:1px solid var(--border);">
              <span><strong>${s.time}</strong> · ${s.sub}</span>
              <span class="text-muted">${s.room}</span>
            </div>`).join('')}
        </div>
      </div>`).join('');
  }

  function initNotes() {
    const grid = $('#notesGrid');
    if (!grid) return;
    const data = (window.CAMPUS_DATA && window.CAMPUS_DATA.notes) || [];
    if (!data.length) {
      grid.innerHTML = '<div class="empty-state"><div class="icon">📘</div><p>No notes available</p></div>';
      return;
    }
    grid.innerHTML = data.map(n => `
      <article class="item-card">
        <div class="item-image">📘</div>
        <div class="item-body">
          <div class="item-cat">${n.subject}</div>
          <h3 class="item-name">${n.title}</h3>
          <p class="item-desc">Shared by ${n.author}</p>
          <div class="item-meta"><span>★ ${n.rating}</span><span class="text-muted">${n.downloads} downloads</span></div>
          <button class="btn btn-primary btn-sm download-note" data-id="${n.id}">Download</button>
        </div>
      </article>`).join('');
    $$('.download-note', grid).forEach(b => b.addEventListener('click', () => {
      const n = data.find(x => x.id == b.dataset.id);
      showToast(`Downloading "${n?.title || 'note'}"...`, 'success');
    }));
  }

  function initEvents() {
    const grid = $('#eventsGrid');
    if (!grid) return;
    const data = (window.CAMPUS_DATA && window.CAMPUS_DATA.events) || [];
    if (!data.length) {
      grid.innerHTML = '<div class="empty-state"><div class="icon">🎉</div><p>No upcoming events</p></div>';
      return;
    }
    const icons = { Festival: '🎉', Workshop: '☁️', Placement: '💼', Hackathon: '💻', Wellness: '💚' };
    grid.innerHTML = data.map(e => `
      <article class="event-card">
        <div class="item-image">${icons[e.type] || '📅'}</div>
        <div class="item-body">
          <div class="item-cat">${e.type}</div>
          <h3 class="item-name">${e.title}</h3>
          <p class="item-desc">${e.date} · ${e.location}</p>
          <div class="item-meta">
            <span class="text-muted">${e.attendees} interested</span>
            <button class="btn btn-primary btn-sm join-event" data-id="${e.id}">Interested</button>
          </div>
        </div>
      </article>`).join('');
    $$('.join-event', grid).forEach(b => b.addEventListener('click', () => {
      showToast('Marked as interested!', 'success');
      b.textContent = 'Going ✓';
      b.disabled = true;
    }));
  }

  function initJobs() {
    const list = $('#jobsList');
    if (!list) return;
    const allJobs = (window.CAMPUS_DATA && window.CAMPUS_DATA.jobs) || [];
    function render(jobs) {
      if (!jobs.length) {
        list.innerHTML = '<div class="empty-state"><div class="icon">💼</div><p>No matching jobs</p></div>';
        return;
      }
      list.innerHTML = jobs.map(j => `
        <div class="card mb-3">
          <div class="card-body">
            <div class="flex justify-between items-center flex-wrap gap-2">
              <div>
                <h3 style="font-family:var(--font-display);margin-bottom:0.25rem;">${j.role}</h3>
                <div class="text-muted">${j.company} · <span class="badge badge-primary">${j.type}</span></div>
                <div class="mt-2" style="font-size:0.9rem;">Package: <strong>${j.package}</strong> · Deadline: ${j.deadline}</div>
                <div class="text-muted" style="font-size:0.8rem;">Eligibility: ${j.eligibility}</div>
              </div>
              <button class="btn btn-primary apply-job" data-id="${j.id}">Apply</button>
            </div>
          </div>
        </div>`).join('');
      $$('.apply-job', list).forEach(b => b.addEventListener('click', () => {
        const j = allJobs.find(x => x.id == b.dataset.id);
        showToast(`Application started for ${j?.role || 'position'}`, 'success');
      }));
    }
    const search = $('#jobSearch');
    const typeF = $('#jobTypeFilter');
    function filter() {
      let jobs = [...allJobs];
      const q = (search?.value || '').toLowerCase();
      const t = typeF?.value || 'all';
      if (q) jobs = jobs.filter(j => j.company.toLowerCase().includes(q) || j.role.toLowerCase().includes(q));
      if (t !== 'all') jobs = jobs.filter(j => j.type === t);
      render(jobs);
    }
    search?.addEventListener('input', filter);
    typeF?.addEventListener('change', filter);
    render(allJobs);
  }

  function initGroups() {
    const grid = $('#groupsGrid');
    if (!grid) return;
    const data = (window.CAMPUS_DATA && window.CAMPUS_DATA.studyGroups) || [];
    if (!data.length) {
      grid.innerHTML = '<div class="empty-state"><div class="icon">👥</div><p>No study groups yet</p></div>';
      return;
    }
    grid.innerHTML = data.map(g => `
      <div class="card">
        <div class="card-body">
          <h3 style="font-family:var(--font-display);margin-bottom:0.5rem;">${g.name}</h3>
          <div class="text-muted mb-2">${g.subject}</div>
          <div class="flex justify-between items-center">
            <span>${g.members} members · Next: ${g.next}</span>
            <button class="btn btn-primary btn-sm join-group" data-id="${g.id}">Join</button>
          </div>
        </div>
      </div>`).join('');
    $$('.join-group', grid).forEach(b => b.addEventListener('click', () => {
      showToast('Joined study group!', 'success');
      b.textContent = 'Joined ✓';
      b.disabled = true;
    }));
  }

  function initMarket() {
    const grid = $('#marketGrid');
    if (!grid) return;
    const data = (window.CAMPUS_DATA && window.CAMPUS_DATA.marketplace) || [];
    if (!data.length) {
      grid.innerHTML = '<div class="empty-state"><div class="icon">🛒</div><p>Marketplace is empty</p></div>';
      return;
    }
    const icons = { Books: '📚', Gadgets: '🔧', Notes: '📝', Hostel: '🏠' };
    grid.innerHTML = data.map(m => `
      <article class="item-card">
        <div class="item-image">${icons[m.category] || '📦'}</div>
        <div class="item-body">
          <div class="item-cat">${m.category}</div>
          <h3 class="item-name">${m.title}</h3>
          <p class="item-desc">Seller: ${m.seller} · ${m.condition}</p>
          <div class="item-meta">
            <span class="font-bold" style="font-size:1.1rem;">₹${m.price}</span>
            <button class="btn btn-primary btn-sm contact-seller" data-id="${m.id}">Contact</button>
          </div>
        </div>
      </article>`).join('');
    $$('.contact-seller', grid).forEach(b => b.addEventListener('click', () => {
      const m = data.find(x => x.id == b.dataset.id);
      showToast(`Message sent to ${m?.seller || 'seller'}`, 'success');
    }));
  }

  function initCommunity() {
    const feed = $('#communityFeed');
    const form = $('#newPostForm');
    if (!feed) return;
    const posts = (window.CAMPUS_DATA && window.CAMPUS_DATA.communityPosts) || [];

    function render() {
      if (!posts.length) {
        feed.innerHTML = '<div class="empty-state"><div class="icon">💬</div><p>No posts yet. Be the first!</p></div>';
        return;
      }
      feed.innerHTML = posts.map(p => `
        <article class="post-card">
          <div class="post-header">
            <div class="post-avatar">${p.avatar}</div>
            <div><strong>${p.author}</strong><div class="text-muted" style="font-size:0.8rem;">${p.time}</div></div>
          </div>
          <p style="margin-bottom:0.75rem;">${p.content}</p>
          <div class="flex gap-4">
            <button class="btn btn-sm btn-secondary like-btn" data-id="${p.id}">❤️ ${p.likes}</button>
            <button class="btn btn-sm btn-secondary">💬 ${p.comments}</button>
          </div>
        </article>`).join('');
      $$('.like-btn', feed).forEach(b => b.addEventListener('click', () => {
        const p = posts.find(x => x.id == +b.dataset.id);
        if (p) { p.likes++; render(); showToast('Liked!', 'success'); }
      }));
    }

    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const content = form.querySelector('textarea')?.value?.trim();
        if (!content) return;
        posts.unshift({
          id: Date.now(),
          author: getName(),
          avatar: (getName()[0] || 'U').toUpperCase(),
          content,
          likes: 0,
          comments: 0,
          time: 'Just now'
        });
        form.reset();
        render();
        showToast('Posted!', 'success');
      });
    }
    render();
  }

  function initProfilePage() {
    const nameEl = $('#profileName');
    if (nameEl) nameEl.textContent = getName();
    const role = getRole() || 'student';
    const branchEl = $('#profileBranch');
    if (branchEl) {
      if (role === 'faculty') branchEl.textContent = 'Faculty · Computer Science';
      else if (role === 'admin') branchEl.textContent = 'System Administrator';
      else branchEl.textContent = '3rd Year · Computer Science';
    }
    // Update any role badge on profile
    const roleBadge = $('#profileRoleBadge');
    if (roleBadge) {
      roleBadge.textContent = role;
      roleBadge.className = 'role-badge ' + (role === 'admin' ? 'role-admin' : role === 'faculty' ? 'role-faculty' : 'role-student');
    }
  }

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', () => {
    // Login page has its own logic
    if (location.pathname.endsWith('login.html')) return;

    if (!requireAuth()) return;

    buildSidebar();
    injectTopbarControls();
    initProfileDropdown();
    initModal();
    initNotifications();

    // Logout buttons
    $('#logoutBtn')?.addEventListener('click', logout);

    // Mobile menu
    const sb = $('#sidebar');
    const mobileBtn = $('#mobileMenuBtn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => sb?.classList.toggle('open'));
    }

    // Newsletter
    const newsForm = $('#newsletterForm');
    if (newsForm) {
      newsForm.addEventListener('submit', e => {
        e.preventDefault();
        const em = newsForm.querySelector('input[type=email]')?.value;
        if (em) { showToast(`Subscribed ${em}!`, 'success'); newsForm.reset(); }
      });
    }

    // Populate content
    initCharts();
    initDeadlines();
    initTimetable();
    initNotes();
    initEvents();
    initJobs();
    initGroups();
    initMarket();
    initCommunity();
    initProfilePage();

    // Welcome toast
    const path = location.pathname.toLowerCase();
    if (path.endsWith('dashboard.html') || path.endsWith('faculty-dashboard.html') || path.endsWith('admin-dashboard.html') || path.endsWith('index.html')) {
      setTimeout(() => showToast(`Welcome, ${getName()}!`, 'success'), 400);
    }
  });

  // Expose
  window.CampusFlow = {
    showToast,
    openModal,
    closeModal,
    getRole,
    getName,
    logout,
    version: '2.1.0'
  };
})();
