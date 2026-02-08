// Seed data module - initializes sample data

const MIN_CLASS_NUMBER = 5;
const MAX_CLASS_NUMBER = 11;

const SeedData = {
    // Initialize default data
    init() {
        // Check if data exists
        if (!Storage.get('teachers')) {
            this.seedTeachers();
        }

        if (!Storage.get('news')) {
            this.seedNews();
        }

        if (!Storage.get('gallery')) {
            this.seedGallery();
        }

        if (!Storage.get('timetable')) {
            this.seedTimetable();
        } else {
            this.ensureTimetableCoverage();
        }

        if (!Storage.get('users')) {
            this.seedUsers();
        }

        this.normalizeLegacyClassData();
    },

    // Normalize old class data to the current 5-11 policy
    normalizeLegacyClassData() {
        const users = Storage.get('users', []);
        if (Array.isArray(users) && users.length) {
            let usersChanged = false;
            const normalizedUsers = users.map(user => {
                const classNumber = parseInt(user?.classNumber, 10);
                if (!Number.isNaN(classNumber) && classNumber >= 1 && classNumber <= 4) {
                    usersChanged = true;
                    return { ...user, classNumber: MIN_CLASS_NUMBER };
                }
                return user;
            });

            if (usersChanged) {
                Storage.set('users', normalizedUsers);
            }
        }

        const currentUser = Storage.get('currentUser', null);
        if (currentUser && typeof currentUser === 'object') {
            const currentClassNumber = parseInt(currentUser.classNumber, 10);
            if (!Number.isNaN(currentClassNumber) && currentClassNumber >= 1 && currentClassNumber <= 4) {
                Storage.set('currentUser', {
                    ...currentUser,
                    classNumber: MIN_CLASS_NUMBER
                });
            }
        }

        const timetable = Storage.get('timetable', []);
        const hasOutOfPolicyClass = !Array.isArray(timetable) || timetable.some(item => {
            const classNumber = parseInt(item?.class, 10);
            return Number.isNaN(classNumber) || classNumber < MIN_CLASS_NUMBER || classNumber > MAX_CLASS_NUMBER;
        });

        if (hasOutOfPolicyClass) {
            Storage.set('timetable', this.generateTimetableData());
        }
    },

    // Seed teachers
    seedTeachers() {
        const teachers = [
            {
                id: 1,
                name: "Aliyeva Dilnura",
                subject: "Matematika",
                experience: 3,
                image: "https://picsum.photos/id/237/300/300",
                education: "Toshkent Universiteti, Matematika",
                email: "dilnura.aliyeva@schoolhub.uz",
                phone: "+998 90 123 45 67"
            },
            {
                id: 2,
                name: "Ergashev Muzaffar",
                subject: "Geometriya",
                experience: 4,
                image: "https://picsum.photos/id/238/300/300",
                education: "Toshkent Politeknika Universiteti, Fizika",
                email: "muzaffar.ergashev@schoolhub.uz",
                phone: "+998 90 123 45 68"
            },
            {
                id: 3,
                name: "Xatillova Shuxrat",
                subject: "Algebra",
                experience: 3,
                image: "https://picsum.photos/id/239/300/300",
                education: "Toshkent Kimyo Universiteti",
                email: "shuxrat.xatillova@schoolhub.uz",
                phone: "+998 90 123 45 69"
            },
            {
                id: 4,
                name: "Shoyimova Mubina",
                subject: "Biologiya",
                experience: 4,
                image: "https://picsum.photos/id/240/300/300",
                education: "Toshkent Biologiya Universiteti",
                email: "mubina.shoyimova@schoolhub.uz",
                phone: "+998 90 123 45 70"
            },
            {
                id: 5,
                name: "Abdurahmanova Nargiza",
                subject: "Adabiyot",
                experience: 3,
                image: "https://picsum.photos/id/241/300/300",
                education: "Toshkent Adabiyot va Tillar Universiteti",
                email: "nargiza.abdurahmanova@schoolhub.uz",
                phone: "+998 90 123 45 71"
            },
            {
                id: 6,
                name: "Shodiyeva Zulfiya",
                subject: "Ingliz tili",
                experience: 4,
                image: "https://picsum.photos/id/242/300/300",
                education: "Toshkent Xorijiy Tillar Universiteti",
                email: "zulfiya.shodiyeva@schoolhub.uz",
                phone: "+998 90 123 45 72"
            },
            {
                id: 7,
                name: "Davronova Muborak",
                subject: "Informatika",
                experience: 3,
                image: "https://picsum.photos/id/243/300/300",
                education: "Toshkent Informatika Universiteti",
                email: "muborak.davronova@schoolhub.uz",
                phone: "+998 90 123 45 73"
            },
            {
                id: 8,
                name: "Ikandarova Nilufar",
                subject: "Fizika",
                experience: 4,
                image: "https://picsum.photos/id/244/300/300",
                education: "Toshkent Fizika Universiteti",
                email: "nilufar.ikandarova@schoolhub.uz",
                phone: "+998 90 123 45 74"
            }
        ];

        Storage.set('teachers', teachers);
    },

    // Seed news
    seedNews() {
        const news = [
            {
                id: 1,
                title: "Yangi o‘quv yili boshlanish tadbiri",
                excerpt: "Maktabimizda 2024–2025 o‘quv yili boshlanish tadbiri bo‘lib o‘tdi. Barcha o‘quvchilar va o‘qituvchilar qatnashdilar.",
                content: "Maktabimizda 2024–2025 o‘quv yili boshlanish tadbiri bo‘lib o‘tdi. Barcha o‘quvchilar va o‘qituvchilar qatnashdilar. Tadbirda direktorning tabrigi, kutubxonaga keltirilgan yangi kitoblar hamda maktab hayotida faol bo‘lgan o‘quvchilarga sovg‘alar taqdim etildi. Shuningdek, yangi o‘quv xonalari va laboratoriyalar bilan tanishtirish uchun ekskursiyalar tashkil etildi.",
                image: "https://picsum.photos/id/1018/800/400",
                date: "2024-09-01",
                category: "Tadbirlar",
                author: "Admin"
            },
            {
                id: 2,
                title: "Yangi informatika laboratoriyasi ochildi",
                excerpt: "Maktabimizda yangi informatika laboratoriyasi ochildi. Laboratoriya zamonaviy kompyuterlar va texnikalar bilan jihozlangan.",
                content: "Maktabimizda yangi informatika laboratoriyasi ochildi. Laboratoriya zamonaviy kompyuterlar va texnikalar bilan jihozlangan. O‘quvchilarimiz ushbu laboratoriya orqali zamonaviy texnologiyalarni o‘rganishlari va amaliy mashg‘ulotlarni o‘tkazishlari mumkin bo‘ladi.",
                image: "https://picsum.photos/id/1025/800/400",
                date: "2024-08-15",
                category: "Yangiliklar",
                author: "Admin"
            },
            {
                id: 3,
                title: "Matematika olimpiadasida muvaffaqiyat",
                excerpt: "Maktabimiz o‘quvchilari respublika darajasidagi matematika olimpiadasida yuqori natijalarga erishdilar.",
                content: "Maktabimiz o‘quvchilari respublika darajasidagi matematika olimpiadasida yuqori natijalarga erishdilar. 9-sinf o‘quvchisi Ahrorov Alisher 1-o‘rinni, 10-sinf o‘quvchisi G‘ulomov Sardor 2-o‘rinni qo‘lga kiritdi. Ularning muvaffaqiyati maktabimiz va ustozlarimiz uchun faxrli yutuq hisoblanadi.",
                image: "https://picsum.photos/id/1074/800/400",
                date: "2024-07-20",
                category: "Muvaffaqiyat",
                author: "Admin"
            },
            {
                id: 4,
                title: "Bahor bayrami tadbiri",
                excerpt: "Maktabimizda bahor bayrami munosabati bilan tadbir bo‘lib o‘tdi. O‘quvchilarimiz ijodiy ishlari va konsertlari bilan bayramga fayz bag‘ishladilar.",
                content: "Maktabimizda bahor bayrami munosabati bilan tadbir bo‘lib o‘tdi. O‘quvchilarimiz ijodiy chiqishlari va konsertlari bilan bayramga fayz bag‘ishladilar. Tadbirda xor, qo‘shiq, raqs hamda teatrlashtirilgan sahna ko‘rinishlari namoyish etildi. O‘quvchilar va o‘qituvchilar birgalikda bayramni nishonladilar.",
                image: "https://picsum.photos/id/1061/800/400",
                date: "2024-03-20",
                category: "Tadbirlar",
                author: "Admin"
            },
            {
                id: 5,
                title: "Yangi o‘qituvchilar jamoamizga xush kelibsiz!",
                excerpt: "Maktabimiz jamoasiga 5 nafar yangi o‘qituvchi qo‘shildi. Ularni ishga qabul qilish jarayoni yakunlandi.",
                content: "Maktabimiz jamoasiga 5 nafar yangi o‘qituvchi qo‘shildi. Ularni ishga qabul qilish jarayoni yakunlandi. Yangi o‘qituvchilar tajribali va professional mutaxassislar bo‘lib, o‘z sohalarida yuqori malakaga ega. Ularning jamoaga qo‘shilishi o‘quv jarayonining sifatini oshirishga xizmat qiladi.",
                image: "https://picsum.photos/id/1027/800/400",
                date: "2024-02-10",
                category: "Yangiliklar",
                author: "Admin"
            }
        ];

        Storage.set('news', news);
    },

    // Seed gallery
    seedGallery() {
        const gallery = [
            {
                id: 1,
                image: "https://picsum.photos/id/1018/400/300",
                caption: "Yangi o‘quv yili boshlanish tadbiri",
                category: "Tadbirlar"
            },
            {
                id: 2,
                image: "https://picsum.photos/id/1025/400/300",
                caption: "Informatika laboratoriyasi",
                category: "Zallar"
            },
            {
                id: 3,
                image: "https://picsum.photos/id/1074/400/300",
                caption: "Matematika olimpiadasida muvaffaqiyat",
                category: "Muvaffaqiyat"
            },
            {
                id: 4,
                image: "https://picsum.photos/id/1061/400/300",
                caption: "Bahor bayrami tadbiri",
                category: "Tadbirlar"
            },
            {
                id: 5,
                image: "https://picsum.photos/id/1027/400/300",
                caption: "Yangi o‘qituvchilar jamoasi",
                category: "Kadrlar"
            },
            {
                id: 6,
                image: "https://picsum.photos/id/1071/400/300",
                caption: "Fizika laboratoriyasida amaliy mashg‘ulot",
                category: "Ustozlar"
            },
            {
                id: 7,
                image: "https://picsum.photos/id/1080/400/300",
                caption: "Kutubxonaning yangi kitoblari",
                category: "Zallar"
            },
            {
                id: 8,
                image: "https://picsum.photos/id/1040/400/300",
                caption: "Ingliz tili mashg‘ulotlari",
                category: "Darslar"
            }
        ];

        Storage.set('gallery', gallery);
    },

    // Ensure timetable includes all classes (5-11) and starts at 08:30
    ensureTimetableCoverage() {
        const timetable = Storage.get('timetable', []);
        const fullTimetable = this.generateTimetableData();
        const days = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma'];

        const hasFullCoverage = Array.isArray(timetable) &&
            Array.from(
                { length: MAX_CLASS_NUMBER - MIN_CLASS_NUMBER + 1 },
                (_, idx) => idx + MIN_CLASS_NUMBER
            ).every(classNumber =>
                days.every(day =>
                    timetable.some(item =>
                        parseInt(item.class, 10) === classNumber &&
                        item.day === day &&
                        item.time === '08:30-09:15'
                    )
                )
            );

        if (!hasFullCoverage || timetable.length < fullTimetable.length) {
            Storage.set('timetable', fullTimetable);
        }
    },

    // Build default timetable for all classes (5-11)
    generateTimetableData() {
        const days = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma'];
        const times = [
            '08:30-09:15',
            '09:20-10:05',
            '10:10-10:55',
            '11:00-11:45',
            '11:50-12:35',
            '12:55-13:40',
            '13:45-14:30'
        ];

        const teacherBySubject = {
            'Kelajak soati': 'Sinf rahbari',
            'Ona tili': 'Abdurahmanova Nargiza',
            'Adabiyot': 'Abdurahmanova Nargiza',
            'Matematika': 'Aliyeva Dilnura',
            'Algebra': 'Xatillova Shuxrat',
            'Geometriya': 'Ergashev Muzaffar',
            'Fizika': 'Ikandarova Nilufar',
            'Kimyo': 'Ikandarova Nilufar',
            'Biologiya': 'Shoyimova Mubina',
            'Ingliz tili': 'Shodiyeva Zulfiya',
            'Informatika': 'Davronova Muborak',
            'Jismoniy tarbiya': 'Abdurahmanova Nargiza',
            'Tarix': 'Abdurahmanova Nargiza',
            'Geografiya': 'Ergashev Muzaffar',
            'Rus tili': 'Shodiyeva Zulfiya'
        };

        const templates = {
            middle: ['Algebra', 'Geometriya', 'Ingliz tili', 'Fizika', 'Biologiya', 'Informatika', 'Adabiyot'],
            upper: ['Algebra', 'Geometriya', 'Fizika', 'Kimyo', 'Ingliz tili', 'Informatika', 'Adabiyot']
        };

        const timetable = [];
        let id = 1;

        for (let classNumber = MIN_CLASS_NUMBER; classNumber <= MAX_CLASS_NUMBER; classNumber++) {
            const classTemplate = classNumber <= 9
                ? templates.middle
                : templates.upper;

            days.forEach((day, dayIndex) => {
                times.forEach((time, slotIndex) => {
                    let subject = classTemplate[(slotIndex + dayIndex) % classTemplate.length];

                    if (dayIndex === 0 && slotIndex === 0) {
                        subject = 'Kelajak soati';
                    }

                    timetable.push({
                        id: id++,
                        class: classNumber,
                        day,
                        time,
                        subject,
                        teacher: teacherBySubject[subject] || 'Fan o\'qituvchisi'
                    });
                });
            });
        }

        return timetable;
    },

    // Seed timetable
    seedTimetable() {
        Storage.set('timetable', this.generateTimetableData());
    },

    // Seed users
    seedUsers() {
        const users = [
            {
                id: 1,
                name: "Admin User",
                email: "admin@schoolhub.uz",
                password: "Admin123!",
                role: "admin",
                avatar: null
            }
        ];

        Storage.set('users', users);
    }
};
