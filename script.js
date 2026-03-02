// Slideshow functionality
let slideIndex = 1;
let slideTimer;

function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }
    
    slides.forEach(slide => {
        slide.style.display = 'none';
    });
    
    indicators.forEach(indicator => {
        indicator.classList.remove('active');
    });
    
    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].style.display = 'block';
    }
    if (indicators[slideIndex - 1]) {
        indicators[slideIndex - 1].classList.add('active');
    }
}

function changeSlide(n) {
    clearTimeout(slideTimer);
    showSlide(slideIndex += n);
    autoSlide();
}

function currentSlide(n) {
    clearTimeout(slideTimer);
    showSlide(slideIndex = n);
    autoSlide();
}

function autoSlide() {
    slideTimer = setTimeout(function() {
        slideIndex++;
        showSlide(slideIndex);
        autoSlide();
    }, 5000); // Change slide every 5 seconds
}

// Toggle event details with jQuery slideToggle
function toggleEventDetails(button) {
    const expandedContent = $(button).closest('.event-details').find('.event-expanded-content');
    
    expandedContent.slideToggle(300, function() {
        if (expandedContent.is(':visible')) {
            $(button).text('Show Less');
            $(button).addClass('expanded');
        } else {
            $(button).text('Show More');
            $(button).removeClass('expanded');
        }
    });
}

// Initialize slideshow on page load
document.addEventListener('DOMContentLoaded', function() {
    showSlide(slideIndex);
    autoSlide();

    // Navigation functionality
    const navLinks = document.querySelectorAll('.nav-link');
    const mainNavLinks = document.querySelectorAll('.main-nav-link');
    const pages = document.querySelectorAll('.page');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Set home as default active page
    document.getElementById('home-page').classList.add('active');
    document.querySelector('[data-page="home"]')?.classList.add('active');

    // Main navigation click handlers
    mainNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const page = this.getAttribute('data-page');
            
            // Remove active class from all main nav links
            mainNavLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Remove active from secondary nav
            navLinks.forEach(l => l.classList.remove('active'));

            // Hide all pages
            pages.forEach(p => p.classList.remove('active'));

            // Show selected page
            const selectedPage = document.getElementById(page + '-page');
            if (selectedPage) {
                selectedPage.classList.add('active');
            }

            // Close mobile menu
            navMenu.classList.remove('active');
        });
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Page navigation for secondary nav
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const page = this.getAttribute('data-page');
            
            // Handle logout
            if (page === 'logout') {
                alert('You have been logged out. Redirecting to login page...');
                return;
            }

            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Remove active from main nav
            mainNavLinks.forEach(l => l.classList.remove('active'));

            // Hide all pages
            pages.forEach(p => p.classList.remove('active'));

            // Show selected page
            const selectedPage = document.getElementById(page + '-page');
            if (selectedPage) {
                selectedPage.classList.add('active');
            }

            // Close mobile menu
            navMenu.classList.remove('active');
        });
    });

    // Home page links
    const homeLinks = document.querySelectorAll('.home-link');
    homeLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            const pageLink = document.querySelector(`[data-page="${page}"]`);
            if (pageLink) {
                pageLink.click();
            }
        });
    });

    // Event filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const eventCards = document.querySelectorAll('.event-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            eventCards.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'flex';
                } else {
                    const category = card.getAttribute('data-category');
                    if (category === filter) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // Event buttons
    const eventBtns = document.querySelectorAll('.btn-event');
    eventBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const eventName = this.closest('.event-details').querySelector('h3').textContent;
            const action = this.textContent.trim();
            alert(`${action} for: ${eventName}`);
        });
    });

    // Registration form handler
    const registrationForm = document.getElementById('student-registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const admissionNumber = formData.get('admission-number');
            const studentName = formData.get('student-name');
            const emailAddress = formData.get('email-address');
            const eventSelection = formData.get('event-selection');
            const newsletter = formData.get('newsletter-subscribe') ? 'Yes' : 'No';

            // --- validation -------------------------------------------------
            const statusDiv = document.getElementById('form-status');
            // helper to show error and scroll into view
            function showError(message) {
                statusDiv.className = 'form-status error';
                statusDiv.innerHTML = `<strong>⚠️ ${message}</strong>`;
                statusDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            // admission number should not be empty and could be alphanumeric
            if (!admissionNumber || admissionNumber.trim() === '') {
                showError('Please enter your admission number.');
                return;
            }

            // name should not be empty and should contain at least one letter
            if (!studentName || studentName.trim() === '') {
                showError('Please enter your name.');
                return;
            }

            // basic email pattern check
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailAddress || !emailPattern.test(emailAddress)) {
                showError('Please provide a valid email address.');
                return;
            }
            // ----------------------------------------------------------------
            
            // Display success message using jQuery fadeIn for a smoother effect
            statusDiv.className = 'form-status success';
            statusDiv.style.display = 'none'; // hide initially so fadeIn works
            statusDiv.innerHTML = `
                <strong>✓ Registration Successful!</strong><br>
                Thank you for registering, <strong>${studentName}</strong>!<br>
                A confirmation email has been sent to <strong>${emailAddress}</strong>.<br>
                <br>
                <strong>Registration Details:</strong><br>
                Admission Number: ${admissionNumber}<br>
                Event: ${eventSelection}<br>
                Newsletter: ${newsletter}
            `;

            // fade the message into view and scroll once visible
            $(statusDiv).fadeIn(400, function() {
                statusDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
            
            // Reset form after 2 seconds
            setTimeout(() => {
                this.reset();
                // hide the status div again
                $(statusDiv).fadeOut(400, function() {
                    statusDiv.className = 'form-status';
                    statusDiv.innerHTML = '';
                });
            }, 5000);
        });
    }

    // Message sending functionality
    const sendButton = document.querySelector('.btn-send');
    const messageInput = document.querySelector('.message-input input');

    if (sendButton) {
        sendButton.addEventListener('click', function() {
            if (messageInput.value.trim() !== '') {
                sendMessage(messageInput.value);
                messageInput.value = '';
                messageInput.focus();
            }
        });

        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (this.value.trim() !== '') {
                    sendMessage(this.value);
                    this.value = '';
                }
            }
        });
    }

    // Course interaction
    const courseButtons = document.querySelectorAll('.btn-small');
    courseButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const courseName = this.closest('.course-card').querySelector('h4').textContent;
            alert(`Opening details for: ${courseName}`);
        });
    });

    // Profile edit buttons
    const editProfileBtn = document.querySelector('.btn-primary');
    const secondaryBtns = document.querySelectorAll('.btn-secondary');

    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            alert('Opening profile edit dialog...');
        });
    }

    secondaryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.trim();
            alert(`Opening: ${action}`);
        });
    });

    // Conversation selection
    const conversationItems = document.querySelectorAll('.conversation-item');
    conversationItems.forEach(item => {
        item.addEventListener('click', function() {
            conversationItems.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            const name = this.querySelector('.conversation-name').textContent;
            document.querySelector('.message-header h3').textContent = name;
        });
    });

    // Quick links interaction
    const quickLinks = document.querySelectorAll('.quick-link');
    quickLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const text = this.textContent.trim();
            alert(`Navigating to: ${text}`);
        });
    });

    // Simulate real-time notifications
    simulateNotifications();

    // Update time display
    updateTimeDisplay();
});

// Function to send a message
function sendMessage(messageText) {
    const messageThread = document.querySelector('.message-thread');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message outgoing';
    
    const time = new Date();
    const timeString = time.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
    
    messageDiv.innerHTML = `
        <p class="message-text">${escapeHtml(messageText)}</p>
        <p class="message-time">${timeString}</p>
    `;
    
    messageThread.appendChild(messageDiv);
    messageThread.scrollTop = messageThread.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Simulate notifications
function simulateNotifications() {
    // Random notification after 5 seconds
    setTimeout(function() {
        const notifications = [
            'You have a new message from Dr. Sarah Johnson',
            'Assignment "Data Structures Project" is due in 3 days',
            'Your attendance has been updated',
            'New announcement: Library hours extended for exam week'
        ];
        
        const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
        console.log('🔔 Notification: ' + randomNotification);
    }, 5000);
}

// Update time display
function updateTimeDisplay() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    console.log(`Current time: ${hours}:${minutes}:${seconds}`);
}

// Add smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Ctrl + M to go to Messages
    if (event.ctrlKey && event.key === 'm') {
        event.preventDefault();
        document.querySelector('[data-page="messages"]').click();
    }
    
    // Ctrl + D to go to Dashboard
    if (event.ctrlKey && event.key === 'd') {
        event.preventDefault();
        document.querySelector('[data-page="dashboard"]').click();
    }
    
    // Ctrl + P to go to Profile
    if (event.ctrlKey && event.key === 'p') {
        event.preventDefault();
        document.querySelector('[data-page="profile"]').click();
    }
});

// Simulate initial data load
function initializeDashboard() {
    // This could be replaced with actual API calls
    console.log('Dashboard initialized');
}

// Call initialization on page load
window.addEventListener('load', initializeDashboard);

/* Theme toggle: initialize, apply and persist user's choice */
(function() {
    const THEME_KEY = 'campus-theme';
    const root = document.documentElement;
    const toggleBtnId = 'theme-toggle';

    function applyTheme(theme) {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
            const btn = document.getElementById(toggleBtnId);
            if (btn) btn.textContent = '☀️';
        } else {
            root.removeAttribute('data-theme');
            const btn = document.getElementById(toggleBtnId);
            if (btn) btn.textContent = '🌙';
        }
    }

    function initTheme() {
        try {
            const saved = localStorage.getItem(THEME_KEY);
            if (saved === 'dark' || saved === 'light') {
                applyTheme(saved);
            } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                applyTheme('dark');
            } else {
                applyTheme('light');
            }
        } catch (e) {
            // localStorage may be unavailable in some environments
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                applyTheme('dark');
            } else {
                applyTheme('light');
            }
        }

        const btn = document.getElementById(toggleBtnId);
        if (btn) {
            btn.addEventListener('click', function() {
                const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
                const next = current === 'dark' ? 'light' : 'dark';
                applyTheme(next);
                try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
            });
        }
    }

    // Run after DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTheme);
    } else {
        initTheme();
    }
})();
