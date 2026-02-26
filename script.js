/* ========================================================
   ZOMATO ADMIN CLONE — SCRIPTS
   ======================================================== */

// ---------- Demo Credentials ----------
const VALID_EMAIL = 'admin@zomato.com';
const VALID_PASSWORD = 'admin123';

// ---------- DOM References ----------
const loginPage      = document.getElementById('loginPage');
const dashboardPage  = document.getElementById('dashboardPage');
const loginForm      = document.getElementById('loginForm');
const emailInput     = document.getElementById('email');
const passwordInput  = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const loginBtn       = document.getElementById('loginBtn');
const loginError     = document.getElementById('loginError');
const logoutBtn      = document.getElementById('logoutBtn');
const dropdownLogout = document.getElementById('dropdownLogout');
const avatarBtn      = document.getElementById('avatarBtn');
const dropdownMenu   = document.getElementById('dropdownMenu');
const menuToggle     = document.getElementById('menuToggle');
const sidebar        = document.getElementById('sidebar');
const navItems       = document.querySelectorAll('.nav-item');

/* ========================================================
   1. LOGIN
   ======================================================== */

// Toggle password visibility
togglePassword.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePassword.querySelector('i').classList.toggle('fa-eye');
    togglePassword.querySelector('i').classList.toggle('fa-eye-slash');
});

// Handle login submit
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Show loading state
    const btnText = loginBtn.querySelector('.btn-text');
    const btnLoader = loginBtn.querySelector('.btn-loader');
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';
    loginBtn.disabled = true;
    loginError.style.display = 'none';

    // Simulate auth delay
    setTimeout(() => {
        if (email === VALID_EMAIL && password === VALID_PASSWORD) {
            // Success — show dashboard
            loginPage.style.display = 'none';
            dashboardPage.style.display = 'flex';
            animateStatCounters();
        } else {
            // Error
            loginError.style.display = 'flex';
            loginError.style.animation = 'none';
            // Force reflow for re-animation
            void loginError.offsetWidth;
            loginError.style.animation = 'shakeError .5s ease-in-out';
        }
        // Reset button
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        loginBtn.disabled = false;
    }, 1200);
});

/* ========================================================
   2. LOGOUT
   ======================================================== */
function handleLogout() {
    dashboardPage.style.display = 'none';
    loginPage.style.display = 'flex';
    loginForm.reset();
    loginError.style.display = 'none';
    dropdownMenu.classList.remove('open');
    // Reset active nav
    navItems.forEach(n => n.classList.remove('active'));
    navItems[0].classList.add('active');
    showSection('dashboard');
}

logoutBtn.addEventListener('click', handleLogout);
dropdownLogout.addEventListener('click', (e) => { e.preventDefault(); handleLogout(); });

/* ========================================================
   3. AVATAR DROPDOWN
   ======================================================== */
avatarBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('open');
});

document.addEventListener('click', (e) => {
    if (!dropdownMenu.contains(e.target) && !avatarBtn.contains(e.target)) {
        dropdownMenu.classList.remove('open');
    }
});

/* ========================================================
   4. SIDEBAR NAVIGATION
   ======================================================== */
function showSection(page) {
    document.querySelectorAll('.content-section').forEach(s => {
        s.classList.remove('active-section');
    });
    const target = document.getElementById('section-' + page);
    if (target) {
        target.classList.add('active-section');
        // Re-trigger animation
        target.style.animation = 'none';
        void target.offsetWidth;
        target.style.animation = 'fadeSlideUp .4s ease both';
    }
}

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const page = item.getAttribute('data-page');
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        showSection(page);
        // Close mobile sidebar
        sidebar.classList.remove('open');
        removeOverlay();
    });
});

/* ========================================================
   5. MOBILE SIDEBAR TOGGLE
   ======================================================== */
let overlay = null;

function createOverlay() {
    overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay show';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        removeOverlay();
    });
}

function removeOverlay() {
    if (overlay) {
        overlay.remove();
        overlay = null;
    }
}

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    if (sidebar.classList.contains('open')) {
        createOverlay();
    } else {
        removeOverlay();
    }
});

/* ========================================================
   6. ANIMATED STAT COUNTERS
   ======================================================== */
function animateStatCounters() {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const prefix = el.getAttribute('data-prefix') || '';
        const duration = 1600;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out quad
            const eased = 1 - (1 - progress) * (1 - progress);
            const current = Math.floor(eased * target);
            el.textContent = prefix + current.toLocaleString('en-IN');
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = prefix + target.toLocaleString('en-IN');
            }
        }

        requestAnimationFrame(update);
    });
}

/* ========================================================
   7. KEYBOARD SHORTCUT — ESC closes dropdown
   ======================================================== */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        dropdownMenu.classList.remove('open');
        sidebar.classList.remove('open');
        removeOverlay();
    }
});
