// --- Firebase Configuration ---
// !!! உங்கள் FIREBASE CONFIG-ஐ இங்கே PASTE செய்யவும் !!!
const firebaseConfig = {
            apiKey: "AIzaSyDBlIuSx0xGslCd5JuR1ZI_s5tnOJEwrrg",
  authDomain: "vel-agrii.firebaseapp.com",
  projectId: "vel-agrii",
  storageBucket: "vel-agrii.firebasestorage.app",
  messagingSenderId: "959442417893",
  appId: "1:959442417893:web:0a53d2a846f12dcbdc7c0c",
  measurementId: "G-NPNW6C5EZ4"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const messaging = firebase.messaging();

let currentUser;
let currentLang = localStorage.getItem('appLanguage') || 'en';

// --- i18n Translation Logic (UPDATED) ---
const translations = {
    en: {
        // Nav Menu
        nav_hello: "Hello",
        nav_dashboard: "Dashboard",
        nav_calendar: "Calendar",
        nav_archive: "Archived Events",
        nav_profile: "My Profile",
        nav_logout: "Logout",
        // Dashboard
        dashboard_title: "Dashboard",
        upcoming_events: "Upcoming Events",
        loading_events: "Loading events...",
        no_events: "No events added yet. Tap the '+' button to add one!",
        // Event Modal
        add_event_title: "Add New Event",
        edit_event_title: "Edit Event",
        event_name_label: "Event Name (e.g., Thambi Birthday)",
        event_date_label: "Event Date (Date of Birth)",
        event_type_label: "Event Type",
        event_type_birthday: "Birthday",
        event_type_anniversary: "Anniversary",
        event_type_other: "Other",
        event_icon_label: "Event Icon", // NEW
        event_history_label: "History / Notes",
        event_image_label: "Image (Optional)",
        reminder_time_label: "Reminder Time (On Event Day)",
        reminder_before_label: "Remind one day before",
        save_event_btn: "Save Event",
        delete_event_btn: "Delete Event",
        edit_event_btn: "Edit",
        uploading_image: "Uploading image...",
        image_uploaded: "Image uploaded!",
        saving_event: "Saving event...",
        event_saved: "Event saved successfully!",
        event_deleted: "Event deleted!",
        // Event Card Countdown
        days: "Days",
        hours: "Hours",
        minutes: "Min",
        seconds: "Sec",
        today: "Today! 🎉",
        // Event Details Page (NEW)
        event_details_title: "Event Details",
        memories_title: "Memory Timeline",
        add_memory_title: "Add a New Memory",
        memory_note_label: "Memory Note (e.g., We celebrated at home)",
        memory_photo_label: "Add a Photo (Optional)",
        add_memory_btn: "Add Memory",
        no_memories: "No memories added yet. Add your first one!",
        memory_added: "Memory added successfully!",
        // Event View
        bday_text: (age) => `It's the ${age}${getOrdinal(age)} Birthday!`,
        anniversary_text: (age) => `It's the ${age}${getOrdinal(age)} Anniversary!`,
        other_event_text: "It's time for the event!",
        // Profile
        profile_title: "My Profile",
        profile_name_label: "Your Name",
        profile_dob_label: "Your Date of Birth",
        profile_email_label: "Email (Cannot change)",
        profile_pic_label: "Change Profile Picture",
        profile_save_btn: "Save Changes",
        profile_saving: "Saving...",
        profile_success: "Profile updated successfully!",
        // Calendar
        calendar_title: "Event Calendar",
        // Archive
        archive_title: "Archived Events",
        no_archived_events: "No past events found."
    },
    ta: {
        // Nav Menu
        nav_hello: "வணக்கம்",
        nav_dashboard: "முகப்பு",
        nav_calendar: "நாட்காட்டி",
        nav_archive: "பழைய நிகழ்வுகள்",
        nav_profile: "என் விவரங்கள்",
        nav_logout: "வெளியேறு",
        // Dashboard
        dashboard_title: "முகப்பு",
        upcoming_events: "வரவிருக்கும் நிகழ்வுகள்",
        loading_events: "நிகழ்வுகள் ஏற்றப்படுகின்றன...",
        no_events: "இன்னும் நிகழ்வுகள் சேர்க்கப்படவில்லை. '+' பட்டனை அழுத்தி சேர்க்கவும்!",
        // Event Modal
        add_event_title: "புதிய நிகழ்வைச் சேர்",
        edit_event_title: "நிகழ்வைத் திருத்து",
        event_name_label: "நிகழ்வின் பெயர் (உதா: தம்பி பிறந்தநாள்)",
        event_date_label: "நிகழ்வு நாள் (பிறந்த தேதி)",
        event_type_label: "நிகழ்வு வகை",
        event_type_birthday: "பிறந்தநாள்",
        event_type_anniversary: "திருமண நாள்",
        event_type_other: "மற்றவை",
        event_icon_label: "நிகழ்வு ஐகான்", // NEW
        event_history_label: "வரலாறு / குறிப்புகள்",
        event_image_label: "படம் (விருப்பப்பட்டால்)",
        reminder_time_label: "நினைவூட்டி நேரம் (நிகழ்வு நாளில்)",
        reminder_before_label: "ஒரு நாள் முன்பு நினைவூட்டு",
        save_event_btn: "சேமி",
        delete_event_btn: "நீக்கு",
        edit_event_btn: "திருத்து",
        uploading_image: "படம் பதிவேற்றப்படுகிறது...",
        image_uploaded: "படம் பதிவேற்றப்பட்டது!",
        saving_event: "நிகழ்வு சேமிக்கப்படுகிறது...",
        event_saved: "நிகழ்வு வெற்றிகரமாக சேமிக்கப்பட்டது!",
        event_deleted: "நிகழ்வு நீக்கப்பட்டது!",
        // Event Card Countdown
        days: "நாட்கள்",
        hours: "மணி",
        minutes: "நிமி",
        seconds: "வி",
        today: "இன்று! 🎉",
        // Event Details Page (NEW)
        event_details_title: "நிகழ்வு விவரங்கள்",
        memories_title: "நினைவுகளின் காலவரிசை",
        add_memory_title: "புதிய நினைவைச் சேர்",
        memory_note_label: "நினைவுக் குறிப்பு (உதா: வீட்டில் கொண்டாடினோம்)",
        memory_photo_label: "படம் சேர்க்கவும் (விருப்பப்பட்டால்)",
        add_memory_btn: "நினைவைச் சேர்",
        no_memories: "இன்னும் நினைவுகள் சேர்க்கப்படவில்லை. உங்கள் முதல் நினைவைச் சேர்க்கவும்!",
        memory_added: "நினைவு வெற்றிகரமாக சேர்க்கப்பட்டது!",
        // Event View
        bday_text: (age) => `இது ${age}-வது பிறந்தநாள்!`,
        anniversary_text: (age) => `இது ${age}-வது திருமண நாள்!`,
        other_event_text: "நிகழ்விற்கான நேரம்!",
        // Profile
        profile_title: "என் விவரங்கள்",
        profile_name_label: "உங்கள் பெயர்",
        profile_dob_label: "உங்கள் பிறந்த தேதி",
        profile_email_label: "மின்னஞ்சல் (மாற்ற முடியாது)",
        profile_pic_label: "சுயவிவரப் படத்தை மாற்றவும்",
        profile_save_btn: "மாற்றங்களைச் சேமி",
        profile_saving: "சேமிக்கப்படுகிறது...",
        profile_success: "சுயவிவரம் புதுப்பிக்கப்பட்டது!",
        // Calendar
        calendar_title: "நிகழ்வு நாட்காட்டி",
        // Archive
        archive_title: "பழைய நிகழ்வுகள்",
        no_archived_events: "பழைய நிகழ்வுகள் எதுவும் இல்லை."
    }
};

function getOrdinal(n) {
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return s[(v - 20) % 10] || s[v] || s[0];
}

function changeLanguage() {
    currentLang = document.getElementById('language-switcher').value;
    localStorage.setItem('appLanguage', currentLang);
    translatePage();
    if (typeof refreshData === 'function') {
        refreshData();
    }
}

function translatePage() {
    document.querySelectorAll('[data-lang-key]').forEach(el => {
        const key = el.getAttribute('data-lang-key');
        if (translations[currentLang] && translations[currentLang][key]) {
            if (typeof translations[currentLang][key] !== 'function') {
                 el.textContent = translations[currentLang][key];
            }
        }
    });
    const langSwitcher = document.getElementById('language-switcher');
    if(langSwitcher) langSwitcher.value = currentLang;
}

function getLangText(key, ...args) {
    const template = translations[currentLang] && translations[currentLang][key];
    if (typeof template === 'function') {
        return template(...args);
    }
    return template || key;
}

// --- Auth State Logic ---
auth.onAuthStateChanged((user) => {
    if (user) {
        currentUser = user;
        console.log("User logged in:", currentUser.uid);
        // Don't run setupNavigation on index.html
        if (typeof setupNavigation === 'function') {
            setupNavigation();
            translatePage();
        }
        if (typeof initPage === 'function') {
            initPage();
        }
    } else {
        // Redirect to login page, *unless* we are already on it
        if (window.location.pathname.endsWith('index.html') === false) {
            console.log("User not logged in, redirecting...");
            window.location.href = 'index.html';
        }
    }
});

// --- Navigation Logic (Global for all pages except index.html) ---
function setupNavigation() {
    // Check if nav elements exist before trying to update
    const userNameEl = document.getElementById('nav-user-name');
    const userEmailEl = document.getElementById('nav-user-email');
    const userPicEl = document.getElementById('nav-user-pic');

    if(userNameEl) userNameEl.textContent = `${getLangText('nav_hello')}, ${currentUser.displayName || 'User'}`;
    if(userEmailEl) userEmailEl.textContent = currentUser.email;
    if(userPicEl && currentUser.photoURL) userPicEl.src = currentUser.photoURL;

    const menuBtn = document.getElementById('menu-btn');
    const sidenav = document.getElementById('sidenav');
    const overlay = document.getElementById('sidenav-overlay');

    if (menuBtn && sidenav && overlay) {
        menuBtn.addEventListener('click', () => {
            sidenav.classList.add('active');
            overlay.classList.add('active');
        });
        overlay.addEventListener('click', () => {
            sidenav.classList.remove('active');
            overlay.classList.remove('active');
        });
    }

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                auth.signOut().then(() => {
                    window.location.href = 'index.html';
                });
            }
        });
    }
}