
// AQUARIA Home Page JavaScript

document.addEventListener("DOMContentLoaded", () => {

    // Smooth navigation for internal page links
    const links = document.querySelectorAll('a[href]');

    links.forEach(link => {
        link.addEventListener("mouseenter", () => {
            link.style.transition = "0.3s";
        });
    });

    // Welcome message in browser console
    console.log("Welcome to AQUARIA - Discover the underwater world!");

});