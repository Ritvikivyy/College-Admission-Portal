
// Course Data

const courses = [
    {
        id: 1,
        name: "B.Tech",
        duration: "4 Years",
        eligibility: "12th with PCM",
        description: "Bachelor of Technology"
    },
    {
        id: 2,
        name: "BCA",
        duration: "3 Years",
        eligibility: "12th Pass",
        description: "Bachelor of Computer Applications"
    },
    {
        id: 3,
        name: "BBA",
        duration: "3 Years",
        eligibility: "12th Pass",
        description: "Bachelor of Business Administration"
    },
    {
        id: 4,
        name: "MBA",
        duration: "2 Years",
        eligibility: "Graduation",
        description: "Master of Business Administration"
    },
    {
        id: 5,
        name: "B.Com",
        duration: "3 Years",
        eligibility: "12th Pass",
        description: "Bachelor of Commerce"
    }
];


// Display Courses

function showCourses(list = courses) {

    const container = document.getElementById("courseList");

    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = "<p>No course found.</p>";
        return;
    }

    container.innerHTML = list.map(course => `
        <div class="card">

            <h3>${course.name}</h3>

            <p>${course.description}</p>

            <p>Duration: ${course.duration}</p>

            <p>Eligibility: ${course.eligibility}</p>

            <button onclick="selectCourse('${course.name}')">
                Apply Now
            </button>

        </div>
    `).join("");
}


// Search Courses

function searchCourses() {

    const searchValue = document
        .getElementById("courseSearch")
        .value.toLowerCase()
        .trim();

    const filteredCourses = courses.filter(course => {

        return course.name.toLowerCase().includes(searchValue) ||
               course.description.toLowerCase().includes(searchValue);

    });

    showCourses(filteredCourses);
}


// Reset Course Search

function resetCourses() {

    document.getElementById("courseSearch").value = "";

    showCourses();
}


// Select Course and Open Admission Page

function selectCourse(courseName) {

    window.location.href =
        "admission.html?course=" + encodeURIComponent(courseName);
}


// Submit Admission Form

function submitAdmission(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();

    const email = document.getElementById("studentEmail").value.trim();

    const phone = document.getElementById("studentPhone").value.trim();

    const course = document.getElementById("studentCourse").value;

    const message = document.getElementById("admissionMessage");

    if (!name || !email || !phone || !course) {

        message.textContent = "Please fill all the details.";

        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {

        message.textContent = "Please enter a valid 10 digit mobile number.";

        return;
    }

    message.textContent =
        "Thank you " + name +
        "! Your demo admission application for " +
        course + " has been submitted successfully.";

    document.getElementById("admissionForm").reset();
}


// Submit Contact Form

function submitContact(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();

    const message = document.getElementById("contactResponse");

    if (!name) {

        message.textContent = "Please enter your name.";

        return;
    }

    message.textContent =
        "Thank you " + name + "! Your demo enquiry has been submitted.";

    document.getElementById("contactForm").reset();
}


// Run Functions When Page Loads

document.addEventListener("DOMContentLoaded", function () {

    // Show Courses

    showCourses();


    // Search Using Enter Key

    const searchInput = document.getElementById("courseSearch");

    if (searchInput) {

        searchInput.addEventListener("keyup", function(event) {

            if (event.key === "Enter") {
                searchCourses();
            }

        });

    }


    // Admission Form

    const admissionForm = document.getElementById("admissionForm");

    if (admissionForm) {

        admissionForm.addEventListener("submit", submitAdmission);

        // Get selected course from URL

        const parameters = new URLSearchParams(window.location.search);

        const selectedCourse = parameters.get("course");

        if (selectedCourse) {

            document.getElementById("studentCourse").value =
                selectedCourse;

        }

    }


    // Contact Form

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", submitContact);

    }

});
