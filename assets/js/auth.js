// Authentication module

const Auth = {
    // Current user key in localStorage
    CURRENT_USER_KEY: 'currentUser',
    USERS_KEY: 'users',

    // Initialize authentication
    init() {
        // Check if users data exists
        if (!Storage.get(this.USERS_KEY)) {
            Storage.set(this.USERS_KEY, []);
        }
    },

    // Register new user
    register(name, email, password, additionalData = {}) {
        const users = Storage.get(this.USERS_KEY, []);
        const normalizedEmail = (email || '').trim().toLowerCase();
        const normalizedName = (name || '').trim();
        
        if (!normalizedName || !normalizedEmail || !password) {
            return false;
        }
        
        // Check if email already exists
        const existingUser = users.find(user =>
            (user.email || '').trim().toLowerCase() === normalizedEmail
        );
        if (existingUser) {
            return false;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name: normalizedName,
            email: normalizedEmail,
            password,
            role: additionalData.role || 'user',
            userType: additionalData.userType || 'student',
            classNumber: additionalData.classNumber || null,
            phone: additionalData.phone || '',
            birthdate: additionalData.birthdate || '',
            address: additionalData.address || '',
            avatar: additionalData.avatar || null
        };

        users.push(newUser);
        Storage.set(this.USERS_KEY, users);
        
        return true;
    },

    // Login user
    login(email, password) {
        const users = Storage.get(this.USERS_KEY, []);
        const normalizedEmail = (email || '').trim().toLowerCase();
        
        const user = users.find(user =>
            (user.email || '').trim().toLowerCase() === normalizedEmail &&
            user.password === password
        );
        
        if (user) {
            Storage.set(this.CURRENT_USER_KEY, user);
            return user;
        }
        
        return null;
    },

    // Logout user
    logout() {
        Storage.remove(this.CURRENT_USER_KEY);
    },

    // Get current user
    getCurrentUser() {
        return Storage.get(this.CURRENT_USER_KEY, null);
    },

    // Check if user is authenticated
    isAuthenticated() {
        return !!this.getCurrentUser();
    },

    // Check if user is admin
    isAdmin() {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    },

    // Update user profile
    updateProfile(userId, data) {
        const users = Storage.get(this.USERS_KEY, []);
        const userIndex = users.findIndex(user => user.id === userId);
        
        if (userIndex !== -1) {
            const updates = { ...data };
            if (typeof updates.email === 'string') {
                const normalizedEmail = updates.email.trim().toLowerCase();
                const duplicate = users.find(user =>
                    user.id !== userId &&
                    (user.email || '').trim().toLowerCase() === normalizedEmail
                );

                if (duplicate) {
                    return false;
                }

                updates.email = normalizedEmail;
            }

            users[userIndex] = { ...users[userIndex], ...updates };
            Storage.set(this.USERS_KEY, users);
            
            // Update current user if needed
            const currentUser = this.getCurrentUser();
            if (currentUser && currentUser.id === userId) {
                Storage.set(this.CURRENT_USER_KEY, users[userIndex]);
            }
            
            return true;
        }
        
        return false;
    },

    // Change password
    changePassword(userId, oldPassword, newPassword) {
        const users = Storage.get(this.USERS_KEY, []);
        const userIndex = users.findIndex(user => user.id === userId);
        
        if (userIndex !== -1 && users[userIndex].password === oldPassword) {
            users[userIndex].password = newPassword;
            Storage.set(this.USERS_KEY, users);
            
            // Update current user if needed
            const currentUser = this.getCurrentUser();
            if (currentUser && currentUser.id === userId) {
                currentUser.password = newPassword;
                Storage.set(this.CURRENT_USER_KEY, currentUser);
            }
            
            return true;
        }
        
        return false;
    },

    // Get all users (admin only)
    getAllUsers() {
        if (!this.isAdmin()) {
            return [];
        }
        
        return Storage.get(this.USERS_KEY, []);
    },

    // Delete user (admin only)
    deleteUser(userId) {
        if (!this.isAdmin()) {
            return false;
        }
        
        let users = Storage.get(this.USERS_KEY, []);
        users = users.filter(user => user.id !== userId);
        Storage.set(this.USERS_KEY, users);
        
        return true;
    }
};
