// Complete JS By Abdul Ghaffar
document.addEventListener("DOMContentLoaded", function () {
    const whatsappButton = document.getElementById("whatsapp-chat");
    const autoReplyChat = document.getElementById("auto-reply-chat");
    const closeChat = document.getElementById("close-chat");

    // Show the auto-reply chatbox 2 seconds after the page loads
    setTimeout(() => {
        autoReplyChat.style.display = "block";
    }, 2000);

    // Close the auto-reply chatbox when the close button is clicked
    closeChat.addEventListener("click", function () {
        autoReplyChat.style.display = "none";
    });

    // Add hover effect to WhatsApp button
    whatsappButton.addEventListener("mouseover", function () {
        whatsappButton.style.transform = "scale(1.1)";
    });
    whatsappButton.addEventListener("mouseout", function () {
        whatsappButton.style.transform = "scale(1)";
    });

    // Update WhatsApp link dynamically with time-based greeting
    const currentHour = new Date().getHours();
    let greeting = "Hello";
    if (currentHour >= 6 && currentHour < 12) {
        greeting = "Good Morning";
    } else if (currentHour >= 12 && currentHour < 18) {
        greeting = "Good Afternoon";
    } else if (currentHour >= 18) {
        greeting = "Good Evening";
    }

    const whatsappLink = document.querySelector("#whatsapp-chat a");
    whatsappLink.href = `https://wa.me/923332307321?text=${encodeURIComponent(
        `${greeting} Bakerz Bite, I would like to inquire about your products!`
    )}`;
});