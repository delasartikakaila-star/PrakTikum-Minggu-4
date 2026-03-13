document.addEventListener("DOMContentLoaded", function () {

const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

// cek localStorage
if(localStorage.getItem("darkMode") === "enabled"){
    body.classList.add("dark-mode");
    darkToggleBtn.textContent = "☀️ Light Mode";
}

darkToggleBtn.addEventListener('click', function() {

    body.classList.toggle('dark-mode');

    if(body.classList.contains('dark-mode')){
        darkToggleBtn.textContent = "☀️ Light Mode";
        localStorage.setItem("darkMode","enabled");
    } else {
        darkToggleBtn.textContent = "🌙 Dark Mode";
        localStorage.setItem("darkMode","disabled");
    }

});

});

console.log("tombol diklik");

// STICKY NAVBAR
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function(){

if(window.scrollY > 50){
navbar.classList.add("navbar-scrolled");
}else{
navbar.classList.remove("navbar-scrolled");
}

});

// SMOOTH SCROLL
const navLinks = document.querySelectorAll('.navbar a');

navLinks.forEach(function(link){

link.addEventListener("click", function(e){

e.preventDefault();

const targetId = this.getAttribute("href");

const targetSection = document.querySelector(targetId);

targetSection.scrollIntoView({
behavior: "smooth"
});

});

});

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
});