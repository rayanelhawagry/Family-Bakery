"use strict";

const BREAKPOINT = 1000;

const navbar = document.querySelector('.navbar');
const logo = document.querySelector('#logo');
const navLinks = document.querySelectorAll('.navLink');
const menuToggle = document.querySelector('#menuToggle');
const navLinksWrapper = document.querySelector('#navLinks');
const menuIcon = menuToggle.querySelector('i');

let isSolid = null;       // current navbar state (null = not applied yet)
let linkColor = 'white';  // current link color, used by the hover handlers


// ---------- Navbar Styles ----------
function setNavbarSolid(solid) {
    if (solid === isSolid) return; // nothing changed, skip DOM writes
    isSolid = solid;

    if (solid) {
        navbar.style.cssText = 'background-color: white; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05)';
        logo.src = './images/bakery-logo (dark).png';
        linkColor = 'black';
    } else {
        navbar.style.cssText = `
            background-color: transparent;
            box-shadow: none;
            padding-top: 1rem;
            padding-bottom: 1rem;`;
        logo.src = './images/bakery-logo (light).png';
        linkColor = 'white';
    }

    navLinks.forEach((link) => {
        link.style.color = linkColor;
    });
}

function updateNavbar() {
    // Solid on small screens, or whenever the page is scrolled
    setNavbarSolid(window.innerWidth <= BREAKPOINT || window.scrollY > 0);
}

// Hover listeners are added once, and read the current color
navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
        link.style.color = '#8E7754';
    });
    link.addEventListener('mouseleave', () => {
        link.style.color = linkColor;
    });
});

updateNavbar();
window.addEventListener('scroll', updateNavbar);


// ---------- Mobile Menu ----------
function setMenu(open) {
    navLinksWrapper.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', open);
    menuIcon.classList.toggle('fa-bars', !open);
    menuIcon.classList.toggle('fa-xmark', open);
}

menuToggle.addEventListener('click', () => {
    setMenu(!navLinksWrapper.classList.contains('active'));
});

// Close the menu after clicking a link
navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
});


// ---------- Resize ----------
window.addEventListener('resize', () => {
    updateNavbar();
    if (window.innerWidth > BREAKPOINT) setMenu(false);
});
