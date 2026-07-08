/* ==========================================================================
   Page-specific rendering. Each app page calls the relevant function once
   the layout has been mounted and the user's session is confirmed.
   ========================================================================== */

function renderDashboardPage(){
  const user = getCurrentUser();
  const stats = user ? user.stats : { streak:12, notes:20, achievements:6, progress:55 };
  const nameEl = document.getElementById('welcome-name');
  if(nameEl) nameEl.textContent = user ? user.name.split(' ')[0] : 'Student';

  document.getElementById('stat-streak').textContent = stats.streak + ' days';
  document.getElementById('stat-notes').textContent = stats.notes;
  document.getElementById('stat-achievements').textContent = stats.achievements;
  document.getElementById('stat-progress').textContent = stats.progress + '%';

  const chart = document.getElementById('week-chart');
  if(chart) chart.innerHTML = WEEK_CHART.map(v => `<div class="bar" style="height:${v}%"></div>`).join('');

  const radialLabel = document.querySelector('#radial-value');
  if(radialLabel) radialLabel.textContent = stats.progress + '%';
  const radialCircle = document.querySelector('#radial-circle');
  if(radialCircle){
    const circumference = 314;
    const offset = circumference - (circumference * stats.progress / 100);
    radialCircle.setAttribute('stroke-dasharray', circumference);
    radialCircle.setAttribute('stroke-dashoffset', offset);
  }

  const recent = document.getElementById('recent-notes-grid');
  if(recent){
    recent.innerHTML = `
      <div class="list-row" style="flex-direction:column; align-items:flex-start; gap:8px;"><span class="badge-pill badge-blue">Notes</span><b style="font-size:14px;">Organic Chemistry — Ch.9</b><span style="font-size:12px; color:var(--text-faint);">Updated 2 hours ago</span></div>
      <div class="list-row" style="flex-direction:column; align-items:flex-start; gap:8px;"><span class="badge-pill badge-purple">Internship</span><b style="font-size:14px;">ML Research Intern @ Nimbus Labs</b><span style="font-size:12px; color:var(--text-faint);">96% skill match</span></div>
      <div class="list-row" style="flex-direction:column; align-items:flex-start; gap:8px;"><span class="badge-pill badge-cyan">Scholarship</span><b style="font-size:14px;">Future Builders Grant</b><span style="font-size:12px; color:var(--text-faint);">Deadline in 9 days</span></div>`;
  }
}

function renderProjectsPage(){
  const grid = document.getElementById('projects-grid');
  if(!grid) return;
  grid.innerHTML = PROJECTS.map(p => `
    <div class="project-card glass">
      <div style="display:flex; justify-content:space-between; align-items:flex-start;"><h4 style="font-size:15.5px;">${p.title}</h4><span class="badge-pill badge-cyan">Open</span></div>
      <p style="font-size:13px; color:var(--text-dim);">${p.desc}</p>
      <div class="project-tags">${p.tags.map(t=>`<span class="badge-pill badge-blue">${t}</span>`).join('')}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${p.progress}%"></div></div>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div class="avatar-stack">${Array.from({length:Math.min(p.members,4)}).map((_,i)=>`<div>${i+1}</div>`).join('')}</div>
        <span style="font-size:12px; color:var(--text-faint);">${p.progress}% complete</span>
      </div>
    </div>`).join('');
}

function renderCommunitiesPage(){
  const grid = document.getElementById('communities-grid');
  if(!grid) return;
  grid.innerHTML = COMMUNITIES.map(c => `
    <div class="collab-card glass">
      <span class="badge-pill badge-purple" style="width:fit-content;">${c.tag}</span>
      <h4>${c.title}</h4><p>${c.desc}</p><span class="stat">${c.members}</span>
      <button class="btn btn-ghost btn-sm btn-block join-btn">Join community</button>
    </div>`).join('');
  grid.querySelectorAll('.join-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if(btn.textContent.trim() === 'Join community'){
        btn.textContent = 'Joined ✓';
        btn.classList.add('btn-primary');
        showToast('You joined the community!');
      } else {
        btn.textContent = 'Join community';
        btn.classList.remove('btn-primary');
      }
    });
  });
}

function renderResearchPage(){
  const papers = document.getElementById('research-papers');
  if(papers){
    papers.innerHTML = RESEARCH_PAPERS.map(p => `
      <div class="list-row"><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke-width="2">${ICONS.doc}</svg></div><div class="info"><b>${p.title}</b><span>${p.meta}</span></div><div class="meta">${p.match}</div></div>`).join('');
  }
  const groups = document.getElementById('research-grid');
  if(groups){
    groups.innerHTML = RESEARCH_GROUPS.map(r => `
      <div class="list-row" style="flex-direction:column; align-items:flex-start; gap:8px; background:var(--panel-strong); padding:16px; border-radius:14px;">
        <span class="badge-pill badge-blue">${r.field}</span><b style="font-size:14px;">${r.title}</b><span style="font-size:12px; color:var(--text-faint);">${r.members} researchers</span>
      </div>`).join('');
  }
}

function renderAdminPage(){
  const body = document.getElementById('admin-table-body');
  if(!body) return;
  const users = getUsers();
  const combined = users.length ? users.map(u => ({
    name:u.name, uni:u.university || 'Nexus University', actions: (u.stats.notes||0) + (u.stats.achievements||0)*3,
    plan: u.email === 'demo@campusnexus.ai' ? 'Premium' : 'Free', status:'Active'
  })) : ADMIN_USERS;
  const rows = combined.concat(ADMIN_USERS).slice(0, 8);
  body.innerHTML = rows.map(u => `
    <tr>
      <td><span class="mini-avatar">${u.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</span>${u.name}</td>
      <td>${u.uni}</td><td>${u.actions}</td>
      <td><span class="badge-pill ${u.plan==='Premium'?'badge-purple':u.plan==='University'?'badge-cyan':'badge-blue'}">${u.plan}</span></td>
      <td><span class="badge-pill ${u.status==='Active'?'badge-green':'badge-blue'}">${u.status}</span></td>
    </tr>`).join('');

  const totalUsersEl = document.getElementById('admin-total-users');
  if(totalUsersEl) totalUsersEl.textContent = (140000 + users.length).toLocaleString();
}

function renderProfilePage(){
  const user = getCurrentUser();
  if(!user) return;
  document.getElementById('profile-initials').textContent = user.initials;
  document.getElementById('profile-name').textContent = user.name;
  document.getElementById('profile-university').textContent = user.university || 'Nexus University';
  document.getElementById('profile-badges').textContent = user.stats.achievements;
  document.getElementById('profile-streak').textContent = user.stats.streak;

  const skillsWrap = document.getElementById('profile-skills');
  if(skillsWrap){
    const palette = ['badge-blue','badge-purple','badge-cyan','badge-green'];
    skillsWrap.innerHTML = user.skills.map((s,i) => `<span class="skill-chip ${palette[i % palette.length]}">${s}</span>`).join('');
  }
}

function renderSettingsPage(){
  const user = getCurrentUser();
  if(!user) return;
  const nameInput = document.getElementById('settings-name');
  const emailInput = document.getElementById('settings-email');
  if(nameInput) nameInput.value = user.name;
  if(emailInput) emailInput.value = user.email;

  const saveBtn = document.getElementById('settings-save');
  if(saveBtn){
    saveBtn.addEventListener('click', () => {
      const users = getUsers();
      const idx = users.findIndex(u => u.email === user.email);
      if(idx > -1){
        users[idx].name = nameInput.value.trim() || users[idx].name;
        saveUsers(users);
        showToast('Account details saved.');
      }
    });
  }
}
