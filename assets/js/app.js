// Main application module

document.addEventListener('DOMContentLoaded', function() {
    // Initialize storage and seed data
    Storage.init = function() {
        if (!Storage.isAvailable()) {
            console.error('LocalStorage not available');
            return false;
        }
        return true;
    };
    
    // Check if storage is available
    if (!Storage.isAvailable()) {
        UI.showToast('Ma\'lumotlarni saqlash uchun localStorage mavjud emas!', 'error');
    }
    
    // Initialize seed data
    SeedData.init();
    
    // Initialize authentication
    Auth.init();
    
    // Initialize UI
    UI.init();
    
    // Initialize app functionality
    initApp();
});

function initApp() {
    // Initialize page-specific functionality
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('login.html')) {
        initLoginPage();
    } else if (currentPage.includes('register.html')) {
        initRegisterPage();
    } else if (currentPage.includes('profile.html')) {
        initProfilePage();
    } else if (currentPage.includes('admin.html')) {
        initAdminPage();
    } else {
        initHomePage();
    }
}

function initHomePage() {
    // Render teachers
    renderTeachers();
    
    // Render news
    renderNews();
    
    // Render gallery
    renderGallery();
    
    // Render timetable
    renderTimetable();
    
    // Initialize counter animation
    UI.initCounterAnimation();
    
    // Initialize contact form
    initContactForm();
}

function initLoginPage() {
    // Already implemented in login.html
}

function initRegisterPage() {
    // Already implemented in register.html
}

function initProfilePage() {
    // Already implemented in profile.html
}

function initAdminPage() {
    // Already implemented in admin.html
}

// Render teachers
function renderTeachers() {
    const teachersGrid = document.getElementById('teachersGrid');
    if (!teachersGrid) return;
    
    const teachers = Storage.get('teachers', []);
    
    teachersGrid.innerHTML = '';
    teachers.forEach(teacher => {
        const teacherCard = document.createElement('div');
        teacherCard.className = 'teacher-card';
        teacherCard.setAttribute('role', 'button');
        teacherCard.setAttribute('tabindex', '0');
        teacherCard.innerHTML = `
            <div class="teacher-image">
                <img src="${teacher.image}" alt="${teacher.name}">
            </div>
            <div class="teacher-info">
                <h3 class="teacher-name">${teacher.name}</h3>
                <div class="teacher-subject">${teacher.subject}</div>
                <div class="teacher-experience">
                    <i class="fas fa-clock"></i>
                    ${teacher.experience} yil tajriba
                </div>
                <div class="teacher-details">
                    <div class="detail-item">
                        <i class="fas fa-graduation-cap"></i>
                        <span>${teacher.education}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-envelope"></i>
                        <span>${teacher.email}</span>
                    </div>
                </div>
            </div>
        `;
        teacherCard.addEventListener('click', () => showTeacherDetail(teacher.id));
        teacherCard.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showTeacherDetail(teacher.id);
            }
        });
        teachersGrid.appendChild(teacherCard);
    });
}

// Show teacher detail
function showTeacherDetail(teacherId) {
    const teacher = Storage.get('teachers', []).find(item => item.id === teacherId);
    if (!teacher) return;

    const modalContent = `
        <div class="teacher-detail">
            <img src="${teacher.image}" alt="${teacher.name}" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: 0.75rem; margin-bottom: 1rem;">
            <h3 style="margin-bottom: 0.5rem;">${teacher.name}</h3>
            <p style="color: var(--color-accent); font-weight: 600; margin-bottom: 0.8rem;">${teacher.subject}</p>
            <div style="display: grid; gap: 0.6rem; margin-bottom: 1rem;">
                <p style="margin: 0;"><strong>Tajriba:</strong> ${teacher.experience} yil</p>
                <p style="margin: 0;"><strong>Ta'lim:</strong> ${teacher.education || 'Ma\'lumot kiritilmagan'}</p>
                <p style="margin: 0;"><strong>Email:</strong> ${teacher.email || '-'}</p>
                <p style="margin: 0;"><strong>Telefon:</strong> ${teacher.phone || '-'}</p>
            </div>
            <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                ${teacher.email ? `<a href="mailto:${teacher.email}" class="btn-secondary">Email yuborish</a>` : ''}
                ${teacher.phone ? `<a href="tel:${teacher.phone.replace(/\s+/g, '')}" class="btn-primary">Qo'ng'iroq qilish</a>` : ''}
            </div>
        </div>
    `;

    UI.openModal(modalContent);
}

// Render news
function renderNews() {
    const newsGrid = document.getElementById('newsGrid');
    if (!newsGrid) return;
    
    const news = Storage.get('news', []);
    
    newsGrid.innerHTML = '';
    news.slice(0, 4).forEach(item => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        newsCard.innerHTML = `
            <div class="news-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="news-content">
                <div class="news-date">
                    <i class="far fa-calendar"></i>
                    ${UI.formatDate(item.date)}
                </div>
                <h3 class="news-title">${item.title}</h3>
                <p class="news-excerpt">${item.excerpt}</p>
                <div class="news-footer">
                    <span class="news-category">${item.category}</span>
                    <span class="read-more" onclick="showNewsDetail(${item.id})">
                        Batafsil <i class="fas fa-arrow-right"></i>
                    </span>
                </div>
            </div>
        `;
        newsCard.addEventListener('click', () => showNewsDetail(item.id));
        newsGrid.appendChild(newsCard);
    });
}

// Show news detail
function showNewsDetail(newsId) {
    const news = Storage.get('news', []).find(item => item.id === newsId);
    if (!news) return;
    
    const modalContent = `
        <div class="news-detail">
            <img src="${news.image}" alt="${news.title}" style="width: 100%; border-radius: 0.75rem; margin-bottom: 1.5rem;">
            <div class="news-meta">
                <span style="color: var(--color-gray-600); margin-right: 1rem;">
                    <i class="far fa-calendar"></i>
                    ${UI.formatDate(news.date)}
                </span>
                <span class="news-category">${news.category}</span>
            </div>
            <h2 style="margin: 1rem 0;">${news.title}</h2>
            <div class="news-content">
                ${news.content}
            </div>
            <div class="news-author" style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid var(--color-gray-200); color: var(--color-gray-600);">
                Muallif: ${news.author}
            </div>
        </div>
    `;
    
    UI.openModal(modalContent);
}

// Render gallery
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    const gallery = Storage.get('gallery', []);
    
    galleryGrid.innerHTML = '';
    gallery.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.caption}">
            <div class="gallery-overlay">
                <span class="gallery-caption">${item.caption}</span>
            </div>
        `;
        galleryItem.addEventListener('click', () => showGalleryDetail(item));
        galleryGrid.appendChild(galleryItem);
    });
}

// Show gallery detail
function showGalleryDetail(item) {
    const modalContent = `
        <div class="gallery-detail">
            <img src="${item.image}" alt="${item.caption}" style="width: 100%; border-radius: 0.75rem;">
            <div style="text-align: center; margin-top: 1rem;">
                <h3 style="margin-bottom: 0.5rem;">${item.caption}</h3>
                <span style="color: var(--color-gray-600);">${item.category}</span>
            </div>
        </div>
    `;
    
    UI.openModal(modalContent);
}

function normalizeTimetableClassNumber(classValue) {
    const parsedClass = parseInt(classValue, 10);
    if (Number.isNaN(parsedClass) || parsedClass < 5 || parsedClass > 11) {
        return 5;
    }

    return parsedClass;
}

// Render timetable
function renderTimetable() {
    const timetableContainer = document.getElementById('timetableContainer');
    if (!timetableContainer) return;
    
    const timetable = Storage.get('timetable', []);
    const classFilter = document.getElementById('classFilter');
    const classNumber = normalizeTimetableClassNumber(classFilter?.value);
    if (classFilter && classFilter.value !== String(classNumber)) {
        classFilter.value = String(classNumber);
    }
    
    const classTimetable = timetable.filter(item => parseInt(item.class, 10) === classNumber);
    
    if (classTimetable.length === 0) {
        timetableContainer.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <i class="fas fa-calendar-times" style="font-size: 4rem; color: var(--color-gray-400); margin-bottom: 1rem;"></i>
                <h3 style="color: var(--color-gray-600);">Dars jadvali mavjud emas</h3>
                <p style="color: var(--color-gray-500);">Bu sinf uchun dars jadvali hozirda yo'q</p>
            </div>
        `;
        return;
    }
    
    // Group by day
    const timetableByDay = {
        'Dushanba': [],
        'Seshanba': [],
        'Chorshanba': [],
        'Payshanba': [],
        'Juma': []
    };
    
    classTimetable.forEach(item => {
        if (timetableByDay[item.day]) {
            timetableByDay[item.day].push(item);
        }
    });
    
    let timetableHTML = `
        <div class="timetable-grid">
            <div class="timetable-days">
                <h3>Hafta kuni</h3>
                <div class="day-buttons">
    `;
    
    Object.keys(timetableByDay).forEach(day => {
        if (timetableByDay[day].length > 0) {
            timetableHTML += `
                <button class="day-button ${day === 'Dushanba' ? 'active' : ''}" onclick="showDayTimetable('${day}')">
                    ${day}
                </button>
            `;
        }
    });
    
    timetableHTML += `
                </div>
            </div>
            <div class="timetable-content" id="timetableContent">
    `;
    
    // Render Monday as default
    const defaultDay = 'Dushanba';
    if (timetableByDay[defaultDay].length > 0) {
        timetableHTML += `
            <h3>${defaultDay}</h3>
            <div class="schedule-list">
        `;
        
        timetableByDay[defaultDay].forEach(item => {
            timetableHTML += `
                <div class="schedule-item">
                    <div class="schedule-time">${item.time}</div>
                    <div class="schedule-info">
                        <div>
                            <div class="schedule-subject">${item.subject}</div>
                            <div class="schedule-teacher">${item.teacher}</div>
                        </div>
                        <span class="schedule-class">${classNumber}-sinf</span>
                    </div>
                </div>
            `;
        });
        
        timetableHTML += `
            </div>
        `;
    }
    
    timetableHTML += `
            </div>
        </div>
    `;
    
    timetableContainer.innerHTML = timetableHTML;
}

// Show day timetable
function showDayTimetable(day) {
    const timetableContainer = document.getElementById('timetableContainer');
    const classFilter = document.getElementById('classFilter');
    const classNumber = normalizeTimetableClassNumber(classFilter?.value);
    if (classFilter && classFilter.value !== String(classNumber)) {
        classFilter.value = String(classNumber);
    }
    const timetable = Storage.get('timetable', []);
    const classTimetable = timetable.filter(item => parseInt(item.class, 10) === classNumber);
    
    const dayTimetable = classTimetable.filter(item => item.day === day);
    
    let timetableHTML = `
        <div class="timetable-grid">
            <div class="timetable-days">
                <h3>Hafta kuni</h3>
                <div class="day-buttons">
    `;
    
    ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma'].forEach(d => {
        if (classTimetable.some(item => item.day === d)) {
            timetableHTML += `
                <button class="day-button ${d === day ? 'active' : ''}" onclick="showDayTimetable('${d}')">
                    ${d}
                </button>
            `;
        }
    });
    
    timetableHTML += `
                </div>
            </div>
            <div class="timetable-content" id="timetableContent">
                <h3>${day}</h3>
                <div class="schedule-list">
    `;
    
    dayTimetable.forEach(item => {
        timetableHTML += `
            <div class="schedule-item">
                <div class="schedule-time">${item.time}</div>
                <div class="schedule-info">
                    <div>
                        <div class="schedule-subject">${item.subject}</div>
                        <div class="schedule-teacher">${item.teacher}</div>
                    </div>
                    <span class="schedule-class">${classNumber}-sinf</span>
                </div>
            </div>
        `;
    });
    
    timetableHTML += `
                </div>
            </div>
        </div>
    `;
    
    timetableContainer.innerHTML = timetableHTML;
}

// Initialize contact form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;
        
        // Validate form
        if (!UI.validateEmail(email)) {
            UI.showToast('Noto\'g\'ri email format!', 'error');
            return;
        }
        
        if (phone.length < 10) {
            UI.showToast('Noto\'g\'ri telefon raqami!', 'error');
            return;
        }
        
        // Save to localStorage (for demo purposes)
        const messages = Storage.get('contactMessages', []);
        const newMessage = {
            id: Date.now(),
            name,
            email,
            phone,
            message,
            date: new Date().toISOString().split('T')[0],
            status: 'pending'
        };
        messages.push(newMessage);
        Storage.set('contactMessages', messages);
        
        // Show success message
        UI.showToast('Xabaringiz muvaffaqiyatli yuborildi!', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// Add event listeners for navigation
document.addEventListener('DOMContentLoaded', function() {
    // Initialize authentication buttons
    updateAuthButtons();
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            Storage.set('theme', newTheme);
            themeToggle.innerHTML = newTheme === 'dark' ? 
                '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        });
    }
    
    // Nav toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Class filter for timetable
    const classFilter = document.getElementById('classFilter');
    if (classFilter) {
        classFilter.addEventListener('change', (e) => {
            renderTimetable();
        });
    }
});

// Update authentication buttons
function updateAuthButtons() {
    const authButtons = document.getElementById('authButtons');
    if (!authButtons) return;
    
    const currentUser = Auth.getCurrentUser();
    
    if (currentUser) {
        // Show user menu
        authButtons.innerHTML = `
            <div class="user-menu">
                <button class="user-avatar" id="userAvatar">
                    <i class="fas fa-user"></i>
                </button>
                <div class="user-dropdown" id="userDropdown">
                    <a href="pages/profile.html">
                        <i class="fas fa-user-circle"></i>
                        Profil
                    </a>
                    <button id="logoutBtn">
                        <i class="fas fa-sign-out-alt"></i>
                        Chiqish
                    </button>
                </div>
            </div>
        `;
        
        // Add user menu event listeners
        const userAvatar = document.getElementById('userAvatar');
        const userDropdown = document.getElementById('userDropdown');
        const logoutBtn = document.getElementById('logoutBtn');
        
        userAvatar.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
        });
        
        logoutBtn.addEventListener('click', () => {
            Auth.logout();
            updateAuthButtons();
            window.location.href = 'index.html';
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            if (userDropdown && userDropdown.classList.contains('active')) {
                userDropdown.classList.remove('active');
            }
        });
    } else {
        // Show login button
        authButtons.innerHTML = `
            <button class="btn-primary" id="loginBtn">Kirish</button>
        `;
        
        const loginBtn = document.getElementById('loginBtn');
        loginBtn.addEventListener('click', () => {
            window.location.href = 'pages/login.html';
        });
    }
}

// Filter timetable by class
UI.filterTimetableByClass = function(classNumber) {
    renderTimetable();
};

// Search functionality for news and teachers
UI.filterTeachers = function(searchTerm) {
    const teachersGrid = document.getElementById('teachersGrid');
    if (!teachersGrid) return;
    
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
};

UI.filterNews = function(searchTerm) {
    const newsGrid = document.getElementById('newsGrid');
    if (!newsGrid) return;
    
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
};
