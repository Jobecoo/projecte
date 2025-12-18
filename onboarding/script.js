// Onboarding State
let currentStep = 0;
const totalSteps = 4;
const userData = {
    name: '',
    role: '',
    preferences: {
        darkMode: false,
        notifications: true,
        emailUpdates: true,
        tips: true
    }
};

// DOM Elements
const steps = document.querySelectorAll('.step');
const stepDots = document.querySelectorAll('.step-dot');
const progressFill = document.getElementById('progressFill');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const skipBtn = document.getElementById('skipBtn');

// Form Elements
const userNameInput = document.getElementById('userName');
const userRoleSelect = document.getElementById('userRole');
const darkModeToggle = document.getElementById('darkMode');
const notificationsToggle = document.getElementById('notifications');
const emailUpdatesToggle = document.getElementById('emailUpdates');
const tipsToggle = document.getElementById('tips');

// Initialize
function init() {
    updateUI();
    attachEventListeners();
    loadSavedData();
}

// Update UI based on current step
function updateUI() {
    // Update progress bar
    const progress = (currentStep / (totalSteps - 1)) * 100;
    progressFill.style.width = `${progress}%`;

    // Update steps
    steps.forEach((step, index) => {
        step.classList.remove('active', 'prev');
        if (index === currentStep) {
            step.classList.add('active');
        } else if (index < currentStep) {
            step.classList.add('prev');
        }
    });

    // Update step dots
    stepDots.forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index === currentStep) {
            dot.classList.add('active');
        } else if (index < currentStep) {
            dot.classList.add('completed');
        }
    });

    // Update buttons
    prevBtn.disabled = currentStep === 0;

    if (currentStep === totalSteps - 1) {
        nextBtn.innerHTML = `
            Get Started
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
        nextBtn.classList.add('pulse');
        skipBtn.style.display = 'none';
    } else {
        nextBtn.innerHTML = `
            Next
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
        nextBtn.classList.remove('pulse');
        skipBtn.style.display = 'block';
    }
}

// Navigate to specific step
function goToStep(stepIndex) {
    if (stepIndex >= 0 && stepIndex < totalSteps) {
        currentStep = stepIndex;
        updateUI();
        saveData();
    }
}

// Next step
function nextStep() {
    if (currentStep === totalSteps - 1) {
        completeOnboarding();
    } else if (validateCurrentStep()) {
        goToStep(currentStep + 1);
    }
}

// Previous step
function prevStep() {
    goToStep(currentStep - 1);
}

// Validate current step
function validateCurrentStep() {
    switch (currentStep) {
        case 1: // Personalize step
            const name = userNameInput.value.trim();
            const role = userRoleSelect.value;

            if (!name) {
                showNotification('Please enter your name', 'error');
                userNameInput.focus();
                return false;
            }

            if (!role) {
                showNotification('Please select your role', 'error');
                userRoleSelect.focus();
                return false;
            }

            userData.name = name;
            userData.role = role;
            break;

        case 2: // Preferences step
            userData.preferences.darkMode = darkModeToggle.checked;
            userData.preferences.notifications = notificationsToggle.checked;
            userData.preferences.emailUpdates = emailUpdatesToggle.checked;
            userData.preferences.tips = tipsToggle.checked;
            break;
    }

    return true;
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'error' ? '#ef4444' : '#10b981'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Complete onboarding
function completeOnboarding() {
    saveData();
    showNotification('Onboarding completed successfully! 🎉', 'success');

    // Store completion status
    localStorage.setItem('onboardingCompleted', 'true');

    // Redirect or show success message
    setTimeout(() => {
        console.log('User Data:', userData);
        // You can redirect to the main app here
        // window.location.href = '/dashboard';
        showNotification(`Welcome aboard, ${userData.name}! 🚀`, 'success');
    }, 1500);
}

// Skip onboarding
function skipOnboarding() {
    if (confirm('Are you sure you want to skip the onboarding? You can always access it later from settings.')) {
        localStorage.setItem('onboardingSkipped', 'true');
        showNotification('Onboarding skipped', 'info');
        // Redirect to main app
        // window.location.href = '/dashboard';
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('onboardingData', JSON.stringify({
        currentStep,
        userData
    }));
}

// Load saved data
function loadSavedData() {
    const saved = localStorage.getItem('onboardingData');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            currentStep = data.currentStep || 0;
            Object.assign(userData, data.userData || {});

            // Populate form fields
            if (userData.name) userNameInput.value = userData.name;
            if (userData.role) userRoleSelect.value = userData.role;
            if (userData.preferences) {
                darkModeToggle.checked = userData.preferences.darkMode;
                notificationsToggle.checked = userData.preferences.notifications;
                emailUpdatesToggle.checked = userData.preferences.emailUpdates;
                tipsToggle.checked = userData.preferences.tips;
            }

            updateUI();
        } catch (e) {
            console.error('Error loading saved data:', e);
        }
    }
}

// Attach event listeners
function attachEventListeners() {
    // Navigation buttons
    nextBtn.addEventListener('click', nextStep);
    prevBtn.addEventListener('click', prevStep);
    skipBtn.addEventListener('click', skipOnboarding);

    // Step dots navigation
    stepDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            // Only allow going back or to completed steps
            if (index <= currentStep) {
                goToStep(index);
            }
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            nextStep();
        } else if (e.key === 'ArrowRight') {
            nextStep();
        } else if (e.key === 'ArrowLeft') {
            prevStep();
        }
    });

    // Form inputs - save on change
    if (userNameInput) {
        userNameInput.addEventListener('input', () => {
            userData.name = userNameInput.value.trim();
            saveData();
        });
    }

    if (userRoleSelect) {
        userRoleSelect.addEventListener('change', () => {
            userData.role = userRoleSelect.value;
            saveData();
        });
    }

    // Preference toggles
    const toggles = [
        { element: darkModeToggle, key: 'darkMode' },
        { element: notificationsToggle, key: 'notifications' },
        { element: emailUpdatesToggle, key: 'emailUpdates' },
        { element: tipsToggle, key: 'tips' }
    ];

    toggles.forEach(({ element, key }) => {
        if (element) {
            element.addEventListener('change', () => {
                userData.preferences[key] = element.checked;
                saveData();

                // Apply dark mode immediately if toggled
                if (key === 'darkMode') {
                    document.body.classList.toggle('dark-mode', element.checked);
                }
            });
        }
    });
}

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Add confetti effect on completion (optional enhancement)
function createConfetti() {
    const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random()};
            transform: rotate(${Math.random() * 360}deg);
            animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
            z-index: 9999;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        `;

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            top: 100vh;
            transform: translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 720}deg);
        }
    }
`;
document.head.appendChild(confettiStyle);

// Trigger confetti on final step
const originalCompleteOnboarding = completeOnboarding;
completeOnboarding = function () {
    createConfetti();
    originalCompleteOnboarding();
};
