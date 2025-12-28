'use strict';

/**
 * navbar toggle
 */

const navToggleBtn = document.querySelector("[data-nav-toggle-btn]");
const header = document.querySelector("[data-header]");

navToggleBtn.addEventListener("click", function () {
  this.classList.toggle("active");
  header.classList.toggle("active");
});

 

/**
 * show go top btn when scroll window to 500px
 */

const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {
  window.scrollY >= 500 ? goTopBtn.classList.add("active")
    : goTopBtn.classList.remove("active");
});

/**
 * Initialize AOS (Animate On Scroll)
 */
AOS.init({
  duration: 800, // Animation duration in milliseconds
  easing: 'ease-in-out', // Animation easing
  once: false, // Whether animation should happen only once - while scrolling down
  mirror: true, // Whether elements should animate out while scrolling past them
  offset: 100, // Offset (in px) from the original trigger point
});