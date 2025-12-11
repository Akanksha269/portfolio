// -------------------------------
// SOCIAL LINKS REDIRECTION
// -------------------------------
document.addEventListener("DOMContentLoaded", function () {

    // GitHub link
    const github = document.getElementById("githubLink");
    if (github) {
        github.addEventListener("click", function (e) {
            e.preventDefault();
            window.open("https://github.com/Akanksha269", "_blank");
        });
    }

    // LinkedIn link
    const linkedin = document.getElementById("linkedinLink");
    if (linkedin) {
        linkedin.addEventListener("click", function (e) {
            e.preventDefault();
            window.open("https://www.linkedin.com/in/akankshaulli/", "_blank");
        });
    }

    // Resume link (ADD YOUR RESUME URL HERE)
    const resume = document.getElementById("resumeLink");
    if (resume) {
        resume.addEventListener("click", function (e) {
            e.preventDefault();
            window.open("your-resume-url.pdf", "_blank"); 
        });
    }

});


// -------------------------------
// CONTACT FORM (OPTIONAL)
// If you're planning email sending later
// -------------------------------
function sendMail(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Please fill all fields.");
        return false;
    }

    alert("Thank you! Your message has been submitted.");

    return true;
}
