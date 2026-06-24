(function () {
    emailjs.init({
        publicKey: "PI4acpHMOzav4JhHS",
    });
})();

function sendMail() {
    var name = document.getElementById('name').value
    var email = document.getElementById('email').value
    var subject = document.getElementById('subject').value
    var message = document.getElementById('message').value


    var details = {
        name: name,
        email: email,
        subject: subject,
        message: message,
    }
    var serviceid = 'service_x38y6cf'
    var templateid = 'template_f3l2mbo'

    if (name == '' || email == '' || subject == '' || message == '') {
        Toastify({
            text: "Please fill all the blanks properly!",
            duration: 5000,
            newWindow: true,
            close: true,
            gravity: "top", // top or bottom
            position: "center", // left, center or right
            stopOnFocus: true, // Prevents dismissing of toast on hover
            style: {
                background: "linear-gradient(to right, brown , brown)",
            },
            onClick: function () { } // Callback after click
        }).showToast();
    }
    else {
        if (message.length > 12 && subject.length > 5 && name.length > 5) {
            if (email.includes("@gmail.com")) {
                emailjs.send(serviceid, templateid, details)
            }
        }
    }
}