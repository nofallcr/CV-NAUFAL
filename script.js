window.onscroll = () => {
    let nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
    } else {
        nav.style.boxShadow = "none";
    }
};

const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.8s ease-out";
    observer.observe(section);
});

const textElement = document.querySelector(".hero h1 span");
const text = "Naufal";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        textElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}

window.onload = typeEffect;

const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-links');

menu.addEventListener('click', function() {
    menuLinks.classList.toggle('active'); 
});

document.querySelectorAll('.nav-links li a').forEach(n => n.addEventListener('click', () => {
    menuLinks.classList.remove('active');
}));

const projectSlider = document.querySelector('.projects-slider');
const projectSlides = document.querySelectorAll('.project-slide');
const prevProject = document.querySelector('.slide-btn.prev');
const nextProject = document.querySelector('.slide-btn.next');
const projectDots = document.querySelector('.project-dots');

if (projectSlider && projectSlides.length && projectDots) {
    let currentProject = 0;

    projectSlides.forEach((_, slideIndex) => {
        const dot = document.createElement('button');
        dot.className = 'project-dot';
        dot.type = 'button';
        dot.setAttribute('aria-label', `Buka proyek ${slideIndex + 1}`);
        dot.addEventListener('click', () => showProject(slideIndex));
        projectDots.appendChild(dot);
    });

    const dots = document.querySelectorAll('.project-dot');

    function showProject(index) {
        currentProject = (index + projectSlides.length) % projectSlides.length;
        projectSlider.scrollTo({
            left: projectSlides[currentProject].offsetLeft,
            behavior: 'smooth'
        });
        updateDots();
    }

    function updateDots() {
        dots.forEach((dot, dotIndex) => {
            dot.classList.toggle('active', dotIndex === currentProject);
        });
    }

    prevProject?.addEventListener('click', () => showProject(currentProject - 1));
    nextProject?.addEventListener('click', () => showProject(currentProject + 1));

    projectSlider.addEventListener('scroll', () => {
        const slideWidth = projectSlider.clientWidth;
        currentProject = Math.min(
            projectSlides.length - 1,
            Math.max(0, Math.round(projectSlider.scrollLeft / slideWidth))
        );
        updateDots();
    });

    updateDots();
}
