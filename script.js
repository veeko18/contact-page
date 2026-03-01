// Get the burger button and menu
const burger = document.getElementById('burger');
const navMenu = document.getElementById('nav-menu');

// Add click event listener to burger button
burger.addEventListener('click', () => {
    // Toggle the 'active' class on the nav menu to show/hide it
    navMenu.classList.toggle('active');
});