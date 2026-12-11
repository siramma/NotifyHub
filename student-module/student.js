
// =====================================
// NOTIFYHUB STUDENT MODULE
// =====================================

// DEMO STUDENT CREDENTIALS
const DEMO_EMAIL = "student@college.com";
const DEMO_PASSWORD = "student123";


// =====================================
// SAMPLE ANNOUNCEMENT DATA
// =====================================

const announcements = [
    {
        id: 1,
        title: "Internal Examination Schedule",
        description: "The internal examination schedule has been released. All students are requested to check the timetable and prepare accordingly.",
        category: "Examination",
        department: "Computer Science",
        priority: "Critical",
        deadline: "2026-12-20",
        publishedDate: "2026-12-10"
    },
    {
        id: 2,
        title: "Annual College Fest Registration",
        description: "Registration is now open for the annual college cultural fest. Interested students can register through their department.",
        category: "Events",
        department: "All Departments",
        priority: "High",
        deadline: "2026-12-25",
        publishedDate: "2026-12-09"
    },
    {
        id: 3,
        title: "Assignment Submission Reminder",
        description: "Students must submit their web development assignments before the announced deadline.",
        category: "Academics",
        department: "Computer Science",
        priority: "Medium",
        deadline: "2026-12-18",
        publishedDate: "2026-12-08"
    },
    {
        id: 4,
        title: "Placement Training Session",
        description: "A placement preparation session will be conducted for interested final-year students.",
        category: "Placement",
        department: "All Departments",
        priority: "High",
        deadline: "2026-12-28",
        publishedDate: "2026-12-07"
    },
    {
        id: 5,
        title: "Library Working Hours",
        description: "The college library will follow its regular working hours during the upcoming week.",
        category: "General",
        department: "All Departments",
        priority: "Normal",
        deadline: "2026-12-30",
        publishedDate: "2026-12-06"
    },
    {
        id: 6,
        title: "Important Scholarship Notice",
        description: "Eligible students are requested to check the scholarship application requirements and submit the necessary documents.",
        category: "General",
        department: "All Departments",
        priority: "Critical",
        deadline: "2026-12-22",
        publishedDate: "2026-12-05"
    }
];


// =====================================
// BROWSER STORAGE
// =====================================

let bookmarks = JSON.parse(
    localStorage.getItem("notifyhubBookmarks") || "[]"
);

let readAnnouncements = JSON.parse(
    localStorage.getItem("notifyhubRead") || "[]"
);

let currentView = "all";

function saveBookmarks() {
    localStorage.setItem(
        "notifyhubBookmarks",
        JSON.stringify(bookmarks)
    );
}

function saveReadStatus() {
    localStorage.setItem(
        "notifyhubRead",
        JSON.stringify(readAnnouncements)
    );
}


// =====================================
// HTML ELEMENTS
// =====================================

const loginPage = document.getElementById("loginPage");
const dashboardPage = document.getElementById("dashboardPage");

const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

const announcementList =
    document.getElementById("announcementList");

const searchInput = document.getElementById("searchInput");
const categoryFilter =
    document.getElementById("categoryFilter");

const priorityFilter =
    document.getElementById("priorityFilter");


// =====================================
// STUDENT LOGIN
// =====================================

function showDashboard() {
    loginPage.classList.add("hidden");
    dashboardPage.classList.remove("hidden");

    renderAnnouncements();
    updateStatistics();
}

function showLogin() {
    dashboardPage.classList.add("hidden");
    loginPage.classList.remove("hidden");
}

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("studentEmail").value.trim();

    const password =
        document.getElementById("studentPassword").value;

    if (
        email === DEMO_EMAIL &&
        password === DEMO_PASSWORD
    ) {
        sessionStorage.setItem(
            "notifyhubStudentLoggedIn",
            "true"
        );

        loginError.textContent = "";

        showDashboard();

    } else {

        loginError.textContent =
            "Invalid student email or password.";

    }

});


// =====================================
// LOGOUT
// =====================================

document.getElementById("logoutBtn")
    .addEventListener("click", function() {

        sessionStorage.removeItem(
            "notifyhubStudentLoggedIn"
        );

        showLogin();

        loginForm.reset();

    });


// =====================================
// UPDATE DASHBOARD STATISTICS
// =====================================

function updateStatistics() {

    document.getElementById("totalCount").textContent =
        announcements.length;

    document.getElementById("criticalCount").textContent =
        announcements.filter(a =>
            a.priority === "Critical"
        ).length;

    document.getElementById("unreadCount").textContent =
        announcements.filter(a =>
            !readAnnouncements.includes(a.id)
        ).length;

    document.getElementById("bookmarkCount").textContent =
        bookmarks.length;

}


// =====================================
// DISPLAY ANNOUNCEMENTS
// =====================================

function renderAnnouncements() {

    announcementList.innerHTML = "";

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedCategory =
        categoryFilter.value;

    const selectedPriority =
        priorityFilter.value;

    let filteredAnnouncements = announcements.filter(a => {

        const matchesSearch =
            a.title.toLowerCase().includes(searchText) ||
            a.description.toLowerCase().includes(searchText) ||
            a.department.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            a.category === selectedCategory;

        const matchesPriority =
            selectedPriority === "All" ||
            a.priority === selectedPriority;

        const matchesView =
            currentView === "all" ||
            (currentView === "bookmarks" &&
                bookmarks.includes(a.id)) ||
            (currentView === "unread" &&
                !readAnnouncements.includes(a.id)) ||
            (currentView === "read" &&
                readAnnouncements.includes(a.id));

        return matchesSearch &&
            matchesCategory &&
            matchesPriority &&
            matchesView;

    });

    // Display higher-priority announcements first
    const priorityOrder = {
        Critical: 1,
        High: 2,
        Medium: 3,
        Normal: 4
    };

    filteredAnnouncements.sort((a, b) =>
        priorityOrder[a.priority] -
        priorityOrder[b.priority]
    );

    document.getElementById("emptyMessage")
        .classList.toggle(
            "hidden",
            filteredAnnouncements.length !== 0
        );

    filteredAnnouncements.forEach(a => {

        const isBookmarked =
            bookmarks.includes(a.id);

        const isRead =
            readAnnouncements.includes(a.id);

        const card = document.createElement("article");

        card.className =
            `announcement-card priority-${a.priority}`;

        card.innerHTML = `
            <div class="card-top">
                <div>
                    <h3>${escapeHTML(a.title)}</h3>
                </div>

                <span class="priority-badge priority-${a.priority}">
                    ${a.priority}
                </span>
            </div>

            <p class="card-description">
                ${escapeHTML(a.description)}
            </p>

            <div class="card-meta">
                <span>Category: ${escapeHTML(a.category)}</span>
                <span>Department: ${escapeHTML(a.department)}</span>
                <span>Deadline: ${formatDate(a.deadline)}</span>
                <span>Published: ${formatDate(a.publishedDate)}</span>
            </div>

            <div class="card-actions">

                <button data-action="details" data-id="${a.id}">
                    View Details
                </button>

                <button
                    data-action="bookmark"
                    data-id="${a.id}"
                    class="${isBookmarked ? "saved" : ""}"
                >
                    ${isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
                </button>

                <button data-action="read" data-id="${a.id}">
                    ${isRead ? "Mark as Unread" : "Mark as Read"}
                </button>

            </div>

            ${isRead ?
                '<p class="read-label">✓ Read</p>' : ""
            }
        `;

        announcementList.appendChild(card);

    });

    updateStatistics();

}


// =====================================
// ESCAPE USER-FACING TEXT
// =====================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// =====================================
// DATE FORMATTING
// =====================================

function formatDate(date) {

    return new Date(date + "T00:00:00")
        .toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });

}


// =====================================
// SEARCH AND FILTERS
// =====================================

searchInput.addEventListener("input", renderAnnouncements);

categoryFilter.addEventListener("change", renderAnnouncements);

priorityFilter.addEventListener("change", renderAnnouncements);


// =====================================
// SIDEBAR NAVIGATION
// =====================================

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        document.querySelectorAll(".nav-link")
            .forEach(item => item.classList.remove("active"));

        this.classList.add("active");

        currentView = this.dataset.view;

        const titles = {
            all: "Latest Announcements",
            bookmarks: "Bookmarked Announcements",
            unread: "Unread Announcements",
            read: "Read Announcements"
        };

        document.getElementById("listTitle").textContent =
            titles[currentView];

        searchInput.value = "";
        categoryFilter.value = "All";
        priorityFilter.value = "All";

        renderAnnouncements();

    });

});


// =====================================
// BOOKMARK, READ AND DETAILS ACTIONS
// =====================================

announcementList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === "bookmark") {

        if (bookmarks.includes(id)) {

            bookmarks = bookmarks.filter(item => item !== id);

        } else {

            bookmarks.push(id);

        }

        saveBookmarks();
        renderAnnouncements();

    }


    if (action === "read") {

        if (readAnnouncements.includes(id)) {

            readAnnouncements =
                readAnnouncements.filter(item => item !== id);

        } else {

            readAnnouncements.push(id);

        }

        saveReadStatus();
        renderAnnouncements();

    }


    if (action === "details") {

        showDetails(id);

    }

});


// =====================================
// ANNOUNCEMENT DETAILS
// =====================================

function showDetails(id) {

    const a = announcements.find(item => item.id === id);

    if (!a) return;

    document.getElementById("modalDetails").innerHTML = `

        <span class="priority-badge priority-${a.priority}">
            ${a.priority} Priority
        </span>

        <h2>${escapeHTML(a.title)}</h2>

        <p>${escapeHTML(a.description)}</p>

        <p><strong>Category:</strong> ${escapeHTML(a.category)}</p>

        <p><strong>Department:</strong> ${escapeHTML(a.department)}</p>

        <p><strong>Deadline:</strong> ${formatDate(a.deadline)}</p>

        <p><strong>Published Date:</strong> ${formatDate(a.publishedDate)}</p>

    `;

    document.getElementById("detailsModal")
        .classList.remove("hidden");

    if (!readAnnouncements.includes(id)) {

        readAnnouncements.push(id);

        saveReadStatus();
        updateStatistics();

        // Update the card's read status when modal opens.
        renderAnnouncements();

    }

}


// =====================================
// CLOSE DETAILS MODAL
// =====================================

document.getElementById("closeModal")
    .addEventListener("click", function() {

        document.getElementById("detailsModal")
            .classList.add("hidden");

    });

document.getElementById("detailsModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            this.classList.add("hidden");
        }

    });


// =====================================
// INITIAL PAGE CHECK
// =====================================

if (
    sessionStorage.getItem("notifyhubStudentLoggedIn") === "true"
) {

    showDashboard();

} else {

    showLogin();

}
