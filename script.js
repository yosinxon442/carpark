// Global variables
let currentLanguage = localStorage.getItem('language') || 'uz';
let currentTheme = localStorage.getItem('theme') || 'light';
let selectedRegion = '';
let currentParkData = null;

// Language translations
const translations = {
    uz: {
        'site-name': 'Car Park',
        'home': 'Bosh sahifa',
        'about': 'Haqida',
        'history': 'Tarix',
        'likes': 'Yoqtirilganlar',
        'hero-title': 'O\'zbekistondagi eng yaxshi Car Parklar',
        'hero-subtitle': 'Xavfsiz va qulay joy toping',
        'find-parking': 'Parking topish',
        'choose-region': 'Viloyat tanlang',
        'tashkent': 'Toshkent',
        'samarkand': 'Samarqand',
        'bukhara': 'Buxoro',
        'andijan': 'Andijon',
        'namangan': 'Namangan',
        'fergana': 'Farg\'ona',
        'available-parks': 'Mavjud parkinglar',
        'som': 'so\'m',
        'hour': 'soat',
        'cars': 'ta mashina',
        'back': 'Orqaga',
        'parking-info': 'Parking ma\'lumotlari',
        'address': 'Manzil',
        'price-hour': 'Soatiga narx',
        'capacity': 'Sig\'im',
        'security': 'Xavfsizlik',
        'available': 'Mavjud',
        'working-hours': 'Ish vaqti',
        'book-now': 'Hozir bron qilish',
        'book-parking': 'Parking bron qilish',
        'map-loading': 'Xarita yuklanmoqda...',
        'start-time': 'Boshlanish vaqti',
        'duration': 'Davomiyligi (soat)',
        'total-price': 'Jami narx',
        'payment-method': 'To\'lov usuli',
        'card-payment': 'Plastik karta',
        'cash-payment': 'Naqd pul',
        'cancel': 'Bekor qilish',
        'confirm-booking': 'Tasdiqlash',
        'card-number': 'Karta raqami',
        'expiry': 'Amal qilish muddati',
        'cvv': 'CVV',
        'card-holder': 'Karta egasining ismi',
        'amount-to-pay': 'To\'lanishi kerak',
        'pay-now': 'To\'lash',
        'footer-desc': 'O\'zbekistondagi eng ishonchli parking xizmati',
        'quick-links': 'Tezkor havolalar',
        'contact': 'Aloqa',
        'rights': 'Barcha huquqlar himoyalangan',
        'about-title': 'Biz haqimizda',
        'about-subtitle': 'O\'zbekistondagi eng yaxshi parking xizmati',
        'our-mission': 'Bizning maqsadimiz',
        'mission-text': 'Car Park - O\'zbekistondagi eng ishonchli va qulay parking xizmati. Biz sizning avtomobilingiz uchun xavfsiz va qulay joy topishda yordam beramiz.',
        'our-services': 'Bizning xizmatlarimiz',
        'service-1': '24/7 xavfsiz parking joylari',
        'service-2': 'Onlayn bron qilish tizimi',
        'service-3': 'Qulay narxlar',
        'service-4': 'Barcha viloyatlarda xizmat',
        'why-choose': 'Nima uchun bizni tanlash kerak?',
        'security': 'Xavfsizlik',
        'security-desc': 'Barcha parkinglarimiz 24/7 kuzatuvda va xavfsiz',
        'convenience': 'Qulaylik',
        'convenience-desc': 'Onlayn bron qilish va to\'lov imkoniyati',
        'affordable': 'Arzon narx',
        'affordable-desc': 'Eng qulay narxlarda parking xizmati',
        'how-it-works': 'Qanday ishlaydi?',
        'step-1-title': 'Viloyat tanlang',
        'step-1-desc': 'O\'zbekistonning istalgan viloyatini tanlang',
        'step-2-title': 'Parking tanlang',
        'step-2-desc': 'Sizga mos keladigan parkingni tanlang',
        'step-3-title': 'Bron qiling',
        'step-3-desc': 'Vaqtni belgilang va bron qiling',
        'step-4-title': 'To\'lang',
        'step-4-desc': 'Karta yoki naqd orqali to\'lang',
        'booking-history': 'Bron qilish tarixi',
        'history-desc': 'Sizning barcha bron qilishlaringiz',
        'all': 'Barchasi',
        'completed': 'Tugallangan',
        'upcoming': 'Kelgusi',
        'cancelled': 'Bekor qilingan',
        'no-bookings': 'Hozircha bron qilishlar yo\'q',
        'start-booking': 'Birinchi bron qilishni boshlang',
        'liked-parks': 'Yoqtirilgan parkinglar',
        'likes-desc': 'Sizning sevimli parkinglaringiz',
        'no-likes': 'Hozircha sevimli parkinglar yo\'q',
        'start-liking': 'Yoqtirgan parkinglaringizni bu yerda ko\'rasiz'
    },
    ru: {
        'site-name': 'Car Park',
        'home': 'Главная',
        'about': 'О нас',
        'history': 'История',
        'likes': 'Избранное',
        'hero-title': 'Лучшие парковки в Узбекистане',
        'hero-subtitle': 'Найдите безопасное и удобное место',
        'find-parking': 'Найти парковку',
        'choose-region': 'Выберите область',
        'tashkent': 'Ташкент',
        'samarkand': 'Самарканд',
        'bukhara': 'Бухара',
        'andijan': 'Андижан',
        'namangan': 'Наманган',
        'fergana': 'Фергана',
        'available-parks': 'Доступные парковки',
        'som': 'сум',
        'hour': 'час',
        'cars': 'машин',
        'back': 'Назад',
        'parking-info': 'Информация о парковке',
        'address': 'Адрес',
        'price-hour': 'Цена за час',
        'capacity': 'Вместимость',
        'security': 'Безопасность',
        'available': 'Доступно',
        'working-hours': 'Рабочие часы',
        'book-now': 'Забронировать сейчас',
        'book-parking': 'Забронировать парковку',
        'map-loading': 'Загрузка карты...',
        'start-time': 'Время начала',
        'duration': 'Продолжительность (часы)',
        'total-price': 'Общая цена',
        'payment-method': 'Способ оплаты',
        'card-payment': 'Банковская карта',
        'cash-payment': 'Наличные',
        'cancel': 'Отмена',
        'confirm-booking': 'Подтвердить',
        'card-number': 'Номер карты',
        'expiry': 'Срок действия',
        'cvv': 'CVV',
        'card-holder': 'Имя владельца карты',
        'amount-to-pay': 'К оплате',
        'pay-now': 'Оплатить',
        'footer-desc': 'Самый надежный парковочный сервис в Узбекистане',
        'quick-links': 'Быстрые ссылки',
        'contact': 'Контакты',
        'rights': 'Все права защищены',
        'about-title': 'О нас',
        'about-subtitle': 'Лучший парковочный сервис в Узбекистане',
        'our-mission': 'Наша миссия',
        'mission-text': 'Car Park - самый надежный и удобный парковочный сервис в Узбекистане. Мы помогаем найти безопасное и удобное место для вашего автомобиля.',
        'our-services': 'Наши услуги',
        'service-1': '24/7 безопасные парковочные места',
        'service-2': 'Система онлайн бронирования',
        'service-3': 'Доступные цены',
        'service-4': 'Сервис во всех областях',
        'why-choose': 'Почему выбирают нас?',
        'security': 'Безопасность',
        'security-desc': 'Все наши парковки находятся под наблюдением 24/7 и безопасны',
        'convenience': 'Удобство',
        'convenience-desc': 'Возможность онлайн бронирования и оплаты',
        'affordable': 'Доступные цены',
        'affordable-desc': 'Парковочные услуги по самым доступным ценам',
        'how-it-works': 'Как это работает?',
        'step-1-title': 'Выберите область',
        'step-1-desc': 'Выберите любую область Узбекистана',
        'step-2-title': 'Выберите парковку',
        'step-2-desc': 'Выберите подходящую вам парковку',
        'step-3-title': 'Забронируйте',
        'step-3-desc': 'Укажите время и забронируйте',
        'step-4-title': 'Оплатите',
        'step-4-desc': 'Оплатите картой или наличными',
        'booking-history': 'История бронирований',
        'history-desc': 'Все ваши бронирования',
        'all': 'Все',
        'completed': 'Завершенные',
        'upcoming': 'Предстоящие',
        'cancelled': 'Отмененные',
        'no-bookings': 'Пока нет бронирований',
        'start-booking': 'Начните первое бронирование',
        'liked-parks': 'Избранные парковки',
        'likes-desc': 'Ваши любимые парковки',
        'no-likes': 'Пока нет избранных парковок',
        'start-liking': 'Здесь вы увидите понравившиеся парковки'
    },
    en: {
        'site-name': 'Car Park',
        'home': 'Home',
        'about': 'About',
        'history': 'History',
        'likes': 'Favorites',
        'hero-title': 'Best Car Parks in Uzbekistan',
        'hero-subtitle': 'Find safe and convenient parking',
        'find-parking': 'Find Parking',
        'choose-region': 'Choose Region',
        'tashkent': 'Tashkent',
        'samarkand': 'Samarkand',
        'bukhara': 'Bukhara',
        'andijan': 'Andijan',
        'namangan': 'Namangan',
        'fergana': 'Fergana',
        'available-parks': 'Available Parking',
        'som': 'sum',
        'hour': 'hour',
        'cars': 'cars',
        'back': 'Back',
        'parking-info': 'Parking Information',
        'address': 'Address',
        'price-hour': 'Price per hour',
        'capacity': 'Capacity',
        'security': 'Security',
        'available': 'Available',
        'working-hours': 'Working hours',
        'book-now': 'Book Now',
        'book-parking': 'Book Parking',
        'map-loading': 'Loading map...',
        'start-time': 'Start time',
        'duration': 'Duration (hours)',
        'total-price': 'Total price',
        'payment-method': 'Payment method',
        'card-payment': 'Credit Card',
        'cash-payment': 'Cash',
        'cancel': 'Cancel',
        'confirm-booking': 'Confirm',
        'card-number': 'Card number',
        'expiry': 'Expiry date',
        'cvv': 'CVV',
        'card-holder': 'Cardholder name',
        'amount-to-pay': 'Amount to pay',
        'pay-now': 'Pay Now',
        'footer-desc': 'Most trusted parking service in Uzbekistan',
        'quick-links': 'Quick Links',
        'contact': 'Contact',
        'rights': 'All rights reserved',
        'about-title': 'About Us',
        'about-subtitle': 'Best parking service in Uzbekistan',
        'our-mission': 'Our Mission',
        'mission-text': 'Car Park is the most trusted and convenient parking service in Uzbekistan. We help you find safe and convenient parking for your vehicle.',
        'our-services': 'Our Services',
        'service-1': '24/7 secure parking spots',
        'service-2': 'Online booking system',
        'service-3': 'Affordable prices',
        'service-4': 'Service in all regions',
        'why-choose': 'Why Choose Us?',
        'security': 'Security',
        'security-desc': 'All our parking lots are monitored 24/7 and secure',
        'convenience': 'Convenience',
        'convenience-desc': 'Online booking and payment capabilities',
        'affordable': 'Affordable',
        'affordable-desc': 'Parking service at the most affordable prices',
        'how-it-works': 'How It Works?',
        'step-1-title': 'Choose Region',
        'step-1-desc': 'Select any region of Uzbekistan',
        'step-2-title': 'Choose Parking',
        'step-2-desc': 'Select a parking that suits you',
        'step-3-title': 'Book',
        'step-3-desc': 'Set time and book',
        'step-4-title': 'Pay',
        'step-4-desc': 'Pay by card or cash',
        'booking-history': 'Booking History',
        'history-desc': 'All your bookings',
        'all': 'All',
        'completed': 'Completed',
        'upcoming': 'Upcoming',
        'cancelled': 'Cancelled',
        'no-bookings': 'No bookings yet',
        'start-booking': 'Start your first booking',
        'liked-parks': 'Favorite Parking',
        'likes-desc': 'Your favorite parking spots',
        'no-likes': 'No favorite parking yet',
        'start-liking': 'Your liked parking will appear here'
    }
};

// Sample data
const parkingData = {
    toshkent: [
        {
            id: 1,
            name: 'Mega Planet Parking',
            address: 'Mega Planet, Toshkent',
            price: 5000,
            capacity: 200,
            security: true,
            hours: '24/7',
            features: ['CCTV', 'Security', 'Covered'],
            coordinates: { lat: 41.2995, lng: 69.2401 }
        },
        {
            id: 2,
            name: 'Next Parking',
            address: 'Next, Toshkent shahar',
            price: 4000,
            capacity: 150,
            security: true,
            hours: '6:00 - 24:00',
            features: ['Security', 'Covered'],
            coordinates: { lat: 41.3111, lng: 69.2797 }
        },
        {
            id: 3,
            name: 'Samarqand Darvoza Parking',
            address: 'Samarqand Darvoza, Toshkent',
            price: 3000,
            capacity: 100,
            security: true,
            hours: '24/7',
            features: ['CCTV', 'Open Air'],
            coordinates: { lat: 41.2856, lng: 69.2034 }
        }
    ],
    samarqand: [
        {
            id: 4,
            name: 'Registon Parking',
            address: 'Registon maydoni, Samarqand',
            price: 4500,
            capacity: 80,
            security: true,
            hours: '8:00 - 20:00',
            features: ['Security', 'Tourist Area'],
            coordinates: { lat: 39.6547, lng: 66.9750 }
        },
        {
            id: 5,
            name: 'Samarqand Plaza Parking',
            address: 'Samarqand Plaza, Samarqand',
            price: 3500,
            capacity: 120,
            security: true,
            hours: '9:00 - 22:00',
            features: ['Covered', 'Security'],
            coordinates: { lat: 39.6270, lng: 66.9590 }
        }
    ],
    buxoro: [
        {
            id: 6,
            name: 'Lyabi Hauz Parking',
            address: 'Lyabi Hauz, Buxoro',
            price: 4000,
            capacity: 60,
            security: true,
            hours: '7:00 - 21:00',
            features: ['Historic Area', 'Security'],
            coordinates: { lat: 39.7747, lng: 64.4286 }
        }
    ],
    andijon: [
        {
            id: 7,
            name: 'Andijon Bozor Parking',
            address: 'Andijon bozori, Andijon',
            price: 2500,
            capacity: 90,
            security: true,
            hours: '6:00 - 19:00',
            features: ['Market Area', 'Open Air'],
            coordinates: { lat: 40.7821, lng: 72.3442 }
        }
    ],
    namangan: [
        {
            id: 8,
            name: 'Namangan Markaz Parking',
            address: 'Namangan markaz, Namangan',
            price: 3000,
            capacity: 70,
            security: true,
            hours: '24/7',
            features: ['City Center', 'Security'],
            coordinates: { lat: 40.9983, lng: 71.6726 }
        }
    ],
    fargona: [
        {
            id: 9,
            name: 'Farg\'ona Savdo Markazi',
            address: 'Savdo markazi, Farg\'ona',
            price: 2800,
            capacity: 85,
            security: true,
            hours: '8:00 - 20:00',
            features: ['Shopping Center', 'Covered'],
            coordinates: { lat: 40.3844, lng: 71.7849 }
        }
    ]
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Apply saved theme and language
    setTheme(currentTheme);
    changeLanguage(currentLanguage);
    
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }
    
    // Initialize Google Map if on detail page
    if (document.getElementById('map')) {
        initializeDetailPage();
    }
    
    // Initialize history page
    if (document.getElementById('history-list')) {
        loadBookingHistory();
    }
    
    // Initialize likes page
    if (document.getElementById('likes-grid')) {
        loadLikedParks();
    }
    
    // Event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Booking form event listeners
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
        
        // Update total price when duration changes
        const durationInput = document.getElementById('duration');
        if (durationInput) {
            durationInput.addEventListener('input', updateTotalPrice);
        }
    }
    
    // Card form event listeners
    const cardForm = document.getElementById('card-form');
    if (cardForm) {
        cardForm.addEventListener('submit', handleCardPayment);
        
        // Format card number input
        const cardNumberInput = document.getElementById('card-number');
        if (cardNumberInput) {
            cardNumberInput.addEventListener('input', formatCardNumber);
        }
        
        // Format expiry input
        const expiryInput = document.getElementById('expiry');
        if (expiryInput) {
            expiryInput.addEventListener('input', formatExpiry);
        }
    }
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Update document lang attribute
    document.documentElement.lang = lang;
    
    // Update all elements with data-key attributes
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update page title based on current page
    const currentPage = getCurrentPage();
    updatePageTitle(currentPage, lang);
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase() === lang) {
            btn.classList.add('active');
        }
    });
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('about')) return 'about';
    if (path.includes('history')) return 'history';
    if (path.includes('likes')) return 'likes';
    if (path.includes('detail')) return 'detail';
    return 'home';
}

function updatePageTitle(page, lang) {
    const titles = {
        uz: {
            home: 'Car Park - Bosh sahifa',
            about: 'Car Park - Haqida',
            history: 'Car Park - Tarix',
            likes: 'Car Park - Yoqtirilganlar',
            detail: 'Car Park - Tafsilotlar'
        },
        ru: {
            home: 'Car Park - Главная',
            about: 'Car Park - О нас',
            history: 'Car Park - История',
            likes: 'Car Park - Избранное',
            detail: 'Car Park - Детали'
        },
        en: {
            home: 'Car Park - Home',
            about: 'Car Park - About',
            history: 'Car Park - History',
            likes: 'Car Park - Favorites',
            detail: 'Car Park - Details'
        }
    };
    
    if (titles[lang] && titles[lang][page]) {
        document.title = titles[lang][page];
    }
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(currentTheme);
}

function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    
    document.documentElement.setAttribute('data-theme', theme);
    
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
        themeIcon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

function toggleMobileMenu() {
    const nav = document.getElementById('nav');
    const overlay = document.getElementById('overlay');
    
    nav.classList.toggle('show');
    overlay.classList.toggle('show');
}

function scrollToFilter() {
    const filterSection = document.getElementById('filter-section');
    if (filterSection) {
        filterSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function selectRegion(region) {
    selectedRegion = region;
    
    // Update region name display
    const regionNameElement = document.getElementById('selected-region-name');
    if (regionNameElement) {
        const regionNames = {
            'toshkent': translations[currentLanguage]['tashkent'] || 'Toshkent',
            'samarqand': translations[currentLanguage]['samarkand'] || 'Samarqand',
            'buxoro': translations[currentLanguage]['bukhara'] || 'Buxoro',
            'andijon': translations[currentLanguage]['andijan'] || 'Andijon',
            'namangan': translations[currentLanguage]['namangan'] || 'Namangan',
            'fargona': translations[currentLanguage]['fergana'] || 'Farg\'ona'
        };
        regionNameElement.textContent = regionNames[region];
    }
    
    // Load and display car parks
    loadCarParks(region);
    
    // Show car parks section
    const carParksSection = document.getElementById('car-parks-section');
    if (carParksSection) {
        carParksSection.style.display = 'block';
        setTimeout(() => {
            carParksSection.scrollIntoView({ behavior: 'smooth' });
        }, 300);
    }
    
    // Update active region button
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-region="${region}"]`)?.classList.add('active');
}

function loadCarParks(region) {
    const carParksGrid = document.getElementById('car-parks-grid');
    if (!carParksGrid) return;
    
    const parks = parkingData[region] || [];
    
    carParksGrid.innerHTML = '';
    
    parks.forEach((park, index) => {
        const parkCard = createParkCard(park);
        parkCard.setAttribute('data-aos', 'fade-up');
        parkCard.setAttribute('data-aos-delay', (index * 100).toString());
        carParksGrid.appendChild(parkCard);
    });
    
    // Refresh AOS animations
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

function createParkCard(park) {
    const card = document.createElement('div');
    card.className = 'park-card';
    card.onclick = () => goToDetail(park.id);
    
    const likedParks = JSON.parse(localStorage.getItem('likedParks') || '[]');
    const isLiked = likedParks.includes(park.id);
    
    card.innerHTML = `
        <div class="park-image">
            <i class="fas fa-parking"></i>
            <button class="like-btn ${isLiked ? 'liked' : ''}" onclick="event.stopPropagation(); toggleLike(${park.id})">
                <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
            </button>
        </div>
        <div class="park-content">
            <h3 class="park-name">${park.name}</h3>
            <p class="park-address">
                <i class="fas fa-map-marker-alt"></i>
                ${park.address}
            </p>
            <div class="park-price">
                ${park.price.toLocaleString()} ${translations[currentLanguage]['som'] || 'so\'m'}/${translations[currentLanguage]['hour'] || 'soat'}
            </div>
            <div class="park-features">
                ${park.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
        </div>
    `;
    
    return card;
}

function goToDetail(parkId) {
    // Store park ID in localStorage for detail page
    localStorage.setItem('selectedParkId', parkId);
    window.location.href = 'detail.html';
}

function goBack() {
    window.history.back();
}

function initializeDetailPage() {
    const parkId = parseInt(localStorage.getItem('selectedParkId'));
    if (!parkId) {
        window.location.href = 'index.html';
        return;
    }
    
    // Find park data
    let parkData = null;
    for (const region in parkingData) {
        parkData = parkingData[region].find(park => park.id === parkId);
        if (parkData) break;
    }
    
    if (!parkData) {
        window.location.href = 'index.html';
        return;
    }
    
    currentParkData = parkData;
    
    // Update page content
    document.getElementById('park-name').textContent = parkData.name;
    document.getElementById('park-address').textContent = parkData.address;
    document.getElementById('park-price').textContent = parkData.price.toLocaleString();
    document.getElementById('park-capacity').textContent = parkData.capacity;
    document.getElementById('park-security').textContent = parkData.security ? 
        (translations[currentLanguage]['available'] || 'Mavjud') : 
        (translations[currentLanguage]['unavailable'] || 'Mavjud emas');
    document.getElementById('park-hours').textContent = parkData.hours;
    
    // Update like button
    const likedParks = JSON.parse(localStorage.getItem('likedParks') || '[]');
    const isLiked = likedParks.includes(parkData.id);
    const likeBtn = document.getElementById('like-btn');
    if (likeBtn) {
        likeBtn.innerHTML = `<i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>`;
        if (isLiked) likeBtn.classList.add('liked');
    }
    
    // Initialize map
    initMap();
}

function initMap() {
    if (!currentParkData || !currentParkData.coordinates) return;
    
    // Simple map placeholder - replace with actual Google Maps implementation
    const mapElement = document.getElementById('map');
    if (mapElement) {
        mapElement.innerHTML = `
            <div style="height: 100%; background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; color: white;">
                <i class="fas fa-map-marked-alt" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h4>${currentParkData.name}</h4>
                <p>${currentParkData.address}</p>
                <p style="font-size: 0.9rem; opacity: 0.8; margin-top: 0.5rem;">
                    Lat: ${currentParkData.coordinates.lat}, Lng: ${currentParkData.coordinates.lng}
                </p>
            </div>
        `;
    }
}

function toggleLike(parkId) {
    if (typeof parkId === 'undefined' && currentParkData) {
        parkId = currentParkData.id;
    }
    
    const likedParks = JSON.parse(localStorage.getItem('likedParks') || '[]');
    const index = likedParks.indexOf(parkId);
    
    if (index > -1) {
        likedParks.splice(index, 1);
    } else {
        likedParks.push(parkId);
    }
    
    localStorage.setItem('likedParks', JSON.stringify(likedParks));
    
    // Update like button on detail page
    const likeBtn = document.getElementById('like-btn');
    if (likeBtn) {
        const isLiked = likedParks.includes(parkId);
        likeBtn.innerHTML = `<i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>`;
        likeBtn.classList.toggle('liked', isLiked);
    }
    
    // Update like buttons on other pages
    document.querySelectorAll('.park-card .like-btn').forEach(btn => {
        const card = btn.closest('.park-card');
        // This would need additional data attributes to work properly
        // For simplicity, we'll refresh the page content
    });
}

function openBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.add('show');
        
        // Set minimum date to current date
        const startTimeInput = document.getElementById('start-time');
        if (startTimeInput) {
            const now = new Date();
            now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
            startTimeInput.value = now.toISOString().slice(0, 16);
        }
        
        updateTotalPrice();
    }
}

function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function updateTotalPrice() {
    if (!currentParkData) return;
    
    const durationInput = document.getElementById('duration');
    const totalAmountElement = document.getElementById('total-amount');
    
    if (durationInput && totalAmountElement) {
        const duration = parseInt(durationInput.value) || 0;
        const total = duration * currentParkData.price;
        totalAmountElement.textContent = total.toLocaleString();
    }
}

function handleBookingSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const paymentMethod = formData.get('payment');
    
    if (paymentMethod === 'card') {
        openCardModal();
    } else {
        // Cash payment - direct confirmation
        processBooking('cash');
    }
    
    closeBookingModal();
}

function openCardModal() {
    const cardModal = document.getElementById('card-modal');
    if (cardModal) {
        cardModal.classList.add('show');
        
        // Update payment amount
        const totalAmountElement = document.getElementById('total-amount');
        const paymentAmountElement = document.getElementById('payment-amount');
        if (totalAmountElement && paymentAmountElement) {
            paymentAmountElement.textContent = totalAmountElement.textContent;
        }
    }
}

function closeCardModal() {
    const cardModal = document.getElementById('card-modal');
    if (cardModal) {
        cardModal.classList.remove('show');
    }
}

function handleCardPayment(e) {
    e.preventDefault();
    
    // Simulate payment processing
    processBooking('card');
    closeCardModal();
}

function processBooking(paymentMethod) {
    if (!currentParkData) return;
    
    const startTime = document.getElementById('start-time').value;
    const duration = parseInt(document.getElementById('duration').value);
    const total = duration * currentParkData.price;
    
    const booking = {
        id: Date.now(),
        parkId: currentParkData.id,
        parkName: currentParkData.name,
        parkAddress: currentParkData.address,
        startTime: startTime,
        duration: duration,
        total: total,
        paymentMethod: paymentMethod,
        status: 'upcoming',
        createdAt: new Date().toISOString()
    };
    
    // Save booking to localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.unshift(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Show success message
    alert(translations[currentLanguage]['booking-success'] || 'Booking successful!');
    
    // Reset form
    document.getElementById('booking-form').reset();
}

function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    if (formattedValue.length > 19) formattedValue = formattedValue.substr(0, 19);
    e.target.value = formattedValue;
}

function formatExpiry(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('show');
    });
}

function loadBookingHistory() {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const historyList = document.getElementById('history-list');
    const emptyState = document.getElementById('empty-state');
    
    if (bookings.length === 0) {
        historyList.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    historyList.style.display = 'block';
    emptyState.style.display = 'none';
    
    // Group bookings by status for demo
    const now = new Date();
    bookings.forEach(booking => {
        const startTime = new Date(booking.startTime);
        const endTime = new Date(startTime.getTime() + booking.duration * 60 * 60 * 1000);
        
        if (endTime < now) {
            booking.status = 'completed';
        } else if (startTime > now) {
            booking.status = 'upcoming';
        }
    });
    
    displayBookings(bookings);
}

function displayBookings(bookings) {
    const historyList = document.getElementById('history-list');
    if (!historyList) return;
    
    historyList.innerHTML = '';
    
    bookings.forEach((booking, index) => {
        const bookingElement = createBookingElement(booking);
        bookingElement.setAttribute('data-aos', 'fade-up');
        bookingElement.setAttribute('data-aos-delay', (index * 100).toString());
        historyList.appendChild(bookingElement);
    });
    
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

function createBookingElement(booking) {
    const element = document.createElement('div');
    element.className = 'history-item';
    element.setAttribute('data-status', booking.status);
    
    const statusText = {
        completed: translations[currentLanguage]['completed'] || 'Tugallangan',
        upcoming: translations[currentLanguage]['upcoming'] || 'Kelgusi',
        cancelled: translations[currentLanguage]['cancelled'] || 'Bekor qilingan'
    };
    
    const startTime = new Date(booking.startTime);
    const endTime = new Date(startTime.getTime() + booking.duration * 60 * 60 * 1000);
    
    element.innerHTML = `
        <div class="history-header">
            <h3 class="history-title">${booking.parkName}</h3>
            <span class="history-status status-${booking.status}">
                ${statusText[booking.status]}
            </span>
        </div>
        <div class="history-details">
            <div class="detail-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>${booking.parkAddress}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-calendar"></i>
                <span>${startTime.toLocaleDateString()} ${startTime.toLocaleTimeString()}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-clock"></i>
                <span>${booking.duration} ${translations[currentLanguage]['hour'] || 'soat'}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-credit-card"></i>
                <span>${booking.paymentMethod === 'card' ? 
                    (translations[currentLanguage]['card-payment'] || 'Karta') : 
                    (translations[currentLanguage]['cash-payment'] || 'Naqd')}</span>
            </div>
        </div>
        <div class="history-total">
            ${booking.total.toLocaleString()} ${translations[currentLanguage]['som'] || 'so\'m'}
        </div>
    `;
    
    return element;
}

function filterHistory(status) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    let filteredBookings = bookings;
    if (status !== 'all') {
        filteredBookings = bookings.filter(booking => booking.status === status);
    }
    
    displayBookings(filteredBookings);
}

function loadLikedParks() {
    const likedParkIds = JSON.parse(localStorage.getItem('likedParks') || '[]');
    const likesGrid = document.getElementById('likes-grid');
    const emptyState = document.getElementById('empty-state');
    
    if (likedParkIds.length === 0) {
        likesGrid.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    likesGrid.style.display = 'grid';
    emptyState.style.display = 'none';
    
    // Find liked parks from all regions
    const likedParks = [];
    for (const region in parkingData) {
        parkingData[region].forEach(park => {
            if (likedParkIds.includes(park.id)) {
                likedParks.push(park);
            }
        });
    }
    
    displayLikedParks(likedParks);
}

function displayLikedParks(parks) {
    const likesGrid = document.getElementById('likes-grid');
    if (!likesGrid) return;
    
    likesGrid.innerHTML = '';
    
    parks.forEach((park, index) => {
        const parkElement = createLikedParkElement(park);
        parkElement.setAttribute('data-aos', 'fade-up');
        parkElement.setAttribute('data-aos-delay', (index * 100).toString());
        likesGrid.appendChild(parkElement);
    });
    
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

function createLikedParkElement(park) {
    const element = document.createElement('div');
    element.className = 'like-card';
    element.onclick = () => goToDetail(park.id);
    
    element.innerHTML = `
        <div class="like-header">
            <h3 class="like-title">${park.name}</h3>
            <button class="like-btn liked" onclick="event.stopPropagation(); removeLike(${park.id})">
                <i class="fas fa-heart"></i>
            </button>
        </div>
        <div class="like-details">
            <div class="detail-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>${park.address}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-car"></i>
                <span>${park.capacity} ${translations[currentLanguage]['cars'] || 'ta mashina'}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-clock"></i>
                <span>${park.hours}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-shield-alt"></i>
                <span>${park.security ? 
                    (translations[currentLanguage]['available'] || 'Mavjud') : 
                    (translations[currentLanguage]['unavailable'] || 'Mavjud emas')}</span>
            </div>
        </div>
        <div class="like-price">
            ${park.price.toLocaleString()} ${translations[currentLanguage]['som'] || 'so\'m'}/${translations[currentLanguage]['hour'] || 'soat'}
        </div>
    `;
    
    return element;
}

function removeLike(parkId) {
    const likedParks = JSON.parse(localStorage.getItem('likedParks') || '[]');
    const index = likedParks.indexOf(parkId);
    
    if (index > -1) {
        likedParks.splice(index, 1);
        localStorage.setItem('likedParks', JSON.stringify(likedParks));
        
        // Reload the page
        loadLikedParks();
    }
}

// Close mobile menu when clicking on overlay
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('overlay')) {
        const nav = document.getElementById('nav');
        const overlay = document.getElementById('overlay');
        nav.classList.remove('show');
        overlay.classList.remove('show');
    }
});

// Close mobile menu when clicking on nav links
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link')) {
        const nav = document.getElementById('nav');
        const overlay = document.getElementById('overlay');
        nav.classList.remove('show');
        overlay.classList.remove('show');
    }
});

// Smooth scroll for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Update header background on scroll
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(30, 58, 138, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%)';
            header.style.backdropFilter = 'none';
        }
    }
});