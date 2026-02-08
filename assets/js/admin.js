// Admin module - handles admin panel operations

const Admin = {
    // Initialize admin panel
    init() {
        this.initNewsManagement();
        this.initTeachersManagement();
        this.initTimetableManagement();
        this.initGalleryManagement();
        this.initUsersManagement();
        this.updateStats();
    },

    // Initialize news management
    initNewsManagement() {
        const addNewsBtn = document.getElementById('addNewsBtn');
        if (addNewsBtn) {
            addNewsBtn.addEventListener('click', () => {
                this.showNewsModal();
            });
        }
        
        this.renderNewsTable();
    },

    // Render news table
    renderNewsTable() {
        const newsTableBody = document.getElementById('newsTableBody');
        if (!newsTableBody) return;
        
        const news = Storage.get('news', []);
        
        newsTableBody.innerHTML = '';
        news.forEach((item, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td><strong>${item.title}</strong></td>
                <td>${UI.formatDate(item.date)}</td>
                <td>${item.category}</td>
                <td class="action-buttons">
                    <button class="btn-action btn-edit" onclick="Admin.editNews(${item.id})">
                        <i class="fas fa-edit"></i>
                        Tahrirlash
                    </button>
                    <button class="btn-action btn-delete" onclick="Admin.deleteNews(${item.id})">
                        <i class="fas fa-trash"></i>
                        O'chirish
                    </button>
                </td>
            `;
            newsTableBody.appendChild(row);
        });
    },

    // Show news modal
    showNewsModal(newsId = null) {
        const news = newsId ? Storage.get('news', []).find(item => item.id === newsId) : null;
        
        const modalContent = `
            <h3>${newsId ? 'Yangilikni tahrirlash' : 'Yangi yangilik qo\'shish'}</h3>
            <form id="newsForm">
                <input type="hidden" id="newsId" value="${newsId || ''}">
                <div class="form-group">
                    <label for="newsTitle">Sarlavha</label>
                    <input type="text" id="newsTitle" required value="${news?.title || ''}" placeholder="Yangilik sarlavhasi">
                </div>
                <div class="form-group">
                    <label for="newsExcerpt">Qisqacha ma'lumot</label>
                    <textarea id="newsExcerpt" required rows="3" placeholder="Qisqacha ma'lumot">${news?.excerpt || ''}</textarea>
                </div>
                <div class="form-group">
                    <label for="newsContent">Batafsil ma'lumot</label>
                    <textarea id="newsContent" required rows="6" placeholder="Batafsil ma'lumot">${news?.content || ''}</textarea>
                </div>
                <div class="form-group">
                    <label for="newsImage">Rasm URL</label>
                    <input type="url" id="newsImage" required value="${news?.image || ''}" placeholder="Rasm URL">
                </div>
                <div class="form-group">
                    <label for="newsDate">Sana</label>
                    <input type="date" id="newsDate" required value="${news?.date || new Date().toISOString().split('T')[0]}">
                </div>
                <div class="form-group">
                    <label for="newsCategory">Kategoriya</label>
                    <select id="newsCategory" required>
                        <option value="Yangiliklar" ${news?.category === 'Yangiliklar' ? 'selected' : ''}>Yangiliklar</option>
                        <option value="Tadbirlar" ${news?.category === 'Tadbirlar' ? 'selected' : ''}>Tadbirlar</option>
                        <option value="Muvaffaqiyat" ${news?.category === 'Muvaffaqiyat' ? 'selected' : ''}>Muvaffaqiyat</option>
                        <option value="Darslar" ${news?.category === 'Darslar' ? 'selected' : ''}>Darslar</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="newsAuthor">Muallif</label>
                    <input type="text" id="newsAuthor" required value="${news?.author || 'Admin'}" placeholder="Muallif">
                </div>
                <button type="submit" class="btn-primary btn-block">
                    <i class="fas fa-save"></i>
                    Saqlash
                </button>
            </form>
        `;
        
        UI.openModal(modalContent);
        
        // Add form submission listener
        const newsForm = document.getElementById('newsForm');
        newsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveNews();
        });
    },

    // Save news
    saveNews() {
        const newsId = document.getElementById('newsId').value;
        const news = Storage.get('news', []);
        
        const newsData = {
            id: newsId ? parseInt(newsId) : Date.now(),
            title: document.getElementById('newsTitle').value,
            excerpt: document.getElementById('newsExcerpt').value,
            content: document.getElementById('newsContent').value,
            image: document.getElementById('newsImage').value,
            date: document.getElementById('newsDate').value,
            category: document.getElementById('newsCategory').value,
            author: document.getElementById('newsAuthor').value
        };
        
        if (newsId) {
            const index = news.findIndex(item => item.id === parseInt(newsId));
            news[index] = newsData;
        } else {
            news.push(newsData);
        }
        
        Storage.set('news', news);
        this.renderNewsTable();
        UI.closeModal();
        UI.showToast(newsId ? 'Yangilik muvaffaqiyatli o‘zgartirildi!' : 'Yangi yangilik qo‘shildi!', 'success');
        this.updateStats();
    },

    // Edit news
    editNews(newsId) {
        this.showNewsModal(newsId);
    },

    // Delete news
    deleteNews(newsId) {
        UI.confirm('Yangilikni o‘chirish', 'Bu yangilikni o‘chirishni xohlaysizmi? Bu amal qaytarib bo‘lmaydi.', () => {
            const news = Storage.get('news', []);
            const filteredNews = news.filter(item => item.id !== newsId);
            Storage.set('news', filteredNews);
            this.renderNewsTable();
            UI.showToast('Yangilik muvaffaqiyatli o‘chirildi!', 'success');
            this.updateStats();
        });
    },

    // Initialize teachers management
    initTeachersManagement() {
        const addTeacherBtn = document.getElementById('addTeacherBtn');
        if (addTeacherBtn) {
            addTeacherBtn.addEventListener('click', () => {
                this.showTeacherModal();
            });
        }
        
        this.renderTeachersTable();
    },

    // Render teachers table
    renderTeachersTable() {
        const teachersTableBody = document.getElementById('teachersTableBody');
        if (!teachersTableBody) return;
        
        const teachers = Storage.get('teachers', []);
        
        teachersTableBody.innerHTML = '';
        teachers.forEach((teacher, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td><strong>${teacher.name}</strong></td>
                <td>${teacher.subject}</td>
                <td>${teacher.experience} yil</td>
                <td class="action-buttons">
                    <button class="btn-action btn-edit" onclick="Admin.editTeacher(${teacher.id})">
                        <i class="fas fa-edit"></i>
                        Tahrirlash
                    </button>
                    <button class="btn-action btn-delete" onclick="Admin.deleteTeacher(${teacher.id})">
                        <i class="fas fa-trash"></i>
                        O'chirish
                    </button>
                </td>
            `;
            teachersTableBody.appendChild(row);
        });
    },

    // Show teacher modal
    showTeacherModal(teacherId = null) {
        const teacher = teacherId ? Storage.get('teachers', []).find(item => item.id === teacherId) : null;
        
        const modalContent = `
            <h3>${teacherId ? 'O\'qituvchini tahrirlash' : 'Yangi o\'qituvchi qo\'shish'}</h3>
            <form id="teacherForm">
                <input type="hidden" id="teacherId" value="${teacherId || ''}">
                <div class="form-group">
                    <label for="teacherName">Ism va Familiya</label>
                    <input type="text" id="teacherName" required value="${teacher?.name || ''}" placeholder="O'qituvchi ismi">
                </div>
                <div class="form-group">
                    <label for="teacherSubject">Fan</label>
                    <select id="teacherSubject" required>
                        <option value="Matematika" ${teacher?.subject === 'Matematika' ? 'selected' : ''}>Matematika</option>
                        <option value="Fizika" ${teacher?.subject === 'Fizika' ? 'selected' : ''}>Fizika</option>
                        <option value="Kimyo" ${teacher?.subject === 'Kimyo' ? 'selected' : ''}>Kimyo</option>
                        <option value="Biologiya" ${teacher?.subject === 'Biologiya' ? 'selected' : ''}>Biologiya</option>
                        <option value="Adabiyot" ${teacher?.subject === 'Adabiyot' ? 'selected' : ''}>Adabiyot</option>
                        <option value="Ingliz tili" ${teacher?.subject === 'Ingliz tili' ? 'selected' : ''}>Ingliz tili</option>
                        <option value="Rus tili" ${teacher?.subject === 'Rus tili' ? 'selected' : ''}>Rus tili</option>
                        <option value="Tarix" ${teacher?.subject === 'Tarix' ? 'selected' : ''}>Tarix</option>
                        <option value="Geografiya" ${teacher?.subject === 'Geografiya' ? 'selected' : ''}>Geografiya</option>
                        <option value="Informatika" ${teacher?.subject === 'Informatika' ? 'selected' : ''}>Informatika</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="teacherExperience">Tajriba</label>
                    <input type="number" id="teacherExperience" required value="${teacher?.experience || 0}" min="0" max="50" placeholder="Tajriba yillari">
                </div>
                <div class="form-group">
                    <label for="teacherImage">Rasm URL</label>
                    <input type="url" id="teacherImage" value="${teacher?.image || ''}" placeholder="Rasm URL">
                </div>
                <div class="form-group">
                    <label for="teacherEducation">Ta'lim</label>
                    <input type="text" id="teacherEducation" value="${teacher?.education || ''}" placeholder="Ta'lim ma'lumotlari">
                </div>
                <div class="form-group">
                    <label for="teacherEmail">Email</label>
                    <input type="email" id="teacherEmail" value="${teacher?.email || ''}" placeholder="Email">
                </div>
                <div class="form-group">
                    <label for="teacherPhone">Telefon</label>
                    <input type="tel" id="teacherPhone" value="${teacher?.phone || ''}" placeholder="Telefon raqami">
                </div>
                <button type="submit" class="btn-primary btn-block">
                    <i class="fas fa-save"></i>
                    Saqlash
                </button>
            </form>
        `;
        
        UI.openModal(modalContent);
        
        const teacherForm = document.getElementById('teacherForm');
        teacherForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveTeacher();
        });
    },

    // Save teacher
    saveTeacher() {
        const teacherId = document.getElementById('teacherId').value;
        const teachers = Storage.get('teachers', []);
        
        const teacherData = {
            id: teacherId ? parseInt(teacherId) : Date.now(),
            name: document.getElementById('teacherName').value,
            subject: document.getElementById('teacherSubject').value,
            experience: parseInt(document.getElementById('teacherExperience').value),
            image: document.getElementById('teacherImage').value || 'https://picsum.photos/id/237/300/300',
            education: document.getElementById('teacherEducation').value,
            email: document.getElementById('teacherEmail').value,
            phone: document.getElementById('teacherPhone').value
        };
        
        if (teacherId) {
            const index = teachers.findIndex(item => item.id === parseInt(teacherId));
            teachers[index] = teacherData;
        } else {
            teachers.push(teacherData);
        }
        
        Storage.set('teachers', teachers);
        this.renderTeachersTable();
        UI.closeModal();
        UI.showToast(teacherId ? 'O\'qituvchi muvaffaqiyatli o‘zgartirildi!' : 'Yangi o\'qituvchi qo‘shildi!', 'success');
        this.updateStats();
    },

    // Edit teacher
    editTeacher(teacherId) {
        this.showTeacherModal(teacherId);
    },

    // Delete teacher
    deleteTeacher(teacherId) {
        UI.confirm('O\'qituvchini o‘chirish', 'Bu o\'qituvchini o‘chirishni xohlaysizmi? Bu amal qaytarib bo‘lmaydi.', () => {
            const teachers = Storage.get('teachers', []);
            const filteredTeachers = teachers.filter(item => item.id !== teacherId);
            Storage.set('teachers', filteredTeachers);
            this.renderTeachersTable();
            UI.showToast('O\'qituvchi muvaffaqiyatli o‘chirildi!', 'success');
            this.updateStats();
        });
    },

    // Initialize timetable management
    initTimetableManagement() {
        const addTimetableBtn = document.getElementById('addTimetableBtn');
        if (addTimetableBtn) {
            addTimetableBtn.addEventListener('click', () => {
                this.showTimetableModal();
            });
        }
        
        this.renderTimetableTable();
    },

    // Render timetable table
    renderTimetableTable() {
        const timetableTableBody = document.getElementById('timetableTableBody');
        if (!timetableTableBody) return;
        
        const timetable = Storage.get('timetable', []);
        
        timetableTableBody.innerHTML = '';
        timetable.forEach((item, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.class}-sinf</td>
                <td>${item.day}</td>
                <td>${item.time}</td>
                <td>${item.subject}</td>
                <td>${item.teacher}</td>
                <td class="action-buttons">
                    <button class="btn-action btn-edit" onclick="Admin.editTimetable(${item.id})">
                        <i class="fas fa-edit"></i>
                        Tahrirlash
                    </button>
                    <button class="btn-action btn-delete" onclick="Admin.deleteTimetable(${item.id})">
                        <i class="fas fa-trash"></i>
                        O'chirish
                    </button>
                </td>
            `;
            timetableTableBody.appendChild(row);
        });
    },

    // Show timetable modal
    showTimetableModal(timetableId = null) {
        const timetableItem = timetableId ? Storage.get('timetable', []).find(item => item.id === timetableId) : null;
        const parsedClass = parseInt(timetableItem?.class, 10);
        const selectedClass = Number.isNaN(parsedClass) || parsedClass < 5 || parsedClass > 11
            ? 5
            : parsedClass;
        
        const modalContent = `
            <h3>${timetableId ? 'Darsni tahrirlash' : 'Yangi dars qo\'shish'}</h3>
            <form id="timetableForm">
                <input type="hidden" id="timetableId" value="${timetableId || ''}">
                <div class="form-group">
                    <label for="timetableClass">Sinf</label>
                    <select id="timetableClass" required>
                        <option value="5" ${selectedClass === 5 ? 'selected' : ''}>5-sinf</option>
                        <option value="6" ${selectedClass === 6 ? 'selected' : ''}>6-sinf</option>
                        <option value="7" ${selectedClass === 7 ? 'selected' : ''}>7-sinf</option>
                        <option value="8" ${selectedClass === 8 ? 'selected' : ''}>8-sinf</option>
                        <option value="9" ${selectedClass === 9 ? 'selected' : ''}>9-sinf</option>
                        <option value="10" ${selectedClass === 10 ? 'selected' : ''}>10-sinf</option>
                        <option value="11" ${selectedClass === 11 ? 'selected' : ''}>11-sinf</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="timetableDay">Hafta kuni</label>
                    <select id="timetableDay" required>
                        <option value="Dushanba" ${timetableItem?.day === 'Dushanba' ? 'selected' : ''}>Dushanba</option>
                        <option value="Seshanba" ${timetableItem?.day === 'Seshanba' ? 'selected' : ''}>Seshanba</option>
                        <option value="Chorshanba" ${timetableItem?.day === 'Chorshanba' ? 'selected' : ''}>Chorshanba</option>
                        <option value="Payshanba" ${timetableItem?.day === 'Payshanba' ? 'selected' : ''}>Payshanba</option>
                        <option value="Juma" ${timetableItem?.day === 'Juma' ? 'selected' : ''}>Juma</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="timetableTime">Dars vaqti</label>
                    <input type="text" id="timetableTime" required value="${timetableItem?.time || ''}" placeholder="08:00 - 08:45">
                </div>
                <div class="form-group">
                    <label for="timetableSubject">Fan</label>
                    <select id="timetableSubject" required>
                        <option value="Matematika" ${timetableItem?.subject === 'Matematika' ? 'selected' : ''}>Matematika</option>
                        <option value="Fizika" ${timetableItem?.subject === 'Fizika' ? 'selected' : ''}>Fizika</option>
                        <option value="Kimyo" ${timetableItem?.subject === 'Kimyo' ? 'selected' : ''}>Kimyo</option>
                        <option value="Biologiya" ${timetableItem?.subject === 'Biologiya' ? 'selected' : ''}>Biologiya</option>
                        <option value="Adabiyot" ${timetableItem?.subject === 'Adabiyot' ? 'selected' : ''}>Adabiyot</option>
                        <option value="Ingliz tili" ${timetableItem?.subject === 'Ingliz tili' ? 'selected' : ''}>Ingliz tili</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="timetableTeacher">O'qituvchi</label>
                    <select id="timetableTeacher" required>
                        ${Storage.get('teachers', []).map(teacher => `
                            <option value="${teacher.name}" ${timetableItem?.teacher === teacher.name ? 'selected' : ''}>
                                ${teacher.name}
                            </option>
                        `).join('')}
                    </select>
                </div>
                <button type="submit" class="btn-primary btn-block">
                    <i class="fas fa-save"></i>
                    Saqlash
                </button>
            </form>
        `;
        
        UI.openModal(modalContent);
        
        const timetableForm = document.getElementById('timetableForm');
        timetableForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveTimetable();
        });
    },

    // Save timetable
    saveTimetable() {
        const timetableId = document.getElementById('timetableId').value;
        const timetable = Storage.get('timetable', []);
        const classValue = parseInt(document.getElementById('timetableClass').value, 10);

        if (Number.isNaN(classValue) || classValue < 5 || classValue > 11) {
            UI.showToast('Sinf 5 dan 11 gacha bo\'lishi kerak!', 'error');
            return;
        }
        
        const timetableData = {
            id: timetableId ? parseInt(timetableId, 10) : Date.now(),
            class: classValue,
            day: document.getElementById('timetableDay').value,
            time: document.getElementById('timetableTime').value,
            subject: document.getElementById('timetableSubject').value,
            teacher: document.getElementById('timetableTeacher').value
        };
        
        if (timetableId) {
            const index = timetable.findIndex(item => item.id === parseInt(timetableId, 10));
            timetable[index] = timetableData;
        } else {
            timetable.push(timetableData);
        }
        
        Storage.set('timetable', timetable);
        this.renderTimetableTable();
        UI.closeModal();
        UI.showToast(timetableId ? 'Dars muvaffaqiyatli o‘zgartirildi!' : 'Yangi dars qo‘shildi!', 'success');
    },

    // Edit timetable
    editTimetable(timetableId) {
        this.showTimetableModal(timetableId);
    },

    // Delete timetable
    deleteTimetable(timetableId) {
        UI.confirm('Darsni o‘chirish', 'Bu darsni o‘chirishni xohlaysizmi? Bu amal qaytarib bo‘lmaydi.', () => {
            const timetable = Storage.get('timetable', []);
            const filteredTimetable = timetable.filter(item => item.id !== timetableId);
            Storage.set('timetable', filteredTimetable);
            this.renderTimetableTable();
            UI.showToast('Dars muvaffaqiyatli o‘chirildi!', 'success');
        });
    },

    // Initialize gallery management
    initGalleryManagement() {
        const addGalleryBtn = document.getElementById('addGalleryBtn');
        if (addGalleryBtn) {
            addGalleryBtn.addEventListener('click', () => {
                this.showGalleryModal();
            });
        }
        
        this.renderGalleryGrid();
    },

    // Render gallery grid
    renderGalleryGrid() {
        const adminGalleryGrid = document.getElementById('adminGalleryGrid');
        if (!adminGalleryGrid) return;
        
        const gallery = Storage.get('gallery', []);
        
        adminGalleryGrid.innerHTML = '';
        gallery.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.innerHTML = `
                <img src="${item.image}" alt="${item.caption}">
                <div class="gallery-overlay">
                    <span class="gallery-caption">${item.caption}</span>
                </div>
                <button class="delete-btn" onclick="Admin.deleteGalleryItem(${item.id})">
                    <i class="fas fa-times"></i>
                </button>
            `;
            adminGalleryGrid.appendChild(galleryItem);
        });
    },

    // Show gallery modal
    showGalleryModal() {
        const modalContent = `
            <h3>Yangi rasm qo'shish</h3>
            <form id="galleryForm">
                <div class="form-group">
                    <label for="galleryImage">Rasm URL</label>
                    <input type="url" id="galleryImage" required placeholder="Rasm URL">
                </div>
                <div class="form-group">
                    <label for="galleryCaption">Tavsif</label>
                    <input type="text" id="galleryCaption" required placeholder="Rasm tavsifi">
                </div>
                <div class="form-group">
                    <label for="galleryCategory">Kategoriya</label>
                    <select id="galleryCategory" required>
                        <option value="Tadbirlar">Tadbirlar</option>
                        <option value="Zallar">Zallar</option>
                        <option value="Muvaffaqiyat">Muvaffaqiyat</option>
                        <option value="Kadrlar">Kadrlar</option>
                        <option value="Darslar">Darslar</option>
                        <option value="Ustozlar">Ustozlar</option>
                    </select>
                </div>
                <button type="submit" class="btn-primary btn-block">
                    <i class="fas fa-save"></i>
                    Saqlash
                </button>
            </form>
        `;
        
        UI.openModal(modalContent);
        
        const galleryForm = document.getElementById('galleryForm');
        galleryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveGalleryItem();
        });
    },

    // Save gallery item
    saveGalleryItem() {
        const gallery = Storage.get('gallery', []);
        
        const galleryData = {
            id: Date.now(),
            image: document.getElementById('galleryImage').value,
            caption: document.getElementById('galleryCaption').value,
            category: document.getElementById('galleryCategory').value
        };
        
        gallery.push(galleryData);
        Storage.set('gallery', gallery);
        this.renderGalleryGrid();
        UI.closeModal();
        UI.showToast('Rasm muvaffaqiyatli qo‘shildi!', 'success');
        this.updateStats();
    },

    // Delete gallery item
    deleteGalleryItem(galleryId) {
        UI.confirm('Rasmni o‘chirish', 'Bu rasmni o‘chirishni xohlaysizmi? Bu amal qaytarib bo‘lmaydi.', () => {
            const gallery = Storage.get('gallery', []);
            const filteredGallery = gallery.filter(item => item.id !== galleryId);
            Storage.set('gallery', filteredGallery);
            this.renderGalleryGrid();
            UI.showToast('Rasm muvaffaqiyatli o‘chirildi!', 'success');
            this.updateStats();
        });
    },

    // Initialize users management
    initUsersManagement() {
        const addUserBtn = document.getElementById('addUserBtn');
        if (addUserBtn) {
            addUserBtn.addEventListener('click', () => {
                this.showUserModal();
            });
        }
        
        this.renderUsersTable();
    },

    // Render users table
    renderUsersTable() {
        const usersTableBody = document.getElementById('usersTableBody');
        if (!usersTableBody) return;
        
        const users = Storage.get('users', []);
        
        usersTableBody.innerHTML = '';
        users.forEach((user, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td><strong>${user.name}</strong></td>
                <td>${user.email}</td>
                <td>${user.role === 'admin' ? 'Admin' : 'O\'quvchi'}</td>
                <td class="action-buttons">
                    <button class="btn-action btn-edit" onclick="Admin.editUser(${user.id})">
                        <i class="fas fa-edit"></i>
                        Tahrirlash
                    </button>
                    <button class="btn-action btn-delete" onclick="Admin.deleteUser(${user.id})">
                        <i class="fas fa-trash"></i>
                        O'chirish
                    </button>
                </td>
            `;
            usersTableBody.appendChild(row);
        });
    },

    // Show user modal
    showUserModal(userId = null) {
        const user = userId ? Storage.get('users', []).find(item => item.id === userId) : null;
        
        const modalContent = `
            <h3>${userId ? 'Foydalanuvchini tahrirlash' : 'Yangi foydalanuvchi qo\'shish'}</h3>
            <form id="userForm">
                <input type="hidden" id="userId" value="${userId || ''}">
                <div class="form-group">
                    <label for="userName">Ism va Familiya</label>
                    <input type="text" id="userName" required value="${user?.name || ''}" placeholder="Foydalanuvchi ismi">
                </div>
                <div class="form-group">
                    <label for="userEmail">Email</label>
                    <input type="email" id="userEmail" required value="${user?.email || ''}" placeholder="Email">
                </div>
                <div class="form-group">
                    <label for="userPassword">Parol</label>
                    <input type="password" id="userPassword" ${userId ? '' : 'required'} placeholder="Parol">
                </div>
                <div class="form-group">
                    <label for="userRole">Rol</label>
                    <select id="userRole" required>
                        <option value="user" ${user?.role === 'user' ? 'selected' : ''}>O'quvchi</option>
                        <option value="admin" ${user?.role === 'admin' ? 'selected' : ''}>Admin</option>
                    </select>
                </div>
                <button type="submit" class="btn-primary btn-block">
                    <i class="fas fa-save"></i>
                    Saqlash
                </button>
            </form>
        `;
        
        UI.openModal(modalContent);
        
        const userForm = document.getElementById('userForm');
        userForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveUser();
        });
    },

    // Save user
    saveUser() {
        const userId = document.getElementById('userId').value;
        const users = Storage.get('users', []);
        
        const userData = {
            id: userId ? parseInt(userId) : Date.now(),
            name: document.getElementById('userName').value,
            email: document.getElementById('userEmail').value,
            password: document.getElementById('userPassword').value || (userId ? users.find(u => u.id === parseInt(userId)).password : '12345678'),
            role: document.getElementById('userRole').value,
            avatar: null
        };
        
        if (userId) {
            const index = users.findIndex(item => item.id === parseInt(userId));
            users[index] = userData;
        } else {
            // Check if email already exists
            const existingUser = users.find(item => item.email === userData.email);
            if (existingUser) {
                UI.showToast('Bu email allaqachon ro\'yxatdan o\'tgan!', 'error');
                return;
            }
            users.push(userData);
        }
        
        Storage.set('users', users);
        this.renderUsersTable();
        UI.closeModal();
        UI.showToast(userId ? 'Foydalanuvchi muvaffaqiyatli o‘zgartirildi!' : 'Yangi foydalanuvchi qo‘shildi!', 'success');
        this.updateStats();
    },

    // Edit user
    editUser(userId) {
        this.showUserModal(userId);
    },

    // Delete user
    deleteUser(userId) {
        UI.confirm('Foydalanuvchini o‘chirish', 'Bu foydalanuvchini o‘chirishni xohlaysizmi? Bu amal qaytarib bo‘lmaydi.', () => {
            const users = Storage.get('users', []);
            const filteredUsers = users.filter(item => item.id !== userId);
            Storage.set('users', filteredUsers);
            this.renderUsersTable();
            UI.showToast('Foydalanuvchi muvaffaqiyatli o‘chirildi!', 'success');
            this.updateStats();
        });
    },

    // Update dashboard statistics
    updateStats() {
        const totalStudents = document.getElementById('totalStudents');
        const totalTeachers = document.getElementById('totalTeachers');
        const totalNews = document.getElementById('totalNews');
        const totalGallery = document.getElementById('totalGallery');
        
        if (totalStudents) {
            totalStudents.textContent = Storage.get('users', []).filter(u => u.role === 'user').length;
        }
        
        if (totalTeachers) {
            totalTeachers.textContent = Storage.get('teachers', []).length;
        }
        
        if (totalNews) {
            totalNews.textContent = Storage.get('news', []).length;
        }
        
        if (totalGallery) {
            totalGallery.textContent = Storage.get('gallery', []).length;
        }
    }
};

