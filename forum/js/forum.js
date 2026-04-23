// ── LOOKSMAX FORUM JS ──

(function() {
  'use strict';

  // ── MOCK DATA ──
  const FORUM_DATA = {
    user: null, // null = logged out
    users: [
      { id: 1, username: 'ChadOps', rank: 'Senior Member', posts: 4821, joined: '2021-03-14', avatar: '💪', online: true },
      { id: 2, username: 'TrueMaxxer', rank: 'Veteran', posts: 12303, joined: '2020-08-01', avatar: '🏆', online: true },
      { id: 3, username: 'BlackpillPhD', rank: 'Member', posts: 987, joined: '2022-11-20', avatar: '📚', online: false },
      { id: 4, username: 'SkincareSoviet', rank: 'Member', posts: 2341, joined: '2021-07-05', avatar: '🌿', online: true },
      { id: 5, username: 'GlowUp2024', rank: 'Junior Member', posts: 312, joined: '2023-05-18', avatar: '✨', online: false },
      { id: 6, username: 'MewingMaster', rank: 'Senior Member', posts: 6102, joined: '2020-12-09', avatar: '😤', online: true },
      { id: 7, username: 'IronChin', rank: 'Veteran', posts: 9871, joined: '2019-11-03', avatar: '🔩', online: false },
      { id: 8, username: 'RatioKing', rank: 'Member', posts: 1540, joined: '2022-04-22', avatar: '📐', online: true },
    ]
  };

  // ── REACTIONS ──
  document.querySelectorAll('.react-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const countEl = this.querySelector('.react-count');
      if (this.classList.contains('active')) {
        this.classList.remove('active');
        if (countEl) countEl.textContent = parseInt(countEl.textContent) - 1;
      } else {
        this.classList.add('active');
        if (countEl) countEl.textContent = parseInt(countEl.textContent) + 1;
      }
    });
  });

  // ── QUOTE BUTTON ──
  document.querySelectorAll('.reply-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const postEl = this.closest('.post');
      const usernameEl = postEl.querySelector('.post-username a');
      const bodyEl = postEl.querySelector('.post-body');
      const textarea = document.querySelector('.reply-textarea');

      if (textarea && usernameEl && bodyEl) {
        const username = usernameEl.textContent.trim();
        const text = bodyEl.innerText.trim().substring(0, 300);
        const quoteStr = `[QUOTE=${username}]\n${text}\n[/QUOTE]\n\n`;
        textarea.value = quoteStr + textarea.value;
        textarea.focus();
        textarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // ── REPLY FORM ──
  const replyForm = document.getElementById('replyForm');
  if (replyForm) {
    replyForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const textarea = this.querySelector('.reply-textarea');
      const text = textarea.value.trim();

      if (!text) {
        showNotif('Please enter a reply before posting.', 'error');
        return;
      }

      showNotif('Reply posted successfully!', 'success');
      textarea.value = '';

      // Simulate adding post
      const postSection = document.querySelector('.posts-section');
      if (postSection) {
        const newPost = document.createElement('div');
        newPost.className = 'post';
        newPost.innerHTML = `
          <div class="post-sidebar">
            <div class="post-avatar">👤</div>
            <div class="post-username"><a href="profile.html">You</a></div>
            <div class="post-rank">Junior Member</div>
            <div class="post-stats">Posts: <strong>1</strong></div>
          </div>
          <div class="post-main">
            <div class="post-header">
              <span class="post-number">#New</span>
              <span class="post-date">Just now</span>
            </div>
            <div class="post-body"><p>${escapeHTML(processQuotes(text))}</p></div>
            <div class="post-footer">
              <button class="react-btn" onclick="void(0)">👍 <span class="react-count">0</span></button>
              <button class="react-btn" onclick="void(0)">💯 <span class="react-count">0</span></button>
              <button class="reply-btn">Quote</button>
            </div>
          </div>`;
        postSection.appendChild(newPost);
        newPost.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // ── SEARCH ──
  const searchForms = document.querySelectorAll('.search-form, .header-search');
  searchForms.forEach(form => {
    const input = form.querySelector('input');
    const btn = form.querySelector('button');

    if (btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        if (input && input.value.trim()) {
          window.location.href = `search.html?q=${encodeURIComponent(input.value.trim())}`;
        }
      });
    }

    if (input) {
      input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (this.value.trim()) {
            window.location.href = `search.html?q=${encodeURIComponent(this.value.trim())}`;
          }
        }
      });
    }
  });

  // ── LOGIN FORM ──
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const username = this.querySelector('#username').value.trim();
      const password = this.querySelector('#password').value;

      if (!username || !password) {
        showFormError(this, 'Please fill in all fields.');
        return;
      }

      // Simulate login
      localStorage.setItem('forum_user', JSON.stringify({ username, rank: 'Member', posts: 0 }));
      showNotif('Login successful! Redirecting...', 'success');
      setTimeout(() => { window.location.href = 'index.html'; }, 1000);
    });
  }

  // ── REGISTER FORM ──
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const username = this.querySelector('#reg_username').value.trim();
      const email = this.querySelector('#reg_email').value.trim();
      const password = this.querySelector('#reg_password').value;
      const confirm = this.querySelector('#reg_confirm').value;
      const terms = this.querySelector('#reg_terms').checked;

      if (!username || !email || !password || !confirm) {
        showFormError(this, 'Please fill in all fields.');
        return;
      }

      if (username.length < 3) {
        showFormError(this, 'Username must be at least 3 characters.');
        return;
      }

      if (password.length < 8) {
        showFormError(this, 'Password must be at least 8 characters.');
        return;
      }

      if (password !== confirm) {
        showFormError(this, 'Passwords do not match.');
        return;
      }

      if (!terms) {
        showFormError(this, 'You must agree to the Terms of Service.');
        return;
      }

      if (!validateEmail(email)) {
        showFormError(this, 'Please enter a valid email address.');
        return;
      }

      localStorage.setItem('forum_user', JSON.stringify({ username, rank: 'Junior Member', posts: 0 }));
      showNotif('Account created! Welcome to the forum!', 'success');
      setTimeout(() => { window.location.href = 'index.html'; }, 1200);
    });
  }

  // ── NEW THREAD FORM ──
  const newThreadForm = document.getElementById('newThreadForm');
  if (newThreadForm) {
    newThreadForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const title = this.querySelector('#thread_title').value.trim();
      const body = this.querySelector('#thread_body').value.trim();

      if (!title || !body) {
        showFormError(this, 'Please fill in the title and body.');
        return;
      }

      if (title.length < 5) {
        showFormError(this, 'Title must be at least 5 characters.');
        return;
      }

      showNotif('Thread posted!', 'success');
      setTimeout(() => { window.location.href = 'forum.html'; }, 900);
    });
  }

  // ── HEADER QUICK LOGIN ──
  const quickLoginForm = document.querySelector('.quick-login-form');
  if (quickLoginForm) {
    quickLoginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const user = this.querySelector('input[type="text"]').value.trim();
      const pass = this.querySelector('input[type="password"]').value;
      if (user && pass) {
        localStorage.setItem('forum_user', JSON.stringify({ username: user, rank: 'Member', posts: 0 }));
        window.location.reload();
      }
    });
  }

  // ── CHECK LOGIN STATE ──
  updateAuthUI();

  function updateAuthUI() {
    const userStr = localStorage.getItem('forum_user');
    const loginActions = document.querySelector('.logged-out-actions');
    const userActions = document.querySelector('.logged-in-actions');
    const loggedOutBar = document.querySelector('.logged-out-bar');
    const loggedInBar = document.querySelector('.logged-in-bar');

    if (userStr) {
      const user = JSON.parse(userStr);
      if (loginActions) loginActions.style.display = 'none';
      if (userActions) {
        userActions.style.display = 'flex';
        const userEl = userActions.querySelector('.header-username');
        if (userEl) userEl.textContent = user.username;
      }
      if (loggedOutBar) loggedOutBar.style.display = 'none';
      if (loggedInBar) {
        loggedInBar.style.display = 'flex';
        const userEl = loggedInBar.querySelector('.li-username');
        if (userEl) userEl.textContent = user.username;
      }
    } else {
      if (loginActions) loginActions.style.display = 'flex';
      if (userActions) userActions.style.display = 'none';
      if (loggedOutBar) loggedOutBar.style.display = 'flex';
      if (loggedInBar) loggedInBar.style.display = 'none';
    }
  }

  // ── LOGOUT ──
  document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      localStorage.removeItem('forum_user');
      window.location.reload();
    });
  });

  // ── EDITOR TOOLS ──
  document.querySelectorAll('.editor-tool').forEach(tool => {
    tool.addEventListener('click', function() {
      const action = this.dataset.action;
      const textarea = this.closest('.reply-box-body, .new-thread-form')?.querySelector('textarea');
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const selected = textarea.value.substring(start, end);

      const tags = {
        bold: ['[B]', '[/B]'],
        italic: ['[I]', '[/I]'],
        underline: ['[U]', '[/U]'],
        strike: ['[S]', '[/S]'],
        code: ['[CODE]', '[/CODE]'],
        spoiler: ['[SPOILER]', '[/SPOILER]'],
        quote: ['[QUOTE]\n', '\n[/QUOTE]'],
        link: ['[URL=https://]', '[/URL]'],
        img: ['[IMG]', '[/IMG]'],
      };

      if (tags[action]) {
        const [open, close] = tags[action];
        const newText = textarea.value.substring(0, start) + open + selected + close + textarea.value.substring(end);
        textarea.value = newText;
        textarea.selectionStart = start + open.length;
        textarea.selectionEnd = start + open.length + selected.length;
        textarea.focus();
      }
    });
  });

  // ── FILTER BUTTONS ──
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // ── HELPERS ──
  function showNotif(msg, type) {
    const existing = document.querySelector('.forum-notif');
    if (existing) existing.remove();

    const notif = document.createElement('div');
    notif.className = 'forum-notif';
    notif.style.cssText = `
      position:fixed; bottom:20px; right:20px; z-index:9999;
      padding:12px 20px; border-radius:4px; font-size:14px; font-weight:500;
      box-shadow:0 4px 16px rgba(0,0,0,0.4);
      background:${type === 'success' ? '#1a3300' : '#330a0a'};
      border:1px solid ${type === 'success' ? '#2e7d32' : '#c62828'};
      color:${type === 'success' ? '#66bb6a' : '#ef5350'};
      animation: slideIn 0.25s ease;
    `;
    notif.textContent = msg;
    document.body.appendChild(notif);

    const style = document.createElement('style');
    style.textContent = '@keyframes slideIn{from{transform:translateX(110%);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(style);

    setTimeout(() => notif.remove(), 3000);
  }

  function showFormError(form, msg) {
    let err = form.querySelector('.form-error');
    if (!err) {
      err = document.createElement('div');
      err.className = 'form-error';
      err.style.cssText = 'padding:8px 12px;background:#330a0a;border:1px solid #c62828;border-radius:4px;color:#ef5350;font-size:13px;margin-bottom:12px;';
      form.prepend(err);
    }
    err.textContent = msg;
    setTimeout(() => err.remove(), 4000);
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function escapeHTML(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function processQuotes(text) {
    return text.replace(/\[QUOTE(?:=([^\]]+))?\]([\s\S]*?)\[\/QUOTE\]/gi, (_, user, content) => {
      return `<blockquote><span class="quote-author">${user || 'Quote'}:</span>${content.trim()}</blockquote>`;
    });
  }

  // ── MARK POSTS AS READ ON SCROLL ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('read');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.post').forEach(post => observer.observe(post));

  // ── RELATIVE TIME ──
  function relativeTime(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);

    if (diff < 60) return 'just now';
    if (diff < 3600) return Math.floor(diff/60) + 'm ago';
    if (diff < 86400) return Math.floor(diff/3600) + 'h ago';
    if (diff < 604800) return Math.floor(diff/86400) + 'd ago';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  document.querySelectorAll('[data-time]').forEach(el => {
    el.textContent = relativeTime(el.dataset.time);
  });

})();
