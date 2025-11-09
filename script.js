// Function to handle the interaction logic
function handleButtonClick() {
    // 1. Get the elements we want to manipulate
    const messageElement = document.getElementById('message');
    const bodyElement = document.body;
    const buttonElement = document.getElementById('colorChangeButton');

    // 2. Change the text content of the message
    if (messageElement.textContent === "Click the button below to see some interaction!") {
        messageElement.textContent = "Wow! The page and text changed!";
        buttonElement.textContent = "Reset";
    } else {
        messageElement.textContent = "Click the button below to see some interaction!";
        buttonElement.textContent = "Click Me";
    }

    // 3. Toggle a CSS class on the body for a visual change
    // This will toggle the background color and text color defined in style.css
    bodyElement.classList.toggle('active-state');
    messageElement.classList.toggle('active-state');
}

// 4. Wait for the entire page (DOM) to load before attaching the event listener
document.addEventListener('DOMContentLoaded', () => {
    // Get the button element
    const button = document.getElementById('colorChangeButton');

    // Attach the function to the button's click event
    button.addEventListener('click', handleButtonClick);
});