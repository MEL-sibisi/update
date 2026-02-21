const buttons = document.querySelectorAll('.product button');

// Add event listener to each button
buttons.forEach(button => {
  button.addEventListener('click', () => {
    // Get the product details
    const productName = button.parentNode.querySelector('.product-name').textContent;
    const productPrice = button.parentNode.querySelector('.product-price').textContent;

    // WhatsApp number (replace with your client's number)
    const phoneNumber = '+27782894950'; // Make sure to include the country code

    // Message to be sent
    const message = `I'm interested in ordering ${productName} for ${productPrice}`;

    // URL to open WhatsApp
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(url, '_blank');
  });
});


function toggleText(button) {
  const text = button.previousElementSibling; // gets the paragraph above the button
  text.classList.toggle('expanded');
  
  if (text.classList.contains('expanded')) {
    button.textContent = 'Show less';
  } else {
    button.textContent = 'Show more';
  }
}
 

const readingBtn = document.querySelectorAll('.reading-btn');

readingBtn.forEach(reading => {
  reading.addEventListener('click', () => {
    // Get the product details
    const readingType = reading.parentNode.querySelector('.reading-type').textContent;
    const readingDuration = reading.parentNode.querySelector('.reading-duration').textContent;

    // WhatsApp number (replace with your client's number)
    const phoneNumber = '+27782894950'; // Make sure to include the country code

    // Message to be sent
    const message = `I'm interested in booking for ${readingType} for ${readingDuration}`;

    // URL to open WhatsApp
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(url, '_blank');
  });
});

const burgerBtn = document.querySelector('.burger-btn');
const navMenu = document.querySelector('.nav-menu');

burgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('show');
});