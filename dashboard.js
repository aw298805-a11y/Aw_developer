// ===== IMAGE UPLOAD =====
function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    showToast('Image must be under 5MB', true);
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    const base64 = e.target.result;
    document.getElementById('projImg').value = base64;
    document.getElementById('imgPreview').src = base64;
    document.getElementById('imgPreview').style.display = 'block';
    document.getElementById('imgPlaceholder').style.display = 'none';
    document.getElementById('imgRemoveBtn').style.display = 'flex';
  };
  reader.readAsDataURL(file);
}

function removeImage(e) {
  e.stopPropagation();
  document.getElementById('projImg').value = '';
  document.getElementById('projImgFile').value = '';
  document.getElementById('imgPreview').src = '';
  document.getElementById('imgPreview').style.display = 'none';
  document.getElementById('imgPlaceholder').style.display = 'flex';
  document.getElementById('imgRemoveBtn').style.display = 'none';
}

function resetImageUpload() {
  document.getElementById('projImg').value = '';
  document.getElementById('projImgFile').value = '';
  document.getElementById('imgPreview').src = '';
  document.getElementById('imgPreview').style.display = 'none';
  document.getElementById('imgPlaceholder').style.display = 'flex';
  document.getElementById('imgRemoveBtn').style.display = 'none';
}

// Drag & drop support
document.addEventListener('DOMContentLoaded', () => {
  const area = document.getElementById('imgUploadArea');
  if (!area) return;
  area.addEventListener('dragover', e => { e.preventDefault(); area.classList.add('dragover'); });
  area.addEventListener('dragleave', () => area.classList.remove('dragover'));
  area.addEventListener('drop', e => {
    e.preventDefault();
    area.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const dt = new DataTransfer();
      dt.items.add(file);
      document.getElementById('projImgFile').files = dt.files;
      handleImageUpload({ target: { files: [file] } });
    }
  });
});


const DASHBOARD_PASSWORD = 'ahmed2024';

function checkLogin() {
  const val = document.getElementById('passwordInput').value;
  if (val === DASHBOARD_PASSWORD) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('dashboardWrap').style.display = 'flex';
    renderTable();
  } else {
    document.getElementById('loginError').style.display = 'block';
  }
}

document.getElementById('passwordInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkLogin();
});

function logout() {
  document.getElementById('dashboardWrap').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('passwordInput').value = '';
}

// ===== DATA =====
function getProjects() {
  return JSON.parse(localStorage.getItem('aw_projects') || '[]');
}

function saveProjects(data) {
  localStorage.setItem('aw_projects', JSON.stringify(data));
}

// ===== RENDER TABLE =====
function renderTable() {
  const projects = getProjects();
  const tbody = document.getElementById('projectsTableBody');
  const empty = document.getElementById('emptyState');
  document.getElementById('totalCount').textContent = projects.length;

  if (projects.length === 0) {
    tbody.innerHTML = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';
  tbody.innerHTML = projects.map((p, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>
        ${p.img
          ? `<img src="${p.img}" class="proj-thumb" alt="${p.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
          : ''}
        <div class="proj-thumb-placeholder" ${p.img ? 'style="display:none"' : ''}>
          <i class="fa-solid fa-image"></i>
        </div>
      </td>
      <td><strong style="color:#fff">${p.title}</strong></td>
      <td style="max-width:200px;color:#888">${p.desc || '—'}</td>
      <td>${(p.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}</td>
      <td>
        <a href="${p.link}" target="_blank" class="proj-link">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Open
        </a>
      </td>
      <td>
        <div class="action-btns">
          <button class="btn-edit" onclick="editProject(${i})"><i class="fa-solid fa-pen"></i> Edit</button>
          <button class="btn-delete" onclick="deleteProject(${i})"><i class="fa-solid fa-trash"></i> Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ===== MODAL =====
function openModal(editIdx = -1) {
  document.getElementById('editIndex').value = editIdx;
  document.getElementById('modalTitle').textContent = editIdx === -1 ? 'Add New Project' : 'Edit Project';

  if (editIdx !== -1) {
    const p = getProjects()[editIdx];
    document.getElementById('projTitle').value = p.title || '';
    document.getElementById('projDesc').value = p.desc || '';
    document.getElementById('projLink').value = p.link || '';
    document.getElementById('projTags').value = (p.tags || []).join(', ');
    // load existing image
    if (p.img) {
      document.getElementById('projImg').value = p.img;
      document.getElementById('imgPreview').src = p.img;
      document.getElementById('imgPreview').style.display = 'block';
      document.getElementById('imgPlaceholder').style.display = 'none';
      document.getElementById('imgRemoveBtn').style.display = 'flex';
    } else {
      resetImageUpload();
    }
  } else {
    document.getElementById('projTitle').value = '';
    document.getElementById('projDesc').value = '';
    document.getElementById('projLink').value = '';
    document.getElementById('projTags').value = '';
    resetImageUpload();
  }

  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('projTitle').focus();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

function editProject(i) { openModal(i); }

// ===== SAVE =====
function saveProject() {
  const title = document.getElementById('projTitle').value.trim();
  const link = document.getElementById('projLink').value.trim();

  if (!title) { showToast('Project title is required', true); return; }
  if (!link) { showToast('Project link is required', true); return; }

  const project = {
    title,
    desc: document.getElementById('projDesc').value.trim(),
    img: document.getElementById('projImg').value.trim(),
    link,
    tags: document.getElementById('projTags').value.split(',').map(t => t.trim()).filter(Boolean)
  };

  const projects = getProjects();
  const idx = parseInt(document.getElementById('editIndex').value);

  if (idx === -1) {
    projects.push(project);
    showToast('Project added successfully!');
  } else {
    projects[idx] = project;
    showToast('Project updated!');
  }

  saveProjects(projects);
  closeModal();
  renderTable();
}

// ===== DELETE =====
function deleteProject(i) {
  if (!confirm('Delete this project?')) return;
  const projects = getProjects();
  projects.splice(i, 1);
  saveProjects(projects);
  renderTable();
  showToast('Project deleted');
}

// ===== TOAST =====
function showToast(msg, isError = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast' + (isError ? ' error' : '');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
