/* ============================================
   PORTFOLIO - USUF GOMAA
   Professional JavaScript
   ============================================ */

// ========== WAIT FOR DOM ==========
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    // initCursor(); ← محذوف
    initNavbar();
    initTheme();
    initLanguage();
    initTypingEffect();
    initTechBackground();
    initCodeRain();
    initScrollAnimations();
    initScrollProgress();
    initBackToTop();
    initTestimonialsSlider();
    initModals();
    initContactForm();
    initCurrentYear();
});

// ========== LOADER ==========
function initLoader() {
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 2200);
    });
    // Fallback
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 4000);
}


// ========== NAVBAR ==========
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// ========== THEME ==========
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// ========== LANGUAGE ==========

// ========== LANGUAGE ==========
function initLanguage() {
    const langToggle = document.getElementById('langToggle');
    const langText = document.getElementById('langText');
    const html = document.documentElement;

    const savedLang = localStorage.getItem('lang') || 'en';
    setLanguage(savedLang);

    langToggle.addEventListener('click', () => {
        const currentLang = html.getAttribute('lang');
        const newLang = currentLang === 'en' ? 'ar' : 'en';
        setLanguage(newLang);
        localStorage.setItem('lang', newLang);

        // ✅ أعد تشغيل الـ Typing Effect
        restartTyping();
        updateExperienceSection();
    });

    function setLanguage(lang) {
        html.setAttribute('lang', lang);
        html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        langText.textContent = lang === 'en' ? 'AR' : 'EN';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
    }
}

// ========== TRANSLATIONS ==========
const translations = {
    en: {
        // ========== كل الترجمات القديمة تفضل زي ما هي ==========
        // ... (الكود القديم)

        // ========== EDUCATION - NEW ==========
        edu_tag: 'My Academic Journey',
        edu_title: 'Education',
        edu_highlights: 'Key Highlights',
        edu_badge_certified: 'Certified',
        edu_badge_excellent: 'Excellent',

        // Education 1: Faculty of Engineering
        edu_1_date: '2021 - 2026',
        edu_1_title: 'Faculty of Engineering',
        edu_1_inst: 'Mansoura University',
        edu_1_desc: 'Mechatronics Engineering',
        edu_1_ach_1: 'Graduation Project: (Smart AI & IoT Aquaponic System) — Excellent',
        edu_1_badge_1: 'Excellent',

        // Education 2: Secondary
        edu_2_date: '2021',
        edu_2_title: 'General Secondary Education',
        edu_2_inst: 'Hamza Bin Abdulmotalab Secondary School',
        edu_2_ach_1: 'Recognized as a UAE high school national topper, honored with the UAE Golden Visa in recognition of academic excellence.',
        edu_2_badge_1: 'Golden Visa',

        // Education 3: DEPI
        edu_3_date: 'Jun 2025 - Dec 2025',
        edu_3_title: 'DEPI - React Development',
        edu_3_inst: 'Digital Egypt Pioneers Initiative',
        edu_3_ach_1: 'Successfully generated \$300+ in revenue during the freelancing phase of the initiative.',
        edu_3_ach_2: 'Developed a Full-Stack E-commerce platform that was awarded Best Project at Harvest Company.',
        edu_3_badge_1: '5+ Projects',

        // Education 4: NTI
        edu_4_date: 'Jul 2025 - Aug 2025',
        edu_4_title: 'NTI - Artificial Intelligence',
        edu_4_inst: 'National Telecommunication Institute',
        edu_4_desc: 'HCIA-AI',
        edu_4_ach_1: 'Ranked among the top trainees and officially nominated for the Huawei International Certification Exam.',
        edu_4_ach_2: 'Engineered a premier Computer Vision Classification project with custom end-to-end data collection and model development.',
        edu_4_badge_1: 'AI Specialist',

        // Education 5: ITI
        edu_5_date: 'Aug 2023 - Sep 2023',
        edu_5_title: 'ITI - Embedded Systems',
        edu_5_inst: 'Information Technology Institute',
        edu_5_ach_1: 'Engineered a Smart Security Safe system from scratch, including developing all its low-level peripheral drivers.',
        edu_5_badge_1: 'Embedded Dev',

        // Navigation
        nav_home: 'Home',
        nav_about: 'About',
        nav_education: 'Education',
        nav_skills: 'Skills',
        nav_experience: 'Experience',
        nav_services: 'Services',
        nav_projects: 'Projects',
        nav_achievements: 'Achievements',
        nav_testimonials: 'Testimonials',
        nav_contact: 'Contact',

        // Hero
        hero_greeting: "Hello, I'm",
        hero_prefix: "I'm    ",
        hero_quote: "I don't just write code — I engineer intelligent experiences where creativity meets artificial intelligence.",
        hero_cta_contact: 'Get In Touch',
        hero_cta_work: 'View My Work',
        hero_badge: 'Available for work',
        hero_scroll: 'Scroll Down',

        // About
        about_tag: 'Get To Know Me',
        about_title: 'Story Behind Me',
        about_subtitle: 'Software Engineer & AI Enthusiast',
        about_text: 'Automating Execution.. Empowering Strategy. My programming journey began alongside my Mechatronics engineering path, where I mastered bridging the gap between hardware and software to engineer efficiency. Driven by academic excellence—which earned me the UAE Golden Visa as a national high school topper—I expanded my reach to collaborate with the Egyptian Ministry of Communications and major clients across the GCC. I’ve seen how "operational drain" stifles growth; thus, as a freelancer, I leverage AI Workflows and n8n automation to transform your manual burdens into intelligent, autonomous systems—ensuring every solution is rooted in profitability and tailored to your identity.',
        // about_text_2: 'Add more details about your experience, interests, and goals.',
        about_location: 'Egypt',
        about_degree: 'Engineering Student',
        about_exp: 'Years Experience',
        about_resume: 'Download CV',

        // Education
        // ========== EDUCATION - NEW ==========
        edu_tag: 'My Academic Journey',
        edu_title: 'Education',
        edu_highlights: 'Key Highlights',
        edu_badge_certified: 'Certified',
        edu_badge_excellent: 'Excellent',

        // Education 1: Faculty of Engineering
        edu_1_date: '2021 - 2026',
        edu_1_title: 'Faculty of Engineering',
        edu_1_inst: 'Mansoura University',
        edu_1_desc: 'Mechatronics Engineering',
        edu_1_ach_1: 'Graduation Project: (Smart AI & IoT Aquaponic System) — Excellent',
        edu_1_badge_1: 'Excellent',

        // Education 2: Secondary
        edu_2_date: '2021',
        edu_2_title: 'General Secondary Education',
        edu_2_inst: 'Hamza Bin Abdulmotalab Secondary School',
        edu_2_ach_1: 'Recognized as a UAE high school national topper, honored with the UAE Golden Visa in recognition of academic excellence.',
        edu_2_badge_1: 'Golden Visa',

        // Education 3: DEPI
        edu_3_date: 'Jun 2025 - Dec 2025',
        edu_3_title: 'DEPI - React Development',
        edu_3_inst: 'Digital Egypt Pioneers Initiative',
        edu_3_ach_1: 'Successfully generated \$300+ in revenue during the freelancing phase of the initiative.',
        edu_3_ach_2: 'Developed a Full-Stack E-commerce platform that was awarded Best Project at Harvest Company.',
        edu_3_badge_1: '5+ Projects',

        // Education 4: NTI
        edu_4_date: 'Jul 2025 - Aug 2025',
        edu_4_title: 'NTI - Artificial Intelligence',
        edu_4_inst: 'National Telecommunication Institute',
        edu_4_desc: 'HCIA-AI',
        edu_4_ach_1: 'Ranked among the top trainees and officially nominated for the Huawei International Certification Exam.',
        edu_4_ach_2: 'Engineered a premier Computer Vision Classification project with custom end-to-end data collection and model development.',
        edu_4_badge_1: 'AI Specialist',

        // Education 5: ITI
        edu_5_date: 'Aug 2023 - Sep 2023',
        edu_5_title: 'ITI - Embedded Systems',
        edu_5_inst: 'Information Technology Institute',
        edu_5_ach_1: 'Engineered a Smart Security Safe system from scratch, including developing all its low-level peripheral drivers.',
        edu_5_badge_1: 'Embedded Dev',

        // Skills
        skills_tag: 'What I Work With',
        skills_title: 'Skills & Technologies',
        skills_cat_lang: 'Programming Languages',
        skills_cat_web: 'Web Development',
        skills_cat_ai: 'AI & Machine Learning',
        skills_cat_tools: 'Tools & Embedded',

        // Experience
        exp_tag: "Where I've Worked",
        exp_title: 'Work Experience',
        exp_details: 'View Details',
        exp_1_title: 'Freelancing Instructor',
        exp_1_company: 'Ministry of Communications and Information Technology',
        exp_1_date: 'Dec 2025 - Present',
        exp_1_brief: 'Leading the educational delivery for 5 freelance student groups within the DEPI initiative.',
        exp_2_title: 'Educational Content Developer',
        exp_2_company: 'Eduverse',
        exp_2_date: 'Dec 2025 – Jan 2026',
        exp_2_brief: 'Delivered recorded programming tutorials for children, simplifying coding logic through engaging explanations.',
        exp_3_title: 'Coding & AI Instructor',
        exp_3_company: 'Brainy n Bright',
        exp_3_date: 'July 2023 – Sept 2023',
        exp_3_brief: 'Taught Python programming, ML basics, Arduino and coding to young learners.',
        exp_4_title: 'Software Head',
        exp_4_company: 'Luminous (MU Student Activity)',
        exp_4_date: '2023 - 2024',
        exp_4_brief: 'Leading the Software Committee (+80 students) and managing 3 technical sub-teams.',

        // Services
        services_tag: 'What I Offer',
        services_title: 'Offered Services',
        svc_1_title: 'Teaching & Tutoring',
        svc_1_desc: 'Professional teaching sessions in programming, AI, and software development fundamentals.',
        svc_2_title: 'Landing Pages',
        svc_2_desc: 'High-converting, responsive landing pages with modern design and smooth animations.',
        svc_3_title: 'Portfolio Websites',
        svc_3_desc: 'Professional portfolio websites that showcase your work and make a lasting impression.',
        svc_4_title: 'Machine Learning',
        svc_4_desc: 'Custom ML models for prediction, classification, and data-driven decision making.',
        svc_5_title: 'RAG Systems',
        svc_5_desc: 'Retrieval-Augmented Generation systems for intelligent document processing and Q&A.',
        svc_6_title: 'AI Automation',
        svc_6_desc: 'Intelligent automation systems that streamline workflows and boost productivity.',
        svc_7_title: 'Learning & Development',
        svc_7_desc: 'Comprehensive learning programs and development resources for tech education.',

        // Projects
        proj_tag: 'My Recent Work',
        proj_title: 'Projects',
        proj_demo: 'Live Demo',
        proj_code: 'Source Code',
        proj_1_title: 'Landing Page',
        proj_1_cat: 'Islamic Book Store',
        proj_2_title: 'Smart Aquaponic System',
        proj_2_cat: 'AI & IOT & web',
        proj_3_title: 'Hand Gesture Recognition System',
        proj_3_cat: 'AI [CV & DL]',
        proj_4_title: 'RAG SYS for aquaponic System',
        proj_4_cat: 'AI[NLP]',

        // Achievements
        ach_tag: 'Milestones',
        ach_title: 'Achievements',
        ach_1_title: 'Third place in YLF Finals',
        ach_1_desc: 'Honored to present our ROV project to the Minister during the YLF Competition finals. We focused on solving complex industrial challenges through innovative engineering, and I’m proud to announce we secured 3rd Place nationwide!',
        ach_1_date: '09-2024',
        ach_2_title: 'Finals Rally',
        ach_2_desc: 'Thrilled to be a National Finalist in the RALLY Entrepreneurship Competition, ranking among the Top 15 projects across Egypt. Our Smart Aquaponic System was also recognized as one of the Top 6 projects in our governorate.',
        ach_2_date: '01-2026',
        ach_3_title: 'Team Leader Luminous',
        ach_3_desc: 'Promoted to Team Leader of Luminous following a successful tenure as Software Head. Over one year, I directed a full-scale restructuring, managed 80+ members, and launched new committees.',
        ach_3_date: '10-2025',
        ach_4_title: 'Best Hardware Circuit IEEE',
        ach_4_desc: 'Awarded "Best Hardware Circuit" at the IEEE FFC Robotics Competition. This recognition was achieved for designing a high-performance circuit and ensuring seamless software-hardware integration.',
        ach_4_date: '04-2023',

        // Testimonials
        test_tag: 'What People Say',
        test_title: 'Testimonials',
        test_1_author: 'ALi',
        test_1_role: 'IOT Project Freelance',
        test_2_author: 'Kirellos Emad Samir',
        test_2_role: 'EX embedded engineer',
        test_3_author: 'End Freelance Track',
        test_3_role: 'All Fedbacks + comments',
        test_4_author: 'DR.Amal',
        test_4_role: 'Doctor at Imam Mohammed Bin Saud University',
        test_5_author: 'DR.AYA',
        test_5_role: 'Instructor at DEPI',
        test_6_author: 'Tech Workshop in C',
        test_6_role: 'Coding instructor',
        // English
        edu_highlights: 'Key Highlights',

        // Contact
        contact_tag: 'Get In Touch',
        contact_title: "Let's Work Together",
        contact_info_title: "Let's talk about your project",
        contact_info_desc: "Feel free to reach out. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
        contact_email: 'Email',
        form_name: 'Your Name',
        form_email: 'Your Email',
        form_subject: 'Subject',
        form_message: 'Your Message',
        form_send: 'Send Message',
        form_success: 'Message sent successfully! I will get back to you soon.',
        form_error: 'Something went wrong. Please try again.',

        // Footer
        footer_rights: 'All rights reserved.',
        footer_made: 'Made with',
        footer_and: 'and',
        svc_details: 'View Details',
        svc_order: 'Order Now',
        svc_order_now: 'Order This Service',
        svc_1_title: 'Engineering & Coding Mentorship',
        svc_1_brief: "Don't just learn to code — learn to build real-world solutions with personalized mentorship.",
        svc_2_title: 'Landing Pages',
        svc_2_brief: 'Turn visitors into loyal customers with high-conversion, SEO-optimized design.',
        svc_3_title: 'Portfolio Websites',
        svc_3_brief: 'Your personal brand is your most valuable asset — showcase it right.',
        svc_4_title: 'ML & Data Insights',
        svc_4_brief: 'Your data has a story to tell — let\'s make it crystal clear.',
        svc_5_title: 'Custom RAG & AI Systems',
        svc_5_brief: 'Build a custom AI brain that knows your business inside out.',
        svc_6_title: 'AI Automation',
        svc_6_brief: 'Automate the execution — free your mind for strategy.',
        svc_7_title: 'Learning & Development',
        svc_7_brief: "Being skilled isn't enough — the world needs to see it.",
    },
    ar: {
        // Navigation
        nav_home: 'الرئيسية',
        nav_about: 'عني',
        nav_education: 'التعليم',
        nav_skills: 'المهارات',
        nav_experience: 'الخبرات',
        nav_services: 'الخدمات',
        nav_projects: 'المشاريع',
        nav_achievements: 'الإنجازات',
        nav_testimonials: 'آراء العملاء',
        nav_contact: 'تواصل معي',
        svc_details: 'عرض التفاصيل',
        svc_order: 'اطلب الآن',
        svc_order_now: 'اطلب هذه الخدمة',
        svc_1_title: 'التعليم الهندسي والبرمجي',
        svc_1_brief: 'لا تتعلم الكود.. تعلم كيف تبني حلولاً حقيقية مع تدريب مخصص.',
        svc_2_title: 'صفحات الهبوط',
        svc_2_brief: 'حول الزوار إلى عملاء بضغطة زر مع تصميم عالي التحويل.',
        svc_3_title: 'المواقع التعريفية (Portfolio)',
        svc_3_brief: 'علامتك التجارية الشخصية هي أقوى أصولك — اعرضها بشكل صحيح.',
        svc_4_title: 'تحليل البيانات والذكاء الاصطناعي',
        svc_4_brief: 'بياناتك تتحدث.. هل تجيد الاستماع إليها؟',
        svc_5_title: 'أنظمة RAG والذكاء الاصطناعي المخصص',
        svc_5_brief: 'ابنِ عقلاً اصطناعيًا يعرف كل تفاصيل عملك.',
        svc_6_title: 'أتمتة العمليات بالذكاء الاصطناعي',
        svc_6_brief: 'أتمتة التنفيذ.. ليتفرغ فكرك للتخطيط.',
        svc_7_title: 'التطوير المهني',
        svc_7_brief: 'لا يكفي أن تكون ماهراً.. يجب أن يراك العالم كذلك.',
        // Arabic
        edu_highlights: 'أبرز الإنجازات',

        // Hero
        hero_greeting: 'مرحباً، أنا',
        hero_prefix: 'أنا ',
        hero_quote: 'أنا لا أكتب كود فقط — بل أهندس تجارب ذكية حيث يلتقي الإبداع بالذكاء الاصطناعي.',
        hero_cta_contact: 'تواصل معي',
        hero_cta_work: 'شاهد أعمالي',
        hero_badge: 'متاح للعمل',
        hero_scroll: 'اسحب للأسفل',

        // About
        about_tag: 'تعرف عليّ',
        about_title: 'القصة ورائي',
        about_subtitle: 'مهندس برمجيات ومهتم بالذكاء الاصطناعي',
        about_text: 'أتمتة التنفيذ.. ليتفرغ فكرك للتخطيط. بدأت رحلتي في البرمجة مع دخولي عالم هندسة الميكاترونكس، حيث صقلت خبرتي في دمج الأنظمة المدمجة، والـ IoT، والذكاء الاصطناعي لبناء حلول تتجاوز مجرد الكود إلى "هندسة الكفاءة". وبفضل تفوقي الدراسي وحصولي على الإقامة الذهبية في الإمارات كواحد من أوائل الدولة في الثانوية العامة، اتسعت آفاقي للعمل مع مؤسسات كبرى كوزارة الاتصالات المصرية وعملاء في الخليج. من واقع خبرتي، أدركت أن التحدي الأكبر هو "الاستنزاف التشغيلي"؛ لذا أكرس جهدي كفريلانسر لتحويل أعبائك اليدوية إلى مسارات عمل ذكية (AI Workflows) تضمن الربحية والمرونة التقنية لمشروعك.',
        about_exp: 'سنوات خبرة',
        about_resume: 'تحميل السيرة الذاتية',

        // ========== EDUCATION - NEW ==========
        edu_tag: 'مسيرتي الأكاديمية',
        edu_title: 'التعليم',
        edu_highlights: 'أبرز الإنجازات',
        edu_badge_certified: 'مُعتمد',
        edu_badge_excellent: 'امتياز',

        // Education 1: كلية الهندسة
        edu_1_date: '٢٠٢١ - ٢٠٢٦',
        edu_1_title: 'كلية الهندسة',
        edu_1_inst: 'جامعة المنصورة',
        edu_1_desc: 'هندسة ميكاترونيكس',
        edu_1_ach_1: 'مشروع التخرج: (نظام أكوابونيك ذكي بالذكاء الاصطناعي وإنترنت الأشياء) — امتياز',
        edu_1_badge_1: 'امتياز',

        // Education 2: الثانوية
        edu_2_date: '٢٠٢١',
        edu_2_title: 'الثانوية العامة',
        edu_2_inst: 'مدرسة حمزة بن عبد المطلب الثانوية',
        edu_2_ach_1: 'تم تكريمي كأحد أوائل الثانوية العامة على مستوى الإمارات، وحصلت على الإقامة الذهبية تقديراً للتفوق الأكاديمي.',
        edu_2_badge_1: 'الإقامة الذهبية',

        // Education 3: DEPI
        edu_3_date: 'يونيو ٢٠٢٥ - ديسمبر ٢٠٢٥',
        edu_3_title: 'DEPI - تطوير React',
        edu_3_inst: 'مبادرة رواد مصر الرقمية',
        edu_3_ach_1: 'حققت إيرادات تتجاوز ٣٠٠ دولار خلال مرحلة العمل الحر في المبادرة.',
        edu_3_ach_2: 'طورت منصة تجارة إلكترونية متكاملة حصلت على جائزة أفضل مشروع في شركة Harvest.',
        edu_3_badge_1: '٥+ مشاريع',

        // Education 4: NTI
        edu_4_date: 'يوليو ٢٠٢٥ - أغسطس ٢٠٢٥',
        edu_4_title: 'NTI - الذكاء الاصطناعي',
        edu_4_inst: 'المعهد القومي للاتصالات',
        edu_4_desc: 'HCIA-AI',
        edu_4_ach_1: 'تم تصنيفي ضمن أفضل المتدربين وترشيحي رسمياً لامتحان شهادة هواوي الدولية.',
        edu_4_ach_2: 'قمت بتطوير مشروع متميز في الرؤية الحاسوبية للتصنيف شمل جمع البيانات وبناء النموذج من الصفر.',
        edu_4_badge_1: 'متخصص ذكاء اصطناعي',

        // Education 5: ITI
        edu_5_date: 'أغسطس ٢٠٢٣ - سبتمبر ٢٠٢٣',
        edu_5_title: 'ITI - الأنظمة المدمجة',
        edu_5_inst: 'معهد تكنولوجيا المعلومات',
        edu_5_ach_1: 'قمت بتطوير نظام خزنة أمان ذكية من الصفر، شمل بناء جميع برامج تشغيل الأجهزة الطرفية منخفضة المستوى.',
        edu_5_badge_1: 'مطور أنظمة مدمجة',

        // Skills
        skills_tag: 'ما أعمل به',
        skills_title: 'المهارات والتقنيات',
        skills_cat_lang: 'لغات البرمجة',
        skills_cat_web: 'تطوير الويب',
        skills_cat_ai: 'الذكاء الاصطناعي وتعلم الآلة',
        skills_cat_tools: 'الأدوات والأنظمة المدمجة',

        // Experience
        exp_tag: 'أين عملت',
        exp_title: 'الخبرات العملية',
        exp_details: 'عرض التفاصيل',
        exp_1_title: 'مدرب عمل حر',
        exp_1_company: 'وزارة الاتصالات وتكنولوجيا المعلومات',
        exp_1_date: 'ديسمبر ٢٠٢٥ - حتى الآن',
        exp_1_brief: 'قيادة العملية التعليمية لـ ٥ مجموعات طلابية في مبادرة رواد مصر الرقمية DEPI.',
        exp_2_title: 'مطور محتوى تعليمي',
        exp_2_company: 'Eduverse',
        exp_2_date: 'ديسمبر ٢٠٢٥ – يناير ٢٠٢٦',
        exp_2_brief: 'تقديم دروس برمجة مسجلة للأطفال مع تبسيط منطق البرمجة من خلال شروحات تفاعلية أمام الكاميرا.',
        exp_3_title: 'مدرب برمجة وذكاء اصطناعي',
        exp_3_company: 'Brainy n Bright',
        exp_3_date: 'يوليو ٢٠٢٣ – سبتمبر ٢٠٢٣',
        exp_3_brief: 'تدريس برمجة Python وأساسيات تعلم الآلة وأردوينو والبرمجة للمتعلمين الصغار.',
        exp_4_title: 'رئيس قسم البرمجيات',
        exp_4_company: 'Luminous (نشاط طلابي)',
        exp_4_date: '٢٠٢٣ - ٢٠٢٤',
        exp_4_brief: 'قيادة لجنة البرمجيات (+٨٠ طالب) وإدارة ٣ فرق تقنية فرعية.',

        // Services
        services_tag: 'ما أقدمه',
        services_title: 'الخدمات المقدمة',
        svc_1_title: 'التدريس والتدريب',
        svc_1_desc: 'جلسات تعليمية احترافية في البرمجة والذكاء الاصطناعي وأساسيات تطوير البرمجيات.',
        svc_2_title: 'صفحات الهبوط',
        svc_2_desc: 'صفحات هبوط متجاوبة عالية التحويل بتصميم حديث وانيميشن سلس.',
        svc_3_title: 'مواقع البورتفوليو',
        svc_3_desc: 'مواقع بورتفوليو احترافية تعرض أعمالك وتترك انطباعاً دائماً.',
        svc_4_title: 'تعلم الآلة',
        svc_4_desc: 'نماذج تعلم آلة مخصصة للتنبؤ والتصنيف واتخاذ القرارات المبنية على البيانات.',
        svc_5_title: 'أنظمة RAG',
        svc_5_desc: 'أنظمة التوليد المعزز بالاسترجاع لمعالجة المستندات الذكية والأسئلة والأجوبة.',
        svc_6_title: 'أتمتة الذكاء الاصطناعي',
        svc_6_desc: 'أنظمة أتمتة ذكية تبسط سير العمل وتعزز الإنتاجية.',
        svc_7_title: 'التعلم والتطوير',
        svc_7_desc: 'برامج تعليمية شاملة وموارد تطوير للتعليم التقني.',

        // Projects
        proj_tag: 'أعمالي الأخيرة',
        proj_title: 'المشاريع',
        proj_demo: 'معاينة مباشرة',
        proj_code: 'الكود المصدري',
        proj_1_title: 'صفحة هبوط',
        proj_1_cat: 'متجر كتب إسلامية',
        proj_2_title: 'نظام أكوابونيك ذكي',
        proj_2_cat: 'ذكاء اصطناعي وإنترنت الأشياء وتطوير ويب',
        proj_3_title: 'نظام التعرف على إيماءات اليد',
        proj_3_cat: 'ذكاء اصطناعي [رؤية حاسوبية وتعلم عميق]',
        proj_4_title: 'نظام RAG لنظام الأكوابونيك',
        proj_4_cat: 'ذكاء اصطناعي [معالجة لغات طبيعية]',

        // Achievements
        ach_tag: 'إنجازات',
        ach_title: 'الإنجازات',
        ach_1_title: 'المركز الثالث في نهائيات YLF',
        ach_1_desc: 'تشرفنا بعرض مشروع ROV الخاص بنا على الوزير خلال نهائيات مسابقة YLF. فخور بالإعلان عن فوزنا بالمركز الثالث على مستوى الجمهورية!',
        ach_1_date: '٠٩-٢٠٢٤',
        ach_2_title: 'نهائيات رالي ريادة الأعمال',
        ach_2_desc: 'سعدت بالوصول لنهائيات مسابقة رالي مصر لريادة الأعمال، حيث تم تصنيف مشروعنا ضمن أفضل ١٥ مشروعاً على مستوى مصر.',
        ach_2_date: '٠١-٢٠٢٦',
        ach_3_title: 'قائد فريق لومينوس (Luminous)',
        ach_3_desc: 'تم ترقيتي لقيادة فريق لومينوس بعد فترة نجاح كمسؤول عن قسم البرمجيات. أشرفت على العمليات الاستراتيجية والتدريبات التقنية لأكثر من ٨٠ عضواً.',
        ach_3_date: '١٠-٢٠٢٥',
        ach_4_title: 'جائزة أفضل دائرة هاردوير من IEEE',
        ach_4_desc: 'حصلت على جائزة "أفضل دائرة هاردوير" في مسابقة IEEE FFC للروبوتات، تقديراً لتصميم دائرة عالية الأداء وضمان التكامل السلس بين العتاد والبرمجيات.',
        ach_4_date: '٠٤-٢٠٢٣',

        // Testimonials
        test_tag: 'ماذا يقول الناس',
        test_title: 'آراء العملاء',
        test_1_author: 'علي',
        test_1_role: 'عميل مشروع إنترنت الأشياء (عمل حر)',
        test_2_author: 'كيرلس عماد سمير',
        test_2_role: 'مهندس أنظمة مدمجة سابق',
        test_3_author: 'تقييمات العمل الحر',
        test_3_role: 'جميع التقييمات والتعليقات',
        test_4_author: 'د. أمل',
        test_4_role: 'دكتورة بجامعة الإمام محمد بن سعود',
        test_5_author: 'د. آية',
        test_5_role: 'مدربة في DEPI',
        test_6_author: 'ورشة تقنية في لغة C',
        test_6_role: 'مدرب برمجة',

        // Contact
        contact_tag: 'تواصل معي',
        contact_title: 'لنعمل معاً',
        contact_info_title: 'لنتحدث عن مشروعك',
        contact_info_desc: 'لا تتردد في التواصل. أنا دائماً منفتح لمناقشة المشاريع الجديدة والأفكار الإبداعية.',
        contact_email: 'البريد الإلكتروني',
        form_name: 'اسمك',
        form_email: 'بريدك الإلكتروني',
        form_subject: 'الموضوع',
        form_message: 'رسالتك',
        form_send: 'إرسال الرسالة',
        form_success: 'تم إرسال الرسالة بنجاح! سأتواصل معك قريباً.',
        form_error: 'حدث خطأ ما. حاول مرة أخرى.',

        // Footer
        footer_rights: 'جميع الحقوق محفوظة.',
        footer_made: 'صنع بـ',
        footer_and: 'و',
    }
};

// ========== TYPING EFFECT ==========
// ========== TYPING EFFECT WITH LANGUAGE SUPPORT ==========
// ========== TYPING EFFECT WITH LANGUAGE SUPPORT ==========
let typingTimeout = null;

function initTypingEffect() {
    const typedLine = document.getElementById('typedLine');
    if (!typedLine) return;

    // كل سطر كامل بالـ prefix
    const words = {
        en: [
            "I'm a Software Specialist",
            "I'm a Mechatronics Engineer",
            "I'm an AI Developer",
            "I'm a Machine Learning Engineer",
            "I'm a Coding Instructor",
            "I'm a Freelancing Instructor",
            "I'm a Soft Skills Instructor",
        ],
        ar: [
            "أنا متخصص برمجيات",
            "أنا مهندس ميكاترونيكس",
            "أنا مطور ذكاء اصطناعي",
            "أنا مهندس تعلم الآلة",
            "أنا مدرب برمجة",
            "أنا مدرب عمل حر",
            "أنا مدرب مهارات شخصية",
        ]
    };

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function getLang() {
        return document.documentElement.getAttribute('lang') || 'en';
    }

    function type() {
        const lang = getLang();
        const currentWords = words[lang] || words['en'];
        const currentWord = currentWords[wordIndex % currentWords.length];
        let typeSpeed = 100;

        if (isDeleting) {
            charIndex--;
            typeSpeed = 30;
        } else {
            charIndex++;
            typeSpeed = 100;
        }

        if (charIndex < 0) charIndex = 0;
        if (charIndex > currentWord.length) charIndex = currentWord.length;

        typedLine.textContent = currentWord.substring(0, charIndex);

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % currentWords.length;
            typeSpeed = 400;
        }

        typingTimeout = setTimeout(type, typeSpeed);
    }

    type();
}

function restartTyping() {
    if (typingTimeout) {
        clearTimeout(typingTimeout);
        typingTimeout = null;
    }

    const typedLine = document.getElementById('typedLine');
    if (typedLine) {
        typedLine.textContent = '';
    }

    setTimeout(() => {
        initTypingEffect();
    }, 300);
}
// ========== SERVICES DATA ==========
const servicesData = {
    svc1: {
        icon: 'fas fa-chalkboard-teacher',
        img: 'images/Coding instructor2.jpeg',
        title: {
            en: 'Engineering & Coding Mentorship',
            ar: 'التعليم الهندسي والبرمجي'
        },
        tagline: {
            en: "Don't just learn to code — learn to build real-world solutions.",
            ar: 'لا تتعلم الكود.. تعلم كيف تبني حلولاً حقيقية.'
        },
        points: {
            en: [
                'The gap between theory and industry reality is huge — most learners struggle to turn syntax into career-ready skills.',
                'Personalized mentorship in C, Python, Web, Embedded Systems & Robotics for all ages (starting from age 6).',
                'Method focuses on hands-on projects, interview simulation, and rigorous code reviews to ensure job-readiness.',
                '2 weeks of FREE follow-up support after course completion.',
            ],
            ar: [
                'الفجوة بين الدراسة الأكاديمية ومتطلبات السوق تسبب تشتتاً كبيراً، ومعظم المصادر تفتقر للتطبيق العملي.',
                'تدريب مخصص في C, Python, Web, Embedded Systems & Robotics لجميع الأعمار (بدءاً من 6 سنوات).',
                'يعتمد الشرح على مشاريع فعلية، محاكاة لأسئلة الشركات، ومراجعة دقيقة للتاسكات لضمان الجاهزية التامة.',
                'أسبوعين مراجعة مجانية بعد انتهاء الكورس.',
            ]
        },
        gift: {
            en: "🎁 Ask about your 'Special Learning Gift' upon enrollment!",
            ar: '🎁 لا تنسَ السؤال عن "هديتك التعليمية الخاصة" عند التسجيل!'
        },
        subject: {
            en: 'Inquiry: Engineering & Coding Mentorship — Let\'s Build My Skills',
            ar: 'استفسار: التعليم الهندسي والبرمجي — أريد بناء مهاراتي'
        }
    },
    svc2: {
        icon: 'fas fa-laptop-code',
        img: 'images/Landing_Pages.webp',
        title: {
            en: 'Landing Pages',
            ar: 'صفحات الهبوط'
        },
        tagline: {
            en: 'Turn visitors into loyal customers with high-conversion design.',
            ar: 'حول الزوار إلى عملاء بضغطة زر.'
        },
        points: {
            en: [
                'A pretty website is useless if it doesn\'t speak your brand\'s language or rank on search engines.',
                'Custom Landing Pages built after deep competitor research and market analysis.',
                'Focus on visual identity, SEO optimization, and flawless responsiveness across all devices.',
                'Maximized conversion rates through UX-driven design and performance optimization.',
                '2 weeks of FREE technical support included.',
            ],
            ar: [
                'الموقع الجميل لا يكفي إذا لم يفهم طبيعة جمهورك ومنافسيك، أو إذا كان بطيئاً وغير متوافق مع الموبايل.',
                'تصميم صفحة هبوط مخصصة بعد دراسة معمقة للسوق والمنافسين.',
                'التركيز على الهوية البصرية وتحسين محركات البحث (SEO) والتوافق المثالي مع جميع الأجهزة.',
                'تحقيق أعلى معدل تحويل من خلال تصميم يركز على تجربة المستخدم وسرعة الأداء.',
                'أسبوعين مراجعة تقنية مجانية مع الخدمة.',
            ]
        },
        gift: {
            en: "🎁 Ask about your 'Visual Identity Gift' designed for your business!",
            ar: '🎁 اسألني عن "هدية الهوية البصرية" المخصصة لبيزنسك!'
        },
        subject: {
            en: 'Inquiry: Landing Page Design — I Want to Convert More Visitors',
            ar: 'استفسار: تصميم صفحة هبوط — أريد تحويل المزيد من الزوار'
        }
    },
    svc3: {
        icon: 'fas fa-palette',
        img: 'images/portfolio.jpg',
        title: {
            en: 'Portfolio Websites',
            ar: 'المواقع التعريفية (Portfolio)'
        },
        tagline: {
            en: 'Your personal brand is your most valuable asset — showcase it right.',
            ar: 'علامتك التجارية الشخصية هي أقوى أصولك.'
        },
        points: {
            en: [
                'A scattered online presence kills opportunities — you need a centralized hub that screams professionalism.',
                'Tailored portfolio websites for individuals and firms, built to highlight your strengths.',
                'Optimized for performance with smart free-hosting options to maximize impact and minimize costs.',
                '2 weeks of FREE revisions post-delivery.',
            ],
            ar: [
                'التواجد الرقمي الضعيف يضيع عليك فرصاً كبرى، وتحتاج لمنصة تجمع إنجازاتك بشكل احترافي.',
                'بناء بورتفوليو مخصص للأفراد والشركات يبرز نقاط قوتك بأفضل شكل.',
                'خيارات استضافة مجانية ذكية لتقليل التكاليف دون المساس بجودة العرض أو الأداء.',
                'أسبوعين مراجعة وتعديل مجاني بعد التسليم.',
            ]
        },
        gift: {
            en: "🎁 Ask about your 'Professional Launch Gift' included with the project!",
            ar: '🎁 اسأل عن "هدية الانطلاق المهني" الملحقة بالخدمة!'
        },
        subject: {
            en: 'Inquiry: Portfolio Website — I Want to Showcase My Work Professionally',
            ar: 'استفسار: موقع تعريفي — أريد عرض أعمالي باحترافية'
        }
    },
    svc4: {
        icon: 'fas fa-brain',
        img: 'images/Data.jpg',
        title: {
            en: 'ML & Data Insights',
            ar: 'تحليل البيانات والذكاء الاصطناعي'
        },
        tagline: {
            en: 'Your data has a story to tell — let\'s make it crystal clear.',
            ar: 'بياناتك تتحدث.. هل تجيد الاستماع إليها؟'
        },
        points: {
            en: [
                'Drowning in raw data without actionable insights leads to expensive business mistakes.',
                'Transform complex data into intuitive dashboards and professional reports.',
                'Handle everything from data cleaning to deep insight extraction.',
                'Support your strategic decisions with data-driven recommendations.',
                '2 weeks of FREE data support after project completion.',
            ],
            ar: [
                'الغرق في البيانات الخام دون فهم "لماذا يحدث هذا؟" يؤدي لقرارات تجارية خاطئة ومكلفة.',
                'تحويل البيانات المعقدة إلى لوحات تحكم (Dashboards) تفاعلية وتقارير احترافية.',
                'تنظيف دقيق للبيانات واستخراج الرؤى (Insights) التي تدعم قراراتك.',
                'تقارير سهلة الفهم تدعم اتخاذ القرارات الاستراتيجية.',
                'أسبوعين دعم فني للبيانات بعد التسليم.',
            ]
        },
        gift: {
            en: "🎁 Ask about your bonus 'Analytical Insight Gift' tailored to your data!",
            ar: '🎁 اسأل عن "هدية التقرير التحليلي" الإضافية!'
        },
        subject: {
            en: 'Inquiry: ML & Data Analysis — I Want to Unlock My Data\'s Potential',
            ar: 'استفسار: تحليل بيانات وذكاء اصطناعي — أريد استثمار بياناتي'
        }
    },
    svc5: {
        icon: 'fas fa-database',
        img: 'images/Rag.jpg',
        title: {
            en: 'Custom RAG & AI Systems',
            ar: 'أنظمة RAG والذكاء الاصطناعي المخصص'
        },
        tagline: {
            en: 'Build a custom AI brain that knows your business inside out.',
            ar: 'ابنِ عقلاً اصطناعيًا يعرف كل تفاصيل عملك.'
        },
        points: {
            en: [
                'Generic AI models can hallucinate — you need a system grounded in YOUR private data.',
                'Custom RAG Systems that let you "chat" with your own documents and information.',
                'Delivers precise, document-based answers to save hours of manual searching.',
                'Trained on your company files, history, and specific knowledge base.',
                '2 weeks of FREE maintenance included.',
            ],
            ar: [
                'نماذج الذكاء الاصطناعي العامة قد تخطئ — أنت تحتاج نظاماً يفهم بياناتك الخاصة بدقة تامة.',
                'أنظمة RAG مخصصة تتيح لك "الدردشة" مع مستنداتك والحصول على إجابات موثوقة.',
                'إجابات دقيقة مبنية على مستنداتك توفر آلاف الساعات من البحث اليدوي.',
                'تدريب النظام على ملفات شركتك وتاريخها وقاعدة معرفتها الخاصة.',
                'أسبوعين مراجعة مجانية لضمان استقرار النظام.',
            ]
        },
        gift: {
            en: "🎁 Ask about your custom 'Model Training Gift'!",
            ar: '🎁 اسأل عن "هدية تدريب النموذج" المخصصة لك!'
        },
        subject: {
            en: 'Inquiry: Custom RAG System — I Want AI That Knows My Business',
            ar: 'استفسار: نظام RAG مخصص — أريد ذكاء اصطناعي يعرف عملي'
        }
    },
    svc6: {
        icon: 'fas fa-robot',
        img: 'images/agent.webp',
        title: {
            en: 'AI Automation',
            ar: 'أتمتة العمليات بالذكاء الاصطناعي'
        },
        tagline: {
            en: 'Automate the execution — free your mind for strategy.',
            ar: 'أتمتة التنفيذ.. ليتفرغ فكرك للتخطيط.'
        },
        points: {
            en: [
                'Repetitive tasks drain 40% of your team\'s energy and stall growth.',
                'Advanced AI workflows using n8n to connect all your tools seamlessly.',
                'Turn manual drudgery into self-operating, intelligent systems that work 24/7.',
                'Smart integration between your different apps and platforms.',
                '2 weeks of FREE performance monitoring for your workflows.',
            ],
            ar: [
                'المهام الروتينية تستهلك 40% من وقت فريقك، مما يقتل الإبداع ويعطل النمو.',
                'مسارات عمل ذكية (Workflows) باستخدام n8n والذكاء الاصطناعي للربط بين تطبيقاتك.',
                'تحويل المهام اليدوية إلى أنظمة ذكية تعمل بشكل آلي 24/7.',
                'ربط ذكي بين تطبيقاتك ومنصاتك المختلفة.',
                'أسبوعين مراقبة مجانية لأداء الأنظمة.',
            ]
        },
        gift: {
            en: "🎁 Ask about your 'Workflow Enhancement Gift' to boost efficiency!",
            ar: '🎁 اسأل عن "هدية تطوير المسار" لزيادة كفاءة عملك!'
        },
        subject: {
            en: 'Inquiry: AI Automation — I Want to Automate My Workflows',
            ar: 'استفسار: أتمتة بالذكاء الاصطناعي — أريد أتمتة عملياتي'
        }
    },
    svc7: {
        icon: 'fas fa-lightbulb',
        img: 'images/Landing_Pages.webp',
        title: {
            en: 'Learning & Development',
            ar: 'التطوير المهني'
        },
        tagline: {
            en: "Being skilled isn't enough — the world needs to see it.",
            ar: 'لا يكفي أن تكون ماهراً.. يجب أن يراك العالم كذلك.'
        },
        points: {
            en: [
                'Talented professionals often stay invisible due to weak profiles or misunderstanding freelance algorithms.',
                'Strategic CV/LinkedIn/Portfolio audits to maximize your professional presence.',
                'Content management plans to boost your visibility in front of companies and clients.',
                'Intensive coaching on mastering the freelance market and landing high-paying gigs.',
                '2 weeks of FREE follow-up sessions to track your progress.',
            ],
            ar: [
                'الكثير من المبدعين يظلون مجهولين بسبب ملفات شخصية ضعيفة أو عدم فهم خوارزميات منصات العمل الحر.',
                'مراجعة استراتيجية للـ CV والـ LinkedIn والـ Portfolio لتعظيم حضورك المهني.',
                'خطط لإدارة المحتوى لزيادة ظهورك أمام الشركات والعملاء.',
                'تدريب مكثف على اقتناص مشاريع العمل الحر والحصول على مشاريع عالية الأجر.',
                'أسبوعين متابعة مجانية لتتبع تقدمك.',
            ]
        },
        gift: {
            en: "🎁 Ask about your 'Golden Profile Gift' to complete your professional look!",
            ar: '🎁 اسأل عن "هدية ملفك الشخصي" الذهبية!'
        },
        subject: {
            en: 'Inquiry: Professional Development — I Want the World to See My Skills',
            ar: 'استفسار: تطوير مهني — أريد أن يراني العالم'
        }
    }
};

// Current modal service ID
let currentSvcId = null;

// ========== VIEW COUNTER ==========
function getSvcViewCount(svcId) {
    // استخدمنا مفتاح جديد لتصفير العدادات عند الجميع
    const views = JSON.parse(localStorage.getItem('svc_views_v2') || '{}');
    return views[svcId] || 0;
}

function incrementSvcViewCount(svcId) {
    const views = JSON.parse(localStorage.getItem('svc_views_v2') || '{}');
    const viewedCards = JSON.parse(sessionStorage.getItem('viewed_svc') || '{}');

    // يزود العداد مرة واحدة فقط في الجلسة للمستخدم
    if (!viewedCards[svcId]) {
        views[svcId] = (views[svcId] || 0) + 1;
        localStorage.setItem('svc_views_v2', JSON.stringify(views));

        viewedCards[svcId] = true;
        sessionStorage.setItem('viewed_svc', JSON.stringify(viewedCards));
    }
    return views[svcId];
}

function loadAllSvcViewCounts() {
    Object.keys(servicesData).forEach(svcId => {
        const countEl = document.getElementById(`views-${svcId}`);
        if (countEl) {
            countEl.textContent = getSvcViewCount(svcId);
        }
    });
}

// ========== OPEN SERVICE MODAL ==========
function openSvcModal(svcId) {
    const data = servicesData[svcId];
    if (!data) return;

    currentSvcId = svcId;
    const lang = document.documentElement.getAttribute('lang') || 'en';

    // Fill modal
    document.getElementById('svcModalIcon').innerHTML = `<i class="${data.icon}"></i>`;
    document.getElementById('svcModalTitle').textContent = data.title[lang];
    document.getElementById('svcModalTagline').textContent = data.tagline[lang];
    document.getElementById('svcModalImg').src = data.img;
    document.getElementById('svcModalImg').alt = data.title[lang];
    document.getElementById('svcModalGiftText').textContent = data.gift[lang];

    // Fill points
    const pointsList = document.getElementById('svcModalPoints');
    pointsList.innerHTML = '';
    data.points[lang].forEach(point => {
        const li = document.createElement('li');
        li.textContent = point;
        pointsList.appendChild(li);
    });

    // Increment view
    const newCount = incrementSvcViewCount(svcId);
    const countEl = document.getElementById(`views-${svcId}`);
    if (countEl) {
        countEl.textContent = newCount;
        const viewsEl = countEl.closest('.svc-views');
        if (viewsEl) {
            viewsEl.classList.remove('bumped');
            void viewsEl.offsetWidth;
            viewsEl.classList.add('bumped');
        }
    }

    // Show modal
    document.getElementById('svcModalOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ========== CLOSE SERVICE MODAL ==========
function closeSvcModal() {
    document.getElementById('svcModalOverlay').classList.remove('active');
    document.body.style.overflow = 'auto';
    currentSvcId = null;
}

// ========== ORDER SERVICE (from card) ==========
function orderService(svcId) {
    const data = servicesData[svcId];
    if (!data) return;

    const lang = document.documentElement.getAttribute('lang') || 'en';
    scrollToContactWithService(data.subject[lang], lang);
}

// ========== ORDER SERVICE (from modal) ==========
function orderServiceFromModal() {
    if (!currentSvcId) return;

    const data = servicesData[currentSvcId];
    if (!data) return;

    const lang = document.documentElement.getAttribute('lang') || 'en';
    closeSvcModal();

    setTimeout(() => {
        scrollToContactWithService(data.subject[lang], lang);
    }, 400);
}

// ========== SCROLL TO CONTACT WITH PRE-FILLED SUBJECT ==========
function scrollToContactWithService(subject, lang) {
    const contactSection = document.getElementById('contact');
    const subjectInput = document.getElementById('formSubject');
    const messageInput = document.getElementById('formMessage');

    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }

    setTimeout(() => {
        // Fill subject
        if (subjectInput) {
            subjectInput.value = subject;
            subjectInput.dispatchEvent(new Event('input', { bubbles: true }));
            // Trigger label animation
            subjectInput.focus();
            subjectInput.blur();
        }

        // Fill placeholder message
        if (messageInput && !messageInput.value) {
            const placeholder = lang === 'ar'
                ? 'مرحباً، أنا مهتم بهذه الخدمة. يرجى كتابة تفاصيل مشروعك هنا...'
                : 'Hi, I\'m interested in this service. Please describe your project details here...';

            messageInput.value = placeholder;
            messageInput.classList.add('placeholder-text');
            messageInput.dispatchEvent(new Event('input', { bubbles: true }));

            // Clear on focus
            messageInput.addEventListener('focus', function clearPlaceholder() {
                if (messageInput.classList.contains('placeholder-text')) {
                    messageInput.value = '';
                    messageInput.classList.remove('placeholder-text');
                }
                messageInput.removeEventListener('focus', clearPlaceholder);
            });
        }
    }, 800);
}

// ========== INIT - Close handlers ==========
document.addEventListener('DOMContentLoaded', () => {
    // Close on backdrop
    const overlay = document.getElementById('svcModalOverlay');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeSvcModal();
        });
    }

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSvcModal();
    });

    // Load view counts
    loadAllSvcViewCounts();
});

// ========== TECH BACKGROUND (بديل الـ Particles) ==========
function initTechBackground() {
    const canvas = document.getElementById('techCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let nodes = [];
    let animationId;
    let mouse = { x: null, y: null };

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    // Track mouse for interactivity
    canvas.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Node {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.baseSize = Math.random() * 2 + 1;
            this.size = this.baseSize;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.4 + 0.1;
            // Circuit node type
            this.type = Math.random() > 0.7 ? 'square' : 'circle';
            this.pulseSpeed = Math.random() * 0.02 + 0.01;
            this.pulsePhase = Math.random() * Math.PI * 2;
        }

        update(time) {
            this.x += this.speedX;
            this.y += this.speedY;

            // Pulse effect
            this.size = this.baseSize + Math.sin(time * this.pulseSpeed + this.pulsePhase) * 0.5;

            // Mouse interaction
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    const force = (150 - dist) / 150;
                    this.x += (dx / dist) * force * 1.5;
                    this.y += (dy / dist) * force * 1.5;
                    this.opacity = Math.min(0.8, this.opacity + force * 0.3);
                }
            }

            // Bounce
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            const theme = document.documentElement.getAttribute('data-theme');
            const r = theme === 'light' ? 104 : 124;
            const g = theme === 'light' ? 82 : 108;
            const b = theme === 'light' ? 232 : 255;

            ctx.beginPath();
            if (this.type === 'square') {
                ctx.rect(this.x - this.size, this.y - this.size, this.size * 2, this.size * 2);
            } else {
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            }
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
            ctx.fill();
        }
    }

    // Create nodes
    const nodeCount = Math.min(60, Math.floor(window.innerWidth / 25));
    for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node());
    }

    function drawConnections() {
        const theme = document.documentElement.getAttribute('data-theme');
        const r = theme === 'light' ? 104 : 124;
        const g = theme === 'light' ? 82 : 108;
        const b = theme === 'light' ? 232 : 255;

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                    const opacity = 0.08 * (1 - dist / 150);
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.stroke();
                }
            }

            // Connect to mouse
            if (mouse.x !== null && mouse.y !== null) {
                const dx = nodes[i].x - mouse.x;
                const dy = nodes[i].y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 200) {
                    const opacity = 0.15 * (1 - dist / 200);
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
    }

    let time = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        time++;

        nodes.forEach(n => {
            n.update(time);
            n.draw();
        });

        drawConnections();
        animationId = requestAnimationFrame(animate);
    }

    // Only animate when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animate();
            } else {
                cancelAnimationFrame(animationId);
            }
        });
    });

    observer.observe(canvas);
}
// ========== EXPERIENCE DATA ==========
const experienceData = {
    exp1: {
        img: 'images/depi.png',
        title: { en: 'Freelancing Instructor', ar: 'مدرب عمل حر' },
        company: { en: 'Ministry of Communications and Information Technology', ar: 'وزارة الاتصالات وتكنولوجيا المعلومات' },
        date: { en: 'Dec 2025 - Present', ar: 'ديسمبر ٢٠٢٥ - حتى الآن' },
        details: {
            en: [
                'Leading the educational delivery for 5 freelance student groups within the DEPI initiative.',
                'Encompassing comprehensive content explanation, live session hosting, and continuous academic follow-up.',
                'Selected for the Coaching phase based on consistently high performance ratings and positive student feedback.',
                'Demonstrating excellence in knowledge transfer and mentorship.',
            ],
            ar: [
                'قيادة العملية التعليمية لـ ٥ مجموعات طلابية في مبادرة رواد مصر الرقمية DEPI.',
                'تقديم شرح شامل للمحتوى واستضافة جلسات مباشرة ومتابعة أكاديمية مستمرة.',
                'تم اختياري لمرحلة التدريب بناءً على تقييمات الأداء العالية وردود الفعل الإيجابية من الطلاب.',
                'إظهار التميز في نقل المعرفة والإرشاد.',
            ]
        }
    },
    exp2: {
        img: 'images/eduverse.jpg',
        title: { en: 'Educational Content Developer', ar: 'مطور محتوى تعليمي' },
        company: { en: 'Eduverse', ar: 'Eduverse' },
        date: { en: 'Dec 2025 – Jan 2026', ar: 'ديسمبر ٢٠٢٥ – يناير ٢٠٢٦' },
        details: {
            en: [
                'Instructional Video Production: Delivered recorded programming tutorials for children, simplifying coding logic through engaging on-camera explanations.',
                'Curriculum Preparation: Developed and coordinated practical hands-on content and technical assets to support the learning journey.',
                'Content Coordination: Streamlined the educational workflow by preparing project materials and instructional documentation.',
            ],
            ar: [
                'إنتاج فيديوهات تعليمية: تقديم دروس برمجة مسجلة للأطفال مع تبسيط منطق البرمجة من خلال شروحات تفاعلية أمام الكاميرا.',
                'إعداد المناهج: تطوير وتنسيق محتوى عملي تطبيقي وموارد تقنية لدعم الرحلة التعليمية.',
                'تنسيق المحتوى: تنظيم سير العمل التعليمي من خلال إعداد مواد المشاريع والوثائق التعليمية.',
            ]
        }
    },
    exp3: {
        img: 'images/BrainynBright.jpg',
        title: { en: 'Coding & AI Instructor', ar: 'مدرب برمجة وذكاء اصطناعي' },
        company: { en: 'Brainy n Bright', ar: 'Brainy n Bright' },
        date: { en: 'July 2023 – Sept 2023', ar: 'يوليو ٢٠٢٣ – سبتمبر ٢٠٢٣' },
        details: {
            en: [
                'Taught Python programming, Machine Learning basics, Arduino (Kids Level) and coding to young learners (online & offline).',
                'Delivered interactive coding and AI sessions, simplifying complex technical concepts for non-technical audiences (+15 groups).',
                'Focused on engagement, clarity, and confidence-building during instruction.',
            ],
            ar: [
                'تدريس برمجة Python وأساسيات تعلم الآلة وأردوينو (مستوى أطفال) والبرمجة للمتعلمين الصغار (أونلاين وأوفلاين).',
                'تقديم جلسات تفاعلية في البرمجة والذكاء الاصطناعي مع تبسيط المفاهيم التقنية المعقدة لجمهور غير تقني (+١٥ مجموعة).',
                'التركيز على التفاعل والوضوح وبناء الثقة أثناء التدريس.',
            ]
        }
    },
    exp4: {
        img: 'images/mans.jpg',
        title: { en: 'Software Head', ar: 'رئيس قسم البرمجيات' },
        company: { en: 'Luminous (MU Student Activity)', ar: 'Luminous (نشاط طلابي - جامعة المنصورة)' },
        date: { en: '2023 - 2024', ar: '٢٠٢٣ - ٢٠٢٤' },
        details: {
            en: [
                'Leading the Software Committee (+80 students) and managing 3 technical sub-teams: AI, C Programming, and Embedded Systems.',
                'Supervising technical workshops, ensuring content quality, and mentoring team members on project implementation.',
                'Successfully coordinating between hardware and software teams to deliver integrated engineering projects.',
                'Delivered full academic courses on Control Systems and Embedded C for engineering students.',
                'Led Structured Programming workshops, simplifying complex coding concepts for undergraduates.',
                'Provided technical support, troubleshooting, and guidance to students during control and embedded systems projects.',
            ],
            ar: [
                'قيادة لجنة البرمجيات (+٨٠ طالب) وإدارة ٣ فرق تقنية فرعية: الذكاء الاصطناعي، برمجة C، والأنظمة المدمجة.',
                'الإشراف على ورش العمل التقنية وضمان جودة المحتوى وتوجيه أعضاء الفريق في تنفيذ المشاريع.',
                'التنسيق الناجح بين فرق الأجهزة والبرمجيات لتقديم مشاريع هندسية متكاملة.',
                'تقديم دورات أكاديمية كاملة في أنظمة التحكم و Embedded C لطلاب الهندسة.',
                'قيادة ورش عمل البرمجة الهيكلية مع تبسيط مفاهيم البرمجة المعقدة لطلاب المرحلة الجامعية.',
                'تقديم الدعم التقني واستكشاف الأخطاء والتوجيه للطلاب خلال مشاريع أنظمة التحكم والأنظمة المدمجة.',
            ]
        }
    }
};

// ========== VIEW COUNTER - localStorage ==========
function getViewCount(expId) {
    const views = JSON.parse(localStorage.getItem('exp_views_v2') || '{}');
    return views[expId] || 0;
}

function incrementViewCount(expId) {
    const views = JSON.parse(localStorage.getItem('exp_views_v2') || '{}');
    const viewedCards = JSON.parse(sessionStorage.getItem('viewed_exp') || '{}');

    // يزود العداد مرة واحدة فقط في الجلسة للمستخدم
    if (!viewedCards[expId]) {
        views[expId] = (views[expId] || 0) + 1;
        localStorage.setItem('exp_views_v2', JSON.stringify(views));

        viewedCards[expId] = true;
        sessionStorage.setItem('viewed_exp', JSON.stringify(viewedCards));
    }
    return views[expId];
}

function loadAllViewCounts() {
    Object.keys(experienceData).forEach(expId => {
        const countEl = document.getElementById(`views-${expId}`);
        if (countEl) {
            countEl.textContent = getViewCount(expId);
        }
    });
}

// ========== OPEN EXPERIENCE MODAL ==========
function openExpModal(expId) {
    const data = experienceData[expId];
    if (!data) return;

    const lang = document.documentElement.getAttribute('lang') || 'en';
    const overlay = document.getElementById('expModalOverlay');
    const modalImg = document.getElementById('expModalImg');
    const modalTitle = document.getElementById('expModalTitle');
    const modalCompany = document.getElementById('expModalCompany');
    const modalDate = document.getElementById('expModalDate');
    const modalDetails = document.getElementById('expModalDetails');

    // Fill data
    modalImg.src = data.img;
    modalImg.alt = data.title[lang];
    modalTitle.textContent = data.title[lang];
    modalCompany.textContent = data.company[lang];
    modalDate.textContent = data.date[lang];

    // Fill details as bullet points
    modalDetails.innerHTML = '';
    data.details[lang].forEach(detail => {
        const li = document.createElement('li');
        li.textContent = detail;
        modalDetails.appendChild(li);
    });

    // Increment view counter
    const newCount = incrementViewCount(expId);
    const countEl = document.getElementById(`views-${expId}`);
    if (countEl) {
        countEl.textContent = newCount;
        // Bump animation
        const viewsEl = countEl.closest('.exp-views');
        if (viewsEl) {
            viewsEl.classList.remove('bumped');
            void viewsEl.offsetWidth; // force reflow
            viewsEl.classList.add('bumped');
        }
    }

    // Show modal
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ========== CLOSE EXPERIENCE MODAL ==========
function closeExpModal() {
    const overlay = document.getElementById('expModalOverlay');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ========== CLOSE ON BACKDROP CLICK ==========
document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('expModalOverlay');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeExpModal();
            }
        });
    }

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeExpModal();
        }
    });

    // Load saved view counts
    loadAllViewCounts();
});
// ========== CODE RAIN EFFECT ==========
function initCodeRain() {
    const container = document.getElementById('codeRain');
    if (!container) return;

    const codeChars = [
        '{', '}', '(', ')', ';', '//', '0', '1',
        '<>', '</>', '=>', '&&', '||', '!=', '==',
        'if', 'for', 'let', 'def', 'AI', 'ML',
        'fn', 'int', '++', '--', '**', '[]'
    ];

    function createRainDrop() {
        const char = document.createElement('span');
        char.classList.add('code-rain-char');
        char.textContent = codeChars[Math.floor(Math.random() * codeChars.length)];
        char.style.left = Math.random() * 100 + '%';
        char.style.animationDuration = (Math.random() * 5 + 4) + 's';
        char.style.fontSize = (Math.random() * 8 + 10) + 'px';
        char.style.opacity = Math.random() * 0.15 + 0.02;

        container.appendChild(char);

        // Remove after animation
        setTimeout(() => {
            if (char.parentNode) {
                char.parentNode.removeChild(char);
            }
        }, 9000);
    }

    // Create rain drops periodically
    let rainInterval;

    function startRain() {
        rainInterval = setInterval(createRainDrop, 400);
    }

    function stopRain() {
        clearInterval(rainInterval);
    }

    // Only run when hero is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startRain();
            } else {
                stopRain();
            }
        });
    });

    const hero = document.getElementById('hero');
    if (hero) observer.observe(hero);
}


// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
    const elements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

// ========== SCROLL PROGRESS ==========
function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');

    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / scrollHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ========== BACK TO TOP ==========
function initBackToTop() {
    const btn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========== TESTIMONIALS SLIDER ==========
function initTestimonialsSlider() {
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('testPrev');
    const nextBtn = document.getElementById('testNext');
    const dotsContainer = document.getElementById('testDots');

    if (!track || !prevBtn || !nextBtn) return;

    const cards = track.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let cardsPerView = getCardsPerView();
    let maxIndex = Math.max(0, cards.length - cardsPerView);
    let autoPlayInterval;

    function getCardsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }

    function createDots() {
        dotsContainer.innerHTML = '';
        const numDots = maxIndex + 1;
        for (let i = 0; i < numDots; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goTo(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        const dots = dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function goTo(index) {
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        const cardWidth = cards[0].offsetWidth + 25; // gap
        track.style.transform = `translateX(${-currentIndex * cardWidth}px)`;

        // RTL support
        if (document.documentElement.getAttribute('dir') === 'rtl') {
            track.style.transform = `translateX(${currentIndex * cardWidth}px)`;
        }

        updateDots();
    }

    function next() {
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        goTo(currentIndex);
    }

    function prev() {
        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
        goTo(currentIndex);
    }

    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    // Auto play
    function startAutoPlay() {
        autoPlayInterval = setInterval(next, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    track.addEventListener('mouseenter', stopAutoPlay);
    track.addEventListener('mouseleave', startAutoPlay);

    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) next();
            else prev();
        }
        startAutoPlay();
    }, { passive: true });

    // Resize handler
    window.addEventListener('resize', () => {
        cardsPerView = getCardsPerView();
        maxIndex = Math.max(0, cards.length - cardsPerView);
        currentIndex = Math.min(currentIndex, maxIndex);
        createDots();
        goTo(currentIndex);
    });

    createDots();
    startAutoPlay();
}

// ========== MODALS ==========
function initModals() {
    // Experience modals
    const expCards = document.querySelectorAll('.exp-card[data-modal]');
    const expModal = document.getElementById('expModal');

    expCards.forEach(card => {
        card.addEventListener('click', () => {
            openModal(expModal);
        });
    });

    // Project modals
    const projCards = document.querySelectorAll('.project-card');
    const projModal = document.getElementById('projModal');

    projCards.forEach(card => {
        const viewBtn = card.querySelector('.project-view-btn');
        const imgEl = card.querySelector('.project-thumbnail img');

        const openProjectModal = (e) => {
            e.stopPropagation();
            if (e.target.closest('.project-link-btn')) return; // Don't trigger if clicking the link

            const modalImg = document.getElementById('modalProjImg');
            if (imgEl && modalImg) modalImg.src = imgEl.src;

            // Get text elements
            const titleEl = card.querySelector('.project-title');
            const catEl = card.querySelector('.project-category');

            const modalTitle = document.getElementById('modalProjTitle');
            const modalCat = document.getElementById('modalProjCat');

            if (titleEl && modalTitle) {
                modalTitle.textContent = titleEl.textContent;
                if (titleEl.hasAttribute('data-i18n')) {
                    modalTitle.setAttribute('data-i18n', titleEl.getAttribute('data-i18n'));
                } else {
                    modalTitle.removeAttribute('data-i18n');
                }
            }
            if (catEl && modalCat) {
                modalCat.textContent = catEl.textContent;
                if (catEl.hasAttribute('data-i18n')) {
                    modalCat.setAttribute('data-i18n', catEl.getAttribute('data-i18n'));
                } else {
                    modalCat.removeAttribute('data-i18n');
                }
            }

            openModal(projModal);
        };

        if (viewBtn) viewBtn.addEventListener('click', openProjectModal);
        if (imgEl) imgEl.addEventListener('click', openProjectModal);
    });

    // Close modals
    document.querySelectorAll('.modal-close, .modal-backdrop').forEach(el => {
        el.addEventListener('click', () => {
            document.querySelectorAll('.modal.active').forEach(modal => {
                closeModal(modal);
            });
        });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                closeModal(modal);
            });
        }
    });

    function openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// ========== CONTACT FORM ==========
function initContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');

    if (!form || form.dataset.initialized) return;
    form.dataset.initialized = 'true';

    // === ضع رابط Google Apps Script هنا ===
    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzduhpfyoHqHSCeuQishAQFGfZGWK8-o-5q6BiJLWnssnDDn8I8m6I8ZYwlY4NqVQUd/exec';

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('formName').value.trim();
        const email = document.getElementById('formEmail').value.trim();
        const subject = document.getElementById('formSubject').value.trim();
        const message = document.getElementById('formMessage').value.trim();

        if (!name || !email || !subject || !message) return;

        // Loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        formStatus.className = 'form-status';
        formStatus.style.display = 'none';

        try {
            // Use URLSearchParams for more reliable Google Apps Script parsing
            const urlData = new URLSearchParams();
            urlData.append('name', name);
            urlData.append('email', email);
            urlData.append('subject', subject);
            urlData.append('message', message);

            const response = await fetch(APPS_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: urlData
            });

            // Since no-cors, we assume success
            const lang = document.documentElement.getAttribute('lang') || 'en';
            formStatus.textContent = translations[lang].form_success;
            formStatus.className = 'form-status success';
            form.reset();

        } catch (error) {
            const lang = document.documentElement.getAttribute('lang') || 'en';
            formStatus.textContent = translations[lang].form_error;
            formStatus.className = 'form-status error';
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

// ========== CURRENT YEAR ==========
function initCurrentYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

// ========== SMOOTH REVEAL ON LOAD ==========
window.addEventListener('load', () => {
    // Add a small delay for hero animations
    setTimeout(() => {
        document.querySelectorAll('.hero [data-animate]').forEach(el => {
            el.classList.add('animated');
        });
    }, 2300); // After loader
});
// ========== إضافات للأداء والتفاعل ==========
// ضيف الكود ده في آخر ملف script.js

// ========== TILT EFFECT ON CARDS ==========
function initTiltEffect() {
    if (window.innerWidth <= 768) return;

    const cards = document.querySelectorAll('.service-card, .project-card, .ach-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ========== COUNTER ANIMATION ==========
function initCounters() {
    const counters = document.querySelectorAll('.exp-number, [data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endValue = parseInt(target.textContent) || parseInt(target.getAttribute('data-count'));

                if (isNaN(endValue)) return;

                let startValue = 0;
                const duration = 2000;
                const increment = endValue / (duration / 16);

                const counter = setInterval(() => {
                    startValue += increment;
                    if (startValue >= endValue) {
                        target.textContent = endValue + '+';
                        clearInterval(counter);
                    } else {
                        target.textContent = Math.floor(startValue) + '+';
                    }
                }, 16);

                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ========== MAGNETIC BUTTONS ==========
function initMagneticButtons() {
    if (window.innerWidth <= 768) return;

    const buttons = document.querySelectorAll('.btn-primary, .btn-outline, .social-link');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
}

// ========== PARALLAX ON SCROLL ==========
function initParallax() {
    if (window.innerWidth <= 768) return;

    const parallaxElements = document.querySelectorAll('.hero-image-wrapper, .about-image-wrapper');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        parallaxElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.05;
                const yPos = (rect.top - window.innerHeight / 2) * speed;
                el.style.transform = `translateY(${yPos}px)`;
            }
        });
    });
}

// ========== SMOOTH SECTION TRANSITIONS ==========
function initSectionTransitions() {
    const sections = document.querySelectorAll('.section');

    sections.forEach((section, index) => {
        if (index % 2 === 1) {
            section.style.background = `var(--bg-secondary)`;
        }
    });
}

// ========== TEXT REVEAL ANIMATION ==========
function initTextReveal() {
    const headings = document.querySelectorAll('.section-title');

    headings.forEach(heading => {
        const text = heading.textContent;
        heading.innerHTML = '';

        text.split('').forEach((char, i) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.display = 'inline-block';
            span.style.opacity = '0';
            span.style.transform = 'translateY(20px)';
            span.style.transition = `all 0.4s ease ${i * 0.03}s`;
            heading.appendChild(span);
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const spans = entry.target.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.opacity = '1';
                    span.style.transform = 'translateY(0)';
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    headings.forEach(heading => observer.observe(heading));
}

// ========== NAVBAR HIDE ON SCROLL DOWN ==========
function initNavbarAutoHide() {
    let lastScrollY = 0;
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
    });
}

// ========== SKILL ITEMS STAGGER ANIMATION ==========
function initSkillsStagger() {
    const skillCategories = document.querySelectorAll('.skill-category');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.skill-item');
                items.forEach((item, i) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0) scale(1)';
                    }, i * 80);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    skillCategories.forEach(cat => {
        const items = cat.querySelectorAll('.skill-item');
        items.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px) scale(0.8)';
            item.style.transition = 'all 0.4s ease';
        });
        observer.observe(cat);
    });
}

// ========== EASTER EGG - KONAMI CODE ==========
function initEasterEgg() {
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.keyCode === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                document.body.style.animation = 'rainbow 2s linear';
                setTimeout(() => {
                    document.body.style.animation = '';
                }, 2000);
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

// ========== INITIALIZE ALL EXTRAS ==========
document.addEventListener('DOMContentLoaded', () => {
    // ده بيتنده بعد ما الـ DOM يحمل
    setTimeout(() => {
        initTiltEffect();
        initCounters();
        initMagneticButtons();
        initParallax();
        initSectionTransitions();
        initSkillsStagger();
        initNavbarAutoHide();
        initEasterEgg();
        // initTextReveal(); // ← فعل ده لو عايز انميشن الحروف
    }, 100);
});
document.addEventListener('DOMContentLoaded', function () {
    loadAllSvcViewCounts();
    initTiltEffect();
    initCounters();
    initMagneticButtons();
    initContactForm();
    initCurrentYear();
});
function updateExperienceSection() {
    // Relying on data-i18n for text updates on language switch.
}

