// Tab Switching logic
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const loginTab = document.getElementById('login-tab');
const signupTab = document.getElementById('signup-tab');

loginTab.addEventListener('click', () => {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
});

signupTab.addEventListener('click', () => {
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
});

// Login Logic - Role Redirection
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const role = document.getElementById('login-role').value;
    
    // Paths are simplified for your flat structure
    if (role === 'admin') {
        window.location.href = 'admin.html';
    } else if (role === 'reader') {
        window.location.href = 'reader.html';
    } else {
        window.location.href = 'bookkeeper.html';
    }
});