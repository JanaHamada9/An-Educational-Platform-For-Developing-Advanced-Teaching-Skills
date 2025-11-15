document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;
    let isLoggedIn = false;

    // عناصر DOM - نجمعها كلها في كائن واحد
    const elements = {
        homeLink: document.getElementById('home-link'),
        coursesLink: document.getElementById('courses-link'),
        aboutLink: document.getElementById('about-link'),
        authLink: document.getElementById('auth-link'),
        themeToggle: document.getElementById('theme-toggle'),
        menu: document.getElementById('menu'),
        navLinks: document.querySelector('.nav-links'),
        viewCoursesBtn: document.getElementById('view-courses-btn'),
        loginTab: document.getElementById('login-tab'),
        recoverTab: document.getElementById('recover-tab'),
        loginForm: document.getElementById('login-form'),
        recoverForm: document.getElementById('recover-form'),
        loginBtn: document.getElementById('login-btn'),
        recoverBtn: document.getElementById('recover-btn'),
        switchToRecover: document.getElementById('switch-to-recover'),
        switchToLogin: document.getElementById('switch-to-login'),
        successMessage: document.getElementById('success-message')
    };

    // ========== نظام الثيم ==========
    function initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);
        
        if (elements.themeToggle) {
            elements.themeToggle.addEventListener('click', function() {
                const currentTheme = body.getAttribute('data-theme') || 'light';
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                setTheme(newTheme);
            });
        }
    }

    function setTheme(theme) {
        body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        if (elements.themeToggle) {
            const themeIcon = elements.themeToggle.querySelector('i');
            if (themeIcon) {
                themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
    }

    // ========== القائمة المتنقلة ==========
    function initMobileMenu() {
        if (!elements.menu || !elements.navLinks) return;

        elements.menu.addEventListener('click', function() {
            this.classList.toggle('active');
            elements.navLinks.classList.toggle('active');
        });

        // إغلاق القائمة عند النقر على رابط
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => closeMobileMenu());
        });
    }

    function closeMobileMenu() {
        if (elements.menu && elements.navLinks) {
            elements.menu.classList.remove('active');
            elements.navLinks.classList.remove('active');
        }
    }

    // ========== نظام إدارة الصفحات ==========
    function initPageManagement() {
        const pages = {
            'home': document.getElementById('home-page'),
            'about': document.getElementById('about-page')
        };

        function hideAllPages() {
            Object.values(pages).forEach(page => {
                if (page) {
                    page.classList.remove('active');
                    page.style.display = 'none';
                }
            });
        }

        function updateActiveNav(pageName) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });

            const activeLinkMap = {
                'home': elements.homeLink,
                'about': elements.aboutLink
            };

            if (activeLinkMap[pageName]) {
                activeLinkMap[pageName].classList.add('active');
            }
        }

        // جعل الدالة global
        window.showPage = function(pageName) {
            console.log('جاري إظهار الصفحة:', pageName);
            
            hideAllPages();
            closeMobileMenu();

            if (pages[pageName]) {
                pages[pageName].style.display = 'block';
                pages[pageName].classList.add('active');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }

            updateActiveNav(pageName);
        };

        // إعداد event listeners للروابط
        function setupNavigationEvents() {
            function addNavListener(element, handler) {
                if (element) {
                    element.addEventListener('click', handler);
                }
            }

            addNavListener(elements.homeLink, (e) => {
                e.preventDefault();
                if (window.location.pathname.includes('courses.html') || window.location.pathname.includes('index.html')) {
                    window.location.href = 'index.html';
                } else {
                    showPage('home');
                }
            });

            addNavListener(elements.aboutLink, (e) => {
                e.preventDefault();
                if (window.location.pathname.includes('courses.html') || window.location.pathname.includes('index.html')) {
                    localStorage.setItem('targetPage', 'about');
                    window.location.href = '#about-page';
                } else {
                    showPage('about');
                }
            });

            addNavListener(elements.coursesLink, (e) => {
                e.preventDefault();
                window.location.href = 'courses.html';
            });

            addNavListener(elements.authLink, (e) => {
                e.preventDefault();
                if (isLoggedIn) {
                    logout();
                } else {
                    window.location.href = 'login.html';
                }
            });

            addNavListener(elements.viewCoursesBtn, (e) => {
                e.preventDefault();
                window.location.href = 'courses.html';
            });
        }

        setupNavigationEvents();

        const targetPage = localStorage.getItem('targetPage');
        if (targetPage && pages[targetPage]) {
            showPage(targetPage);
            localStorage.removeItem('targetPage');
        } else {
            hideAllPages();
            if (pages.home) {
                pages.home.style.display = 'block';
                pages.home.classList.add('active');
            }
        }
    }

if (window.location.pathname.includes('login.html')) {
    if (elements.homeLink) elements.homeLink.href = "index.html";
    if (elements.coursesLink) elements.coursesLink.href = "courses.html";
    if (elements.aboutLink) elements.aboutLink.href = "index.html#about-page";
}
    // ========== نظام المصادقة ==========
    function initAuth() {
        if (!elements.authLink) return;

        // دوال المصادقة
        const authFunctions = {
            login: function() {
                const email = document.getElementById('login-email');
                const password = document.getElementById('login-password');
                
                if (!email || !password || !email.value || !password.value) {
                    alert('الرجاء إدخال البريد الإلكتروني وكلمة المرور');
                    return;
                }
                
                // محاكاة تسجيل الدخول
                isLoggedIn = true;
                
                // إذا كنا في صفحة اللوجن المنفصلة، نعود للصفحة الرئيسية
                if (window.location.pathname.includes('login.html')) {
                    window.location.href = 'index.html';
                } else {
                    elements.authLink.textContent = 'Logout';
                    showPage('home');
                }
                
                alert('تم تسجيل الدخول بنجاح!');
            },

            recoverAccount: function() {
                const email = document.getElementById('recover-email');
                
                if (!email || !email.value) {
                    alert('الرجاء إدخال البريد الإلكتروني');
                    return;
                }
                
                if (elements.successMessage) {
                    elements.successMessage.style.display = 'block';
                    setTimeout(() => {
                        switchAuthTab('login');
                        elements.successMessage.style.display = 'none';
                    }, 3000);
                }
            },

            logout: function() {
                // مسح الحقول
                ['login-email', 'login-password', 'recover-email'].forEach(id => {
                    const field = document.getElementById(id);
                    if (field) field.value = '';
                });
                
                elements.authLink.textContent = 'Login';
                isLoggedIn = false;
                alert('تم تسجيل الخروج بنجاح!');
            }
        };

        // دالة مساعدة لتبديل تبويبات المصادقة
        function switchAuthTab(tab) {
            const isLogin = tab === 'login';
            
            [elements.loginTab, elements.recoverTab].forEach((el, index) => {
                if (el) el.classList.toggle('active', index === (isLogin ? 0 : 1));
            });
            
            [elements.loginForm, elements.recoverForm].forEach((el, index) => {
                if (el) el.classList.toggle('active', index === (isLogin ? 0 : 1));
            });
            
            if (elements.successMessage) {
                elements.successMessage.style.display = 'none';
            }
        }

        // إعداد event listeners للمصادقة
        function setupAuthEvents() {
            // دالة مساعدة مختصرة
            function addAuthListener(element, handler) {
                if (element) element.addEventListener('click', handler);
            }

            addAuthListener(elements.loginBtn, authFunctions.login);
            addAuthListener(elements.recoverBtn, authFunctions.recoverAccount);
            addAuthListener(elements.switchToRecover, (e) => {
                e.preventDefault();
                switchAuthTab('recover');
            });
            addAuthListener(elements.switchToLogin, (e) => {
                e.preventDefault();
                switchAuthTab('login');
            });
            addAuthListener(elements.loginTab, (e) => {
                e.preventDefault();
                switchAuthTab('login');
            });
            addAuthListener(elements.recoverTab, (e) => {
                e.preventDefault();
                switchAuthTab('recover');
            });
        }

        setupAuthEvents();
        window.logout = authFunctions.logout;
    }

    // ========== نظام الكورسات ==========
    function initCoursesSystem() {
        if (!document.getElementById('courses-page')) return;

        // تحديث الروابط للصفحة الحالية
        if (elements.coursesLink) elements.coursesLink.classList.add('active');
        if (elements.homeLink) elements.homeLink.href = "index.html";
        if (elements.aboutLink) elements.aboutLink.href = "index.html#about-page";
        if (elements.authLink) elements.authLink.href = "login.html";

        const courseSections = document.querySelectorAll('.Course-section');
        const viewContentBtns = document.querySelectorAll('.view-content-btn');
        const backBtns = document.querySelectorAll('.back-btn');

        // إخفاء جميع أقسام الكورسات
        function hideAllCourseSections() {
            courseSections.forEach(section => {
                section.style.display = 'none';
            });
        }

        // أزرار عرض محتوى الكورس
        viewContentBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const courseId = this.getAttribute('data-course');
                hideAllCourseSections();
                
                const targetCourse = document.getElementById(`Course-section-${courseId}`);
                if (targetCourse) {
                    targetCourse.style.display = 'block';
                    targetCourse.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // أزرار العودة
        backBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                hideAllCourseSections();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        // نظام الأكورديون
        document.querySelectorAll('.module-header').forEach(header => {
            header.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const content = this.nextElementSibling;
                const isNested = this.closest('.nested-module');
                
                if (content.classList.contains('show')) {
                    content.classList.remove('show');
                    this.classList.remove('active');
                } else {
                    if (!isNested) {
                        // إغلاق الأكورديونات المفتوحة الأخرى في نفس المستوى
                        const parent = this.closest('.course-modules') || this.closest('.module-content-inner');
                        if (parent) {
                            parent.querySelectorAll('.module-content.show').forEach(openContent => {
                                if (openContent !== content) {
                                    openContent.classList.remove('show');
                                    openContent.previousElementSibling.classList.remove('active');
                                }
                            });
                        }
                    }
                    
                    content.classList.add('show');
                    this.classList.add('active');
                }
            });
        });

        // إخفاء الأقسام في البداية
        hideAllCourseSections();
    }

    // ========== التهيئة الرئيسية ==========
    function initApp() {
        try {
            // تهيئة الأنظمة الأساسية
            initTheme();
            initMobileMenu();
            initAuth();
            
            // إذا كنا في الصفحة الرئيسية، نبدأ نظام الصفحات
            if (!window.location.pathname.includes('login.html') && !window.location.pathname.includes('courses.html')) {
                initPageManagement();
            }
            
            initCoursesSystem();
            
        } catch (error) {
        }
    }

    // بدء التشغيل
    initApp();
});
