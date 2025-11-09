// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the database
    initializeDatabase();
    
    // Initialize the application
    initializeApp();
});

// Database Functions
function initializeDatabase() {
    // Check if users database exists, if not create it
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    
    // Check if admin database exists, if not create it
    if (!localStorage.getItem('admins')) {
        const defaultAdmin = {
            email: 'admin@sensify.com',
            password: 'admin123',
            adminCode: 'SENSIFY2024',
            name: 'Admin User'
        };
        localStorage.setItem('admins', JSON.stringify([defaultAdmin]));
    }
    
    // Check if contacts database exists, if not create it
    if (!localStorage.getItem('contacts')) {
        localStorage.setItem('contacts', JSON.stringify([]));
    }
    
    // Check if dashboard data exists
    if (!localStorage.getItem('dashboardData')) {
        const defaultDashboardData = {
            consumption: [65, 70, 85, 120, 110, 95],
            prediction: [120, 135, 118, 142, 130, 115, 108],
            metrics: {
                powerUsed: 124,
                powerConserved: 18,
                hoursOn: 16.5
            }
        };
        localStorage.setItem('dashboardData', JSON.stringify(defaultDashboardData));
    }
    
    // Check if current user is logged in
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(null));
    }
}

// Initialize Application
function initializeApp() {
    // Add smooth scrolling to navigation links
    addSmoothScrolling();
    
    // Initialize mobile navigation
    initializeMobileNav();
    
    // Initialize form handlers
    initializeFormHandlers();
}

// Smooth Scrolling for Navigation Links
function addSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Mobile Navigation Toggle
function initializeMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
}

// Form Handlers
function initializeFormHandlers() {
    // User login form
    const userForm = document.getElementById('userForm');
    if (userForm) {
        userForm.addEventListener('submit', handleUserLogin);
    }
    
    // Admin login form
    const adminForm = document.getElementById('adminForm');
    if (adminForm) {
        adminForm.addEventListener('submit', handleAdminLogin);
    }
    
    // Registration form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleUserRegistration);
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

// Modal Functions
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Reset to initial state
        showLoginOptions();
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function showLoginOptions() {
    hideAllForms();
    const loginOptions = document.querySelector('.login-options');
    if (loginOptions) {
        loginOptions.style.display = 'grid';
    }
}

function showUserLogin() {
    hideAllForms();
    const userLoginForm = document.getElementById('userLoginForm');
    if (userLoginForm) {
        userLoginForm.classList.remove('hidden');
    }
}

function showAdminLogin() {
    hideAllForms();
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.classList.remove('hidden');
    }
}

function showRegistration() {
    hideAllForms();
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.classList.remove('hidden');
    }
}

function hideAllForms() {
    const loginOptions = document.querySelector('.login-options');
    const userLoginForm = document.getElementById('userLoginForm');
    const adminLoginForm = document.getElementById('adminLoginForm');
    const registrationForm = document.getElementById('registrationForm');
    
    if (loginOptions) loginOptions.style.display = 'none';
    if (userLoginForm) userLoginForm.classList.add('hidden');
    if (adminLoginForm) adminLoginForm.classList.add('hidden');
    if (registrationForm) registrationForm.classList.add('hidden');
}

// Form Submission Handlers
function handleUserLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('userEmail').value;
    const password = document.getElementById('userPassword').value;
    
    // Basic validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Check against database
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.email === email);
    
    if (!user) {
        showNotification('User not found. Please register first.', 'error');
        return;
    }
    
    if (user.password !== password) {
        showNotification('Incorrect password. Please try again.', 'error');
        return;
    }
    
    // Simulate login process
    showLoading('Signing in...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Welcome back! Redirecting to dashboard...', 'success');
        
        // Store current user in database
        localStorage.setItem('currentUser', JSON.stringify({
            email: user.email,
            name: user.name,
            role: 'user'
        }));
        
        // Redirect to dashboard
        setTimeout(() => {
            closeLoginModal();
            showDashboard();
        }, 2000);
    }, 1500);
}

function handleAdminLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('adminEmail').value;
    const password = document.getElementById('adminPassword').value;
    const adminCode = document.getElementById('adminCode').value;
    
    // Basic validation
    if (!email || !password || !adminCode) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Check against database
    const admins = JSON.parse(localStorage.getItem('admins'));
    const admin = admins.find(a => a.email === email);
    
    if (!admin) {
        showNotification('Admin account not found.', 'error');
        return;
    }
    
    if (admin.password !== password) {
        showNotification('Incorrect password. Please try again.', 'error');
        return;
    }
    
    if (admin.adminCode !== adminCode) {
        showNotification('Invalid admin code. Please try again.', 'error');
        return;
    }
    
    // Simulate admin login process
    showLoading('Verifying admin credentials...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Admin access granted! Redirecting to admin panel...', 'success');
        
        // Store current user in database
        localStorage.setItem('currentUser', JSON.stringify({
            email: admin.email,
            name: admin.name,
            role: 'admin'
        }));
        
        // Redirect to dashboard
        setTimeout(() => {
            closeLoginModal();
            showDashboard();
        }, 2000);
    }, 1500);
}

function handleUserRegistration(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    const termsAccepted = document.querySelector('#registrationForm input[type="checkbox"]').checked;
    
    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (!termsAccepted) {
        showNotification('Please accept the terms and conditions', 'error');
        return;
    }
    
    // Check if user already exists in database
    const users = JSON.parse(localStorage.getItem('users'));
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
        showNotification('Email already registered. Please sign in.', 'error');
        return;
    }
    
    // Add user to database
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password,
        registeredAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Simulate registration process
    showLoading('Creating your account...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Account created successfully! Please sign in.', 'success');
        
        // Reset form
        document.getElementById('registerForm').reset();
        
        // Redirect to user login
        setTimeout(() => {
            showUserLogin();
        }, 2000);
    }, 1500);
}

function handleContactForm(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Basic validation
    if (!firstName || !lastName || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Store contact in database
    const contacts = JSON.parse(localStorage.getItem('contacts'));
    const newContact = {
        id: Date.now().toString(),
        firstName: firstName,
        lastName: lastName,
        email: email,
        subject: subject,
        message: message,
        submittedAt: new Date().toISOString()
    };
    
    contacts.push(newContact);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    // Simulate form submission
    showLoading('Sending your message...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Thank you! Your message has been sent successfully.', 'success');
        
        // Reset form
        document.getElementById('contactForm').reset();
    }, 1500);
}

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showLoading(message) {
    // Create loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="loading-spinner">
            <div class="spinner"></div>
            <p>${message}</p>
        </div>
    `;
    
    document.body.appendChild(loadingOverlay);
}

function hideLoading() {
    const loadingOverlay = document.querySelector('.loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.remove();
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">
                ${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
            </span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Scroll to Features Section
function scrollToFeatures() {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
        featuresSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('loginModal');
    if (e.target === modal) {
        closeLoginModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLoginModal();
    }
});

// Add CSS for loading overlay and notifications
const additionalStyles = `
    .loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 3000;
    }
    
    .loading-spinner {
        background: white;
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }
    
    .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid #f3f3f3;
        border-top: 4px solid #2d5016;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 1rem;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 2500;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .notification-success {
        border-left: 4px solid #28a745;
    }
    
    .notification-error {
        border-left: 4px solid #dc3545;
    }
    
    .notification-info {
        border-left: 4px solid #2d5016;
    }
    
    .notification-content {
        padding: 1rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-icon {
        font-weight: bold;
        font-size: 1.2rem;
    }
    
    .notification-success .notification-icon {
        color: #28a745;
    }
    
    .notification-error .notification-icon {
        color: #dc3545;
    }
    
    .notification-info .notification-icon {
        color: #2d5016;
    }
    
    .notification-message {
        flex: 1;
        color: #333;
    }
    
    .notification-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        color: #333;
    }
    
    /* Mobile Navigation Styles */
    @media (max-width: 768px) {
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            padding: 1rem;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    }
`;

// Dashboard Functions
function showDashboard() {
    const homePage = document.querySelector('.hero, .features, .about, .reviews, .contact');
    const dashboard = document.getElementById('dashboard');
    const navbar = document.querySelector('.navbar');
    
    if (homePage && dashboard && navbar) {
        homePage.style.display = 'none';
        document.querySelectorAll('.hero, .features, .about, .reviews, .contact').forEach(section => {
            section.style.display = 'none';
        });
        navbar.style.display = 'none';
        dashboard.style.display = 'block';
        
        // Load current user info
        loadCurrentUserInfo();
        
        // Initialize dashboard charts
        setTimeout(initializeDashboardCharts, 100);
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

function loadCurrentUserInfo() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const userNameElement = document.getElementById('userName');
        const userRoleElement = document.getElementById('userRole');
        
        if (userNameElement) {
            userNameElement.textContent = currentUser.name || 'User';
        }
        
        if (userRoleElement) {
            userRoleElement.textContent = `(${currentUser.role})`;
        }
    }
}

function showHomePage() {
    const dashboard = document.getElementById('dashboard');
    const navbar = document.querySelector('.navbar');
    
    if (dashboard && navbar) {
        dashboard.style.display = 'none';
        navbar.style.display = 'block';
        
        // Show all homepage sections
        document.querySelectorAll('.hero, .features, .about, .reviews, .contact').forEach(section => {
            section.style.display = 'block';
        });
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

function logout() {
    // Clear current user from database
    localStorage.setItem('currentUser', JSON.stringify(null));
    
    showNotification('Logged out successfully!', 'success');
    setTimeout(() => {
        showHomePage();
    }, 1000);
}

function refreshStatus() {
    showLoading('Refreshing IoT Kit status...');
    
    setTimeout(() => {
        hideLoading();
        showNotification('Status refreshed successfully!', 'success');
    }, 1500);
}

function initializeDashboardCharts() {
    // Load data from database
    const dashboardData = JSON.parse(localStorage.getItem('dashboardData'));
    const consumption = dashboardData.consumption;
    const prediction = dashboardData.prediction;
    
    // Initialize consumption chart
    const consumptionCtx = document.getElementById('consumptionChart');
    if (consumptionCtx) {
        new Chart(consumptionCtx, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [{
                    label: 'Power Consumption (kWh)',
                    data: consumption,
                    borderColor: '#87ceeb',
                    backgroundColor: 'rgba(135, 206, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            color: 'white'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: 'white'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    y: {
                        ticks: {
                            color: 'white'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }
    
    // Initialize prediction chart
    const predictionCtx = document.getElementById('predictionChart');
    if (predictionCtx) {
        new Chart(predictionCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Actual Consumption',
                    data: prediction,
                    backgroundColor: 'rgba(135, 206, 235, 0.8)',
                    borderColor: '#87ceeb',
                    borderWidth: 1
                }, {
                    label: 'Predicted Consumption',
                    data: prediction.map(val => val * 1.1), // Predict 10% higher
                    backgroundColor: 'rgba(255, 215, 0, 0.8)',
                    borderColor: '#ffd700',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            color: 'white'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: 'white'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    y: {
                        ticks: {
                            color: 'white'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }
}

// Add the additional styles to the page
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
