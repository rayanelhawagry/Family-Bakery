"use strict";


let windowScroll = window.scrollY;
let windowWidth = window.innerWidth;
let navbar = document.querySelector('.navbar');
let logo = document.querySelector('#logo');
let navLinks = document.querySelectorAll('.navLink');


// windowScroll > 0
function navbarStylesWhenScroll() {
    navbar.style.cssText = 'background-color: white; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05)';
    logo.src = './images/bakery-logo (dark).png';
    navLinks.forEach((link) => {
        link.style.cssText = 'color: black';
        link.addEventListener('mouseenter', () => {
            link.style.cssText = 'color: #8E7754';
        });
        link.addEventListener('mouseleave', () => {
            link.style.cssText = 'color: black';
        });
    });
};

// windowScroll = 0
function navbarStylesWhenZero() {
    navbar.style.cssText = `
    background-color: transparent;
    box-shadow: none;
    padding-top: 1rem;
    padding-bottom: 1rem;`;
    logo.src = './images/bakery-logo (light).png';
    navLinks.forEach((link) => {
        link.style.cssText = 'color: white';
        link.addEventListener('mouseenter', () => {
            link.style.cssText = 'color: #8E7754';
        });
        link.addEventListener('mouseleave', () => {
            link.style.cssText = 'color: white';
        });
    });
};


if (windowWidth <= 1000 || (windowWidth <= 1000 && windowScroll == 0))
    navbarStylesWhenScroll();
else {
    if (windowScroll > 0)
        navbarStylesWhenScroll();
    else
        navbarStylesWhenZero();
};


window.addEventListener('scroll', () => {
    let currentWindowScroll = window.scrollY;

    if (currentWindowScroll > 0)
        navbarStylesWhenScroll();
    else {
        if (windowWidth <= 1000)
            navbarStylesWhenScroll();
        else
            navbarStylesWhenZero();
    }
});


window.addEventListener('resize', () => {
    let currentWindowWidth = window.innerWidth;

    if (currentWindowWidth <= 1000 || (currentWindowWidth <= 1000 && currentWindowScroll == 0))
        navbarStylesWhenScroll();
    else {
        if (windowScroll > 0)
            navbarStylesWhenScroll();
        else
            navbarStylesWhenZero();
    }
});


// ---------- Mobile Menu Toggle ----------
const menuToggle = document.querySelector('#menuToggle');
const navLinksWrapper = document.querySelector('#navLinks');
const menuIcon = menuToggle.querySelector('i');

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

// Close the menu if the screen grows past the breakpoint
window.addEventListener('resize', () => {
    if (window.innerWidth > 1000) setMenu(false);
});
