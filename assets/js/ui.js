// UI module - handles user interface interactions

const UI = {
    // Initialize UI components
    init() {
        this.initThemeToggle();
        this.initNavbar();
        this.initBackToTop();
        this.initModal();
        this.initToast();
        this.initAccordion();
        this.initScrollReveal();
        this.initSearch();
        this.initFilter();
    },

    // Initialize theme toggle
    initThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            // Set initial theme
            const currentTheme = Storage.get('theme', 'light');
            document.documentElement.setAttribute('data-theme', currentTheme);
            themeToggle.innerHTML = currentTheme === 'dark' ? 
                '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            
            // Add click event listener
            themeToggle.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                
                document.documentElement.setAttribute('data-theme', newTheme);
                Storage.set('theme', newTheme);
                
                themeToggle.innerHTML = newTheme === 'dark' ? 
                    '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
                
                this.showToast(`Dark mode ${newTheme === 'dark' ? 'o‘chirilgan' : 'yoqilgan'}!`, 'info');
            });
        }
    },

    // Initialize navbar
    initNavbar() {
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.querySelector('.nav-menu');
        const navbar = document.querySelector('.navbar');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }
        
        // Sticky navbar on scroll
        if (navbar) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
        }
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
                if (navToggle) {
                    navToggle.classList.remove('active');
                }
            });
        });
    },

    // Initialize back to top button
    initBackToTop() {
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 300) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            });
            
            backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    },

    // Initialize modal
    initModal() {
        const modal = document.getElementById('modal');
        const modalClose = document.getElementById('modalClose');
        const modalOverlay = document.querySelector('.modal-overlay');
        
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        if (modalOverlay) {
            modalOverlay.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    },

    // Open modal
    openModal(content) {
        const modal = document.getElementById('modal');
        const modalBody = document.getElementById('modalBody');
        
        if (modal && modalBody) {
            modalBody.innerHTML = content;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    },

    // Close modal
    closeModal() {
        const modal = document.getElementById('modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    },

    // Initialize toast notification
    initToast() {
        const toast = document.getElementById('toast');
        const toastClose = document.getElementById('toastClose');
        
        if (toastClose) {
            toastClose.addEventListener('click', () => {
                this.hideToast();
            });
        }
    },

    // Show toast notification
    showToast(message, type = 'success', duration = 3000) {
        const toast = document.getElementById('toast');
        const toastText = document.querySelector('.toast-text p');
        const toastIcon = document.querySelector('.toast-icon i');
        
        if (toast && toastText) {
            // Set message and type
            toastText.textContent = message;
            toast.className = `toast ${type}`;
            
            // Set icon based on type
            if (toastIcon) {
                if (type === 'success') {
                    toastIcon.className = 'fas fa-check-circle';
                    document.querySelector('.toast-text h4').textContent = 'Muvaffaqiyat!';
                } else if (type === 'error') {
                    toastIcon.className = 'fas fa-exclamation-circle';
                    document.querySelector('.toast-text h4').textContent = 'Xatolik!';
                } else if (type === 'warning') {
                    toastIcon.className = 'fas fa-exclamation-triangle';
                    document.querySelector('.toast-text h4').textContent = 'Ogohlantirish!';
                } else if (type === 'info') {
                    toastIcon.className = 'fas fa-info-circle';
                    document.querySelector('.toast-text h4').textContent = 'Ma‘lumot!';
                }
            }
            
            // Show toast
            toast.classList.add('active');
            
            // Auto hide after duration
            if (duration > 0) {
                setTimeout(() => {
                    this.hideToast();
                }, duration);
            }
        }
    },

    // Hide toast notification
    hideToast() {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.classList.remove('active');
        }
    },

    // Initialize FAQ accordion
    initAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                const activeItem = document.querySelector('.faq-item.active');
                if (activeItem && activeItem !== item) {
                    activeItem.classList.remove('active');
                }
                item.classList.toggle('active');
            });
        });
    },

    // Initialize scroll reveal animations
    initScrollReveal() {
        const revealElements = document.querySelectorAll('.scroll-reveal');
        
        const revealOnScroll = () => {
            const windowHeight = window.innerHeight;
            const revealPoint = 150;
            
            revealElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                
                if (elementTop < windowHeight - revealPoint) {
                    element.classList.add('active');
                }
            });
        };
        
        // Initial check
        revealOnScroll();
        
        // Check on scroll
        window.addEventListener('scroll', revealOnScroll);
    },

    // Initialize search functionality
    initSearch() {
        const teachersSearch = document.getElementById('teachersSearch');
        if (teachersSearch) {
            teachersSearch.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                this.filterTeachers(searchTerm);
            });
        }
        
        const newsSearch = document.getElementById('newsSearch');
        if (newsSearch) {
            newsSearch.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                this.filterNews(searchTerm);
            });
        }
    },

    // Filter teachers by search term
    filterTeachers(searchTerm) {
        const teachersGrid = document.getElementById('teachersGrid');
        if (teachersGrid) {
            const teacherCards = teachersGrid.querySelectorAll('.teacher-card');
            teacherCards.forEach(card => {
                const name = card.querySelector('.teacher-name').textContent.toLowerCase();
                const subject = card.querySelector('.teacher-subject').textContent.toLowerCase();
                
                if (name.includes(searchTerm) || subject.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }
    },

    // Filter news by search term
    filterNews(searchTerm) {
        const newsGrid = document.getElementById('newsGrid');
        if (newsGrid) {
            const newsCards = newsGrid.querySelectorAll('.news-card');
            newsCards.forEach(card => {
                const title = card.querySelector('.news-title').textContent.toLowerCase();
                const excerpt = card.querySelector('.news-excerpt').textContent.toLowerCase();
                const category = card.querySelector('.news-category').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || excerpt.includes(searchTerm) || category.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }
    },

    // Initialize filter functionality
    initFilter() {
        const teachersFilter = document.getElementById('teachersFilter');
        if (teachersFilter) {
            teachersFilter.addEventListener('change', (e) => {
                const subject = e.target.value;
                this.filterTeachersBySubject(subject);
            });
        }
        
        const classFilter = document.getElementById('classFilter');
        if (classFilter) {
            classFilter.addEventListener('change', (e) => {
                const classNumber = e.target.value;
                this.filterTimetableByClass(classNumber);
            });
        }
    },

    // Filter teachers by subject
    filterTeachersBySubject(subject) {
        const teachersGrid = document.getElementById('teachersGrid');
        if (teachersGrid) {
            const teacherCards = teachersGrid.querySelectorAll('.teacher-card');
            teacherCards.forEach(card => {
                if (subject === 'all') {
                    card.style.display = 'block';
                } else {
                    const cardSubject = card.querySelector('.teacher-subject').textContent.toLowerCase();
                    if (cardSubject === subject) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        }
    },

    // Filter timetable by class
    filterTimetableByClass(classNumber) {
        // This will be implemented in app.js
    },

    // Initialize counter animation
    initCounterAnimation() {
        const counters = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    let count = 0;
                    const increment = target / 50;
                    const duration = 2000;
                    
                    const timer = setInterval(() => {
                        count += increment;
                        if (count >= target) {
                            counter.textContent = target;
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(count);
                        }
                    }, duration / 50);
                    
                    observer.unobserve(counter);
                }
            });
        });
        
        counters.forEach(counter => {
            observer.observe(counter);
        });
    },

    // Show loading spinner
    showLoading(element) {
        element.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 200px;">
                <div class="spinner"></div>
                <span style="margin-left: 1rem;">Yuklanmoqda...</span>
            </div>
        `;
    },

    // Show skeleton loading
    showSkeleton(element, count = 3) {
        let skeletonHTML = '';
        for (let i = 0; i < count; i++) {
            skeletonHTML += `
                <div class="skeleton-card">
                    <div class="skeleton" style="width: 100%; height: 200px; border-radius: 0.75rem;"></div>
                    <div class="skeleton" style="width: 80%; height: 24px; margin: 1rem 0; border-radius: 0.25rem;"></div>
                    <div class="skeleton" style="width: 60%; height: 16px; margin-bottom: 0.5rem; border-radius: 0.25rem;"></div>
                </div>
            `;
        }
        element.innerHTML = skeletonHTML;
    },

    // Validate email
    validateEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    },

    // Validate password
    validatePassword(password) {
        return password.length >= 8;
    },

    // Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('uz-UZ', options);
    },

    // Show confirmation modal
    confirm(title, message, onConfirm) {
        const modalContent = `
            <div style="text-align: center;">
                <h3 style="margin-bottom: 1rem;">${title}</h3>
                <p style="margin-bottom: 2rem; color: var(--color-gray-600);">${message}</p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button class="btn-secondary" id="cancelBtn" style="flex: 1;">Bekor qilish</button>
                    <button class="btn-primary" id="confirmBtn" style="flex: 1;">Tasdiqlash</button>
                </div>
            </div>
        `;
        
        this.openModal(modalContent);
        
        // Add event listeners to modal buttons
        const cancelBtn = document.getElementById('cancelBtn');
        const confirmBtn = document.getElementById('confirmBtn');
        
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => {
                onConfirm();
                this.closeModal();
            });
        }
    }
};