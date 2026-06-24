$(document).ready(function () {
    console.log('Document is ready');
    // this section design by taimoor
    // Sidebar toggle button click handler
    $('#sidebar-icon button').on('click', function () {
        const menu = $('#mobile-menu');

        menu.toggle();
    });

    // Visitor count 
    let count = localStorage.getItem('visitorCount') || 0;
    count++;
    localStorage.setItem('visitorCount', count);
    $('#visitor-count').text(count);

    // Continuous scrolling ticker
    function updateTicker() {
        const now = new Date();
        $('#ticker').text(`Current Date: ${now.toDateString()} | Time: ${now.toLocaleTimeString()}`);
    }
    updateTicker();
    setInterval(updateTicker, 1000);

    // Open product details function
    window.openProductDetails = function (title, description) {
        const modalContent = `
            <div class="modal" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${title}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <p>${description}</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        $(modalContent).modal('show');
    };
});
function openProductModal(modalId) {
    $('#' + modalId).modal('show');
}

document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear previous errors
    document.querySelectorAll(".error").forEach(function (element) {
        element.textContent = "";
    });

    let isValid = true;

    // Validate Name
    const name = document.getElementById("name").value.trim();
    const namePattern = /^[a-zA-Z\s]+$/; // Only alphabets and spaces allowed
    if (!name) {
        isValid = false;
        document.getElementById("nameError").textContent = "Please fill this section. Name is required.";
    } else if (name.length < 5) {
        isValid = false;
        document.getElementById("nameError").textContent = "Please enter a proper name! (at least 5 characters).";
    } else if (!namePattern.test(name)) {
        isValid = false;
        document.getElementById("nameError").textContent = "Name must contain only alphabets and spaces.";
    }

    // Validate Email
    const email = document.getElementById("email").value.trim();
    const emailPattern1 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        isValid = false;
        document.getElementById("emailError").textContent = "Please fill this section. Email is required.";
    } else if (!emailPattern1.test(email)) {
        isValid = false;
        document.getElementById("emailError").textContent = "Invalid email format.";
    }

    // Validate Subject
    const subject = document.getElementById("subject").value.trim();
    if (!subject) {
        isValid = false;
        document.getElementById("subjectError").textContent = "Please fill this section. Subject is required.";
    } else if (subject.length < 5) {
        isValid = false;
        document.getElementById("subjectError").textContent = "Please enter a strong subject (at least 5 characters).";
    }

    // Validate Message
    const message = document.getElementById("message").value.trim();
    if (!message) {
        isValid = false;
        document.getElementById("messageError").textContent = "Please fill this section. Message is required.";
    } else if (message.length < 12) {
        isValid = false;
        document.getElementById("messageError").textContent = "Message must be at least 12 characters long.";
    }

    if (isValid) {
        // Show the popup
        document.getElementById("overlay").style.display = "block";
        const popup = document.getElementById("popup");
        popup.style.display = "block";

        // Automatically hide the popup after 3 seconds
        setTimeout(function () {
            popup.style.display = "none";
            document.getElementById("overlay").style.display = "none";
        }, 3000);

        // Clear the form
        document.getElementById("contactForm").reset();
    }
});

// this section design by abdulnaffay
// information section
// Toggle the visibility of content
document.getElementById('toggleBtn').addEventListener('click', function () {
    var longContent = document.querySelector('.long-content');
    var button = document.getElementById('toggleBtn');

    if (longContent.style.display === 'none') {
        longContent.style.display = 'block';
        button.textContent = 'See More'; // Change button text
    }
    else {
        longContent.style.display = 'none';
        button.textContent = 'See Less'; // Change button text back
    }
});

// End











