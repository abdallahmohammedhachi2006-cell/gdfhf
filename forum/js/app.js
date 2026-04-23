// ===== LOOKSMAX FORUM - MAIN JS =====

// Shared header/footer injection
const HEADER_HTML = `
<header id="header">
  <div class="header-inner">
    <a href="index.html" class="logo">
      <div class="logo-icon">LM</div>
      <span class="logo-text">Looksmax<span>.org</span></span>
    </a>
    <nav class="header-nav">
      <a href="index.html" id="nav-forums">Forums</a>
      <a href="whats-new.html" id="nav-new">What's New</a>
      <a href="members.html" id="nav-members">Members</a>
    </nav>
    <div class="search-bar">
      <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <input type="text" placeholder="Search forums..." id="header-search">
    </div>
    <div class="header-right" id="header-auth">
      <a href="login.html" class="btn btn-ghost btn-sm">Log in</a>
      <a href="register.html" class="btn btn-primary btn-sm">Register</a>
    </div>
  </div>
</header>
<nav id="subnav">
  <div class="subnav-inner">
    <a href="index.html" id="snav-home">Home</a>
    <a href="whats-new.html" id="snav-new">New Posts</a>
    <a href="trending.html" id="snav-trending">Trending</a>
    <a href="forum-looksmaxing.html" id="snav-looksmax">Looksmaxing</a>
    <a href="forum-ratings.html" id="snav-ratings">Ratings</a>
    <a href="forum-offtopic.html" id="snav-offtopic">Off-Topic</a>
    <a href="rules.html" id="snav-rules">Rules</a>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer id="footer">
  <div class="footer-inner">
    <div class="footer-top">
      <div class="footer-col">
        <h4>Looksmax.org</h4>
        <a href="index.html">Forums</a>
        <a href="whats-new.html">What's New</a>
        <a href="trending.html">Trending</a>
        <a href="members.html">Members</a>
      </div>
      <div class="footer-col">
        <h4>Community</h4>
        <a href="forum-looksmaxing.html">Looksmaxing</a>
        <a href="forum-ratings.html">Ratings</a>
        <a href="forum-offtopic.html">Off-Topic</a>
        <a href="forum-fitness.html">Fitness & Health</a>
        <a href="forum-surgery.html">Cosmetic Surgery</a>
      </div>
      <div class="footer-col">
        <h4>Account</h4>
        <a href="login.html">Login</a>
        <a href="register.html">Register</a>
        <a href="profile.html">Your Profile</a>
        <a href="settings.html">Settings</a>
      </div>
      <div class="footer-col">
        <h4>Info</h4>
        <a href="rules.html">Rules & FAQ</a>
        <a href="contact.html">Contact Us</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2024 Looksmax.org · Men's Self-Improvement & Aesthetics</span>
      <span>
        <a href="https://x.com/looksmaxme" target="_blank" style="margin-right:12px;color:var(--text-muted)">Twitter/X</a>
        <a href="#" style="margin-right:12px;color:var(--text-muted)">Discord</a>
        <a href="#" style="color:var(--text-muted)">Instagram</a>
      </span>
    </div>
  </div>
</footer>`;

function injectLayout() {
  const headerEl = document.getElementById('inject-header');
  const footerEl = document.getElementById('inject-footer');
  if (headerEl) headerEl.outerHTML = HEADER_HTML;
  if (footerEl) footerEl.outerHTML = FOOTER_HTML;

  // highlight active nav
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const navMap = {
    'index.html': ['nav-forums','snav-home'],
    'whats-new.html': ['nav-new','snav-new'],
    'trending.html': ['snav-trending'],
    'members.html': ['nav-members'],
    'forum-looksmaxing.html': ['snav-looksmax'],
    'forum-ratings.html': ['snav-ratings'],
    'forum-offtopic.html': ['snav-offtopic'],
    'rules.html': ['snav-rules'],
  };
  (navMap[path] || []).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  });

  // auth state
  const user = getUser();
  const authEl = document.getElementById('header-auth');
  if (authEl && user) {
    authEl.innerHTML = `
      <span class="online-dot"></span>
      <a href="profile.html" style="color:var(--text-secondary);font-size:13px;font-weight:600;text-decoration:none">${user.username}</a>
      <button class="btn btn-ghost btn-sm" onclick="logout()">Log out</button>`;
  }

  // search
  const si = document.getElementById('header-search');
  if (si) {
    si.addEventListener('keydown', e => {
      if (e.key === 'Enter' && si.value.trim()) {
        window.location.href = 'search.html?q=' + encodeURIComponent(si.value.trim());
      }
    });
  }
}

// ===== AUTH =====
function getUser() {
  try { return JSON.parse(localStorage.getItem('lm_user')); } catch { return null; }
}
function setUser(u) { localStorage.setItem('lm_user', JSON.stringify(u)); }
function logout() { localStorage.removeItem('lm_user'); window.location.href = 'index.html'; }

function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  if (!username || !password) { showNotice('Please fill in all fields.', 'error'); return; }
  setUser({ username, joined: new Date().toISOString(), posts: 0, role: 'member' });
  window.location.href = 'index.html';
}

function handleRegister(e) {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirm').value;
  if (!username || !email || !password) { showNotice('Please fill in all fields.', 'error'); return; }
  if (password !== confirm) { showNotice('Passwords do not match.', 'error'); return; }
  if (username.length < 3) { showNotice('Username must be at least 3 characters.', 'error'); return; }
  setUser({ username, email, joined: new Date().toISOString(), posts: 0, role: 'member' });
  window.location.href = 'index.html';
}

// ===== POSTS (localStorage) =====
function getPosts(threadId) {
  try { return JSON.parse(localStorage.getItem('lm_posts_' + threadId)) || []; } catch { return []; }
}
function addPost(threadId, content) {
  const user = getUser();
  if (!user) return false;
  const posts = getPosts(threadId);
  posts.push({ id: Date.now(), author: user.username, content, date: new Date().toISOString(), reactions: { JFL: 0, Based: 0, Cope: 0, Dead: 0 } });
  localStorage.setItem('lm_posts_' + threadId, JSON.stringify(posts));
  return true;
}
function toggleReaction(threadId, postId, reaction) {
  const user = getUser();
  if (!user) { window.location.href = 'login.html'; return; }
  const posts = getPosts(threadId);
  const post = posts.find(p => p.id === postId);
  if (!post) return;
  if (!post.reactions) post.reactions = {};
  if (!post.reactions[reaction]) post.reactions[reaction] = 0;
  const key = 'lm_react_' + threadId + '_' + postId + '_' + reaction;
  const already = localStorage.getItem(key);
  if (already) { post.reactions[reaction] = Math.max(0, post.reactions[reaction] - 1); localStorage.removeItem(key); }
  else { post.reactions[reaction]++; localStorage.setItem(key, '1'); }
  localStorage.setItem('lm_posts_' + threadId, JSON.stringify(posts));
  return post.reactions[reaction];
}
function hasReacted(threadId, postId, reaction) {
  return !!localStorage.getItem('lm_react_' + threadId + '_' + postId + '_' + reaction);
}

// ===== THREADS (localStorage) =====
function getThreads(forumId) {
  try { return JSON.parse(localStorage.getItem('lm_threads_' + forumId)) || []; } catch { return []; }
}
function addThread(forumId, title, content) {
  const user = getUser();
  if (!user) return null;
  const threads = getThreads(forumId);
  const id = 'thread_' + Date.now();
  const thread = { id, title, author: user.username, date: new Date().toISOString(), views: 1, forumId };
  threads.unshift(thread);
  localStorage.setItem('lm_threads_' + forumId, JSON.stringify(threads));
  addPost(id, content);
  return id;
}

// ===== NOTICE =====
function showNotice(msg, type = 'info') {
  const types = { info: 'notice-info', error: 'notice-error', success: 'notice-success', warning: 'notice-warning' };
  const el = document.getElementById('notice-area');
  if (el) {
    el.innerHTML = `<div class="notice ${types[type] || 'notice-info'}">${msg}</div>`;
    setTimeout(() => { el.innerHTML = ''; }, 4000);
  }
}

// ===== RELATIVE TIME =====
function relativeTime(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60) return 'just now';
  const m = Math.floor(s / 60);
  if (m < 60) return m + 'm ago';
  const h = Math.floor(m / 60);
  if (h < 24) return h + 'h ago';
  const d = Math.floor(h / 24);
  if (d < 30) return d + 'd ago';
  return new Date(iso).toLocaleDateString();
}

// ===== RENDER POSTS =====
function renderPosts(threadId, containerId, staticPosts) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const dynamic = getPosts(threadId);
  const all = [...staticPosts, ...dynamic];
  container.innerHTML = all.map((p, i) => `
    <div class="post" id="post-${p.id}">
      <div class="post-sidebar">
        <div class="post-avatar">${p.author.charAt(0).toUpperCase()}</div>
        <div class="post-username"><a href="profile.html?u=${p.author}" style="color:inherit;text-decoration:none">${p.author}</a></div>
        <span class="post-role ${p.role || 'role-member'}">${p.roleLabel || 'Member'}</span>
        <div class="post-stats">Posts: ${p.postCount || Math.floor(Math.random()*5000)+10}<br>Joined: ${p.joinedLabel || '2022'}</div>
      </div>
      <div class="post-main">
        <div class="post-header">
          <span class="post-date">${relativeTime(p.date)}</span>
          <span class="post-number">#${i+1}</span>
        </div>
        <div class="post-body">${p.content}</div>
        <div class="post-footer">
          <div class="post-reactions">
            ${['JFL','Based','Cope','Dead'].map(r => `
              <button class="reaction-btn ${hasReacted(threadId, p.id, r) ? 'active' : ''}" onclick="handleReaction('${threadId}',${p.id},'${r}',this)">
                ${r} <span class="rc-${p.id}-${r}">${(p.reactions && p.reactions[r]) || 0}</span>
              </button>`).join('')}
          </div>
          <div class="post-actions">
            <button class="post-action-btn" onclick="quotePost('${p.author}', \`${p.content.replace(/`/g,'\\`')}\`)">Quote</button>
            <button class="post-action-btn">Report</button>
          </div>
        </div>
      </div>
    </div>`).join('');
}

function handleReaction(threadId, postId, reaction, btn) {
  const newCount = toggleReaction(threadId, postId, reaction);
  const span = btn.querySelector('span');
  if (span) span.textContent = newCount;
  btn.classList.toggle('active', hasReacted(threadId, postId, reaction));
}

function quotePost(author, content) {
  const ta = document.getElementById('reply-textarea');
  if (ta) {
    ta.value += `[quote=${author}]${content.replace(/<[^>]+>/g,'')}[/quote]\n\n`;
    ta.focus();
    ta.scrollIntoView({ behavior: 'smooth' });
  }
}

function handleReply(threadId, forumId) {
  const ta = document.getElementById('reply-textarea');
  if (!ta) return;
  const user = getUser();
  if (!user) { window.location.href = 'login.html'; return; }
  const content = ta.value.trim();
  if (!content) { showNotice('Please write something before posting.', 'warning'); return; }
  addPost(threadId, `<p>${content.replace(/\n/g,'</p><p>')}</p>`);
  ta.value = '';
  showNotice('Reply posted!', 'success');
  // re-render — page will reload to show it
  setTimeout(() => window.location.reload(), 400);
}

function handleCreateThread(forumId) {
  const titleEl = document.getElementById('thread-title');
  const contentEl = document.getElementById('thread-content');
  if (!titleEl || !contentEl) return;
  const user = getUser();
  if (!user) { window.location.href = 'login.html'; return; }
  const title = titleEl.value.trim();
  const content = contentEl.value.trim();
  if (!title) { showNotice('Please enter a thread title.', 'warning'); return; }
  if (!content) { showNotice('Please write the thread content.', 'warning'); return; }
  const id = addThread(forumId, title, `<p>${content.replace(/\n/g,'</p><p>')}</p>`);
  if (id) {
    showNotice('Thread created!', 'success');
    setTimeout(() => window.location.href = 'thread.html?id=' + id + '&forum=' + forumId, 600);
  }
}

// ===== TABS =====
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      const target = btn.dataset.target;
      document.querySelectorAll(`.tab-btn[data-group="${group}"]`).forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`.tab-panel[data-group="${group}"]`).forEach(p => p.style.display = 'none');
      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.style.display = '';
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  injectLayout();
  initTabs();
});
