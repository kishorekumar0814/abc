// Find the button and the content section in the HTML
const button = document.querySelector('.btn');
const contentBox = document.querySelector('.content');

// Add an "Event Listener" to wait for a click
button.addEventListener('click', function() {
    
    // 1. Change the background color of the content box
    contentBox.style.backgroundColor = '#e1f5fe';

    // 2. Change the text inside the button
    button.textContent = "Done!";

    // 3. Pop up a simple alert
    alert("JavaScript is working!");
    
    // 4. Log a message to the browser console (Press F12 to see it)
    console.log("The button was clicked!");
});

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevents the page from reloading
        alert("Thanks for reaching out! I'll get back to you soon.");
    });
}