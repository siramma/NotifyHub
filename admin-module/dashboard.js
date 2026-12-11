
// Check admin login
if (sessionStorage.getItem("notifyhubAdmin") !== "true") {
    window.location.href = "index.html";
}

// Get HTML elements
const announcementForm = document.getElementById("announcementForm");
const announcementList = document.getElementById("announcementList");

const totalCount = document.getElementById("totalCount");
const criticalCount = document.getElementById("criticalCount");
const normalCount = document.getElementById("normalCount");

const editId = document.getElementById("editId");
const formHeading = document.getElementById("formHeading");
const cancelEdit = document.getElementById("cancelEdit");

// Load saved announcements
let announcements = JSON.parse(
    localStorage.getItem("notifyhubAnnouncements") || "[]"
);

// Save announcements
function saveAnnouncements() {
    localStorage.setItem(
        "notifyhubAnnouncements",
        JSON.stringify(announcements)
    );
}

// Safely display user-entered text
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

// Display announcements
function displayAnnouncements() {

    announcementList.innerHTML = "";

    // Update dashboard statistics
    totalCount.textContent = announcements.length;

    criticalCount.textContent = announcements.filter(
        item => item.priority === "Critical"
    ).length;

    normalCount.textContent = announcements.filter(
        item => item.priority === "Normal"
    ).length;

    if (announcements.length === 0) {
        announcementList.innerHTML = `
            <div class="empty-message">
                <h3>No announcements yet</h3>
                <p>Create your first announcement using the form above.</p>
            </div>
        `;
        return;
    }

    // Display newest announcements first
    const sortedAnnouncements = [...announcements].reverse();

    sortedAnnouncements.forEach(function(item) {

        const card = document.createElement("div");

        card.className = `announcement-card ${item.priority.toLowerCase()}`;

        card.innerHTML = `
            <div class="announcement-header">
                <div>
                    <h3>${escapeHTML(item.title)}</h3>
                    <span class="priority-badge priority-${item.priority.toLowerCase()}">
                        ${escapeHTML(item.priority)} Priority
                    </span>
                </div>
            </div>

            <p>${escapeHTML(item.description).replace(/\n/g, "<br>")}</p>

            <div class="announcement-details">
                <span>Category: ${escapeHTML(item.category)}</span>
                <span>Department: ${escapeHTML(item.department)}</span>
                <span>Deadline: ${escapeHTML(item.deadline)}</span>
            </div>

            <div class="card-actions">
                <button class="edit-btn" data-id="${item.id}">
                    Edit
                </button>

                <button class="delete-btn" data-id="${item.id}">
                    Delete
                </button>
            </div>
        `;

        announcementList.appendChild(card);
    });
}

// Create or update announcement
announcementForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const category = document.getElementById("category").value;
    const department = document.getElementById("department").value;
    const priority = document.getElementById("priority").value;
    const deadline = document.getElementById("deadline").value;

    // Check deadline
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(deadline + "T00:00:00");

    if (selectedDate < today) {
        alert("Please select today or a future deadline.");
        return;
    }

    if (!title || !description) {
        alert("Please fill in all required fields.");
        return;
    }

    const existingId = editId.value;

    if (existingId) {

        // Update existing announcement
        const index = announcements.findIndex(
            item => item.id === existingId
        );

        if (index !== -1) {
            announcements[index] = {
                ...announcements[index],
                title,
                description,
                category,
                department,
                priority,
                deadline
            };
        }

        alert("Announcement updated successfully!");

    } else {

        // Create new announcement
        const newAnnouncement = {
            id: crypto.randomUUID(),
            title,
            description,
            category,
            department,
            priority,
            deadline,
            createdAt: new Date().toISOString()
        };

        announcements.push(newAnnouncement);

        alert("Announcement published successfully!");
    }

    // Save and refresh
    saveAnnouncements();
    displayAnnouncements();

    // Reset form
    resetForm();

    // Show announcement section
    document.getElementById("announcements").scrollIntoView({
        behavior: "smooth"
    });
});

// Edit announcement
announcementList.addEventListener("click", function(event) {

    const id = event.target.dataset.id;

    if (!id) return;

    // Edit button
    if (event.target.classList.contains("edit-btn")) {

        const item = announcements.find(
            announcement => announcement.id === id
        );

        if (!item) return;

        document.getElementById("title").value = item.title;
        document.getElementById("description").value = item.description;
        document.getElementById("category").value = item.category;
        document.getElementById("department").value = item.department;
        document.getElementById("priority").value = item.priority;
        document.getElementById("deadline").value = item.deadline;

        editId.value = item.id;

        formHeading.textContent = "Edit Announcement";
        announcementForm.querySelector(
            'button[type="submit"]'
        ).textContent = "Update Announcement";

        cancelEdit.classList.remove("hidden");

        document.getElementById("create").scrollIntoView({
            behavior: "smooth"
        });
    }

    // Delete button
    if (event.target.classList.contains("delete-btn")) {

        const confirmed = confirm(
            "Are you sure you want to delete this announcement?"
        );

        if (confirmed) {

            announcements = announcements.filter(
                item => item.id !== id
            );

            saveAnnouncements();
            displayAnnouncements();

            alert("Announcement deleted successfully!");
        }
    }
});

// Reset form
function resetForm() {

    announcementForm.reset();

    editId.value = "";

    formHeading.textContent = "Create Announcement";

    announcementForm.querySelector(
        'button[type="submit"]'
    ).textContent = "Publish Announcement";

    cancelEdit.classList.add("hidden");
}

// Cancel editing
cancelEdit.addEventListener("click", resetForm);

// Logout
document.getElementById("logoutBtn").addEventListener("click", function() {

    const confirmed = confirm("Are you sure you want to logout?");

    if (confirmed) {
        sessionStorage.removeItem("notifyhubAdmin");
        window.location.href = "index.html";
    }
});

// Display saved announcements when page loads
displayAnnouncements();
