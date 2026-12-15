
//CHANGING PAGES BUTTONS
const backToIndexButton = document.getElementById('back-to-index');
const toAboutButton = document.getElementById('index-about-button');
const toSkillsButton = document.getElementById('index-skills-button');
const toProjectsButton = document.getElementById('index-projects-button');
const toContactButton = document.getElementById('index-contact-button');

backToIndexButton?.addEventListener('click', () => {
    window.location.href = 'index.html';
});
toAboutButton?.addEventListener('click', () => {
    window.location.href = 'about.html';
});
toSkillsButton?.addEventListener('click', () => {
    window.location.href = 'skills.html';
});
toProjectsButton?.addEventListener('click', () => {
    window.location.href = 'projects.html';
});
toContactButton?.addEventListener('click', () => {
    window.location.href = 'contact.html';
});


//MANAGING BRIGHTNESS BUTTON
const modeButton = document.getElementById('brightness-button');
const body = document.body;
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
}
modeButton?.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
})


//MAKING NAV INVISIBLE AND VISIBLE
const navButton = document.getElementById('nav-button');
const mainNav = document.getElementById('main-nav');
const mobileQuery = window.matchMedia('(max-width: 768px)');

navButton?.addEventListener('click', () => {
    if (!mobileQuery.matches) return;
    const isHidden = mainNav.classList.toggle('hidden');
    navButton.setAttribute('aria-expanded', String(!isHidden));
});

// Close the menu when switching between mobile and desktop
mobileQuery.addEventListener('change', () => {
    mainNav.classList.add('hidden');
    navButton?.setAttribute('aria-expanded', 'false');
});


//PROJECTS NAVIGATION BUTTONS
const toProductManagementButton = document.getElementById("productmanagement-button");
const toShopWebsiteButton = document.getElementById("shopwebsite-button");
const toTimeTableButton = document.getElementById("timetable-button");
const toFragmentumButton = document.getElementById("fragmentum-button");
const toLearningTheRoomButton = document.getElementById("learningtheroom-button");
const toWitchGameButton = document.getElementById("witchgame-button");

toProductManagementButton?.addEventListener('click', () => {
    window.location.href = 'projects/project-01/productmanagement.html';
});
toShopWebsiteButton?.addEventListener('click', () => {
    window.location.href = 'projects/project-02/responsiveshop.html';
});
toTimeTableButton?.addEventListener('click', () => {
    window.location.href = 'projects/project-03/timetable.html';
});
toFragmentumButton?.addEventListener('click', () => {
    window.location.href = 'projects/additional-projects/project-04/fragmentum.html';
});
toLearningTheRoomButton?.addEventListener('click', () => {
    window.location.href = 'projects/additional-projects/project-05/learningtheroom.html';
});
toWitchGameButton?.addEventListener('click', () => {
    window.location.href = 'projects/additional-projects/project-06/witchgame.html';
});

//SHOW/HIDE SECTIONS WHEN CLICKING THE SUBTITLE
document.querySelectorAll('.section-toggle').forEach((toggle) => {
    const section = toggle.parentElement;
    section.classList.add('collapsed');
    toggle.setAttribute('aria-expanded', 'false');

    function toggleSection() {
        const isCollapsed = section.classList.toggle('collapsed');
        toggle.setAttribute('aria-expanded', String(!isCollapsed));
    }

    toggle.addEventListener('click', toggleSection);
    toggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleSection();
        }
    });
});


//SITE OPENING CODE
document.getElementById('productmanagement-button-site')?.addEventListener('click', () => {
    window.open('https://anonymoose8224.github.io/Product-Management/', '_blank');
});
document.getElementById('productmanagement-button-link')?.addEventListener('click', () => {
    window.open('https://github.com/Anonymoose8224/Product-Management', '_blank');
});
document.getElementById('shopwebsite-button-site')?.addEventListener('click', () => {
    window.open('https://anonymoose8224.github.io/ResponsiveShop/', '_blank');
});
document.getElementById('shopwebsite-button-link')?.addEventListener('click', () => {
    window.open('https://github.com/Anonymoose8224/ResponsiveShop', '_blank');
});
document.getElementById('timetable-button-site')?.addEventListener('click', () => {
    window.open('https://anonymoose8224.github.io/TimeTable/', '_blank');
});
document.getElementById('timetable-button-link')?.addEventListener('click', () => {
    window.open('https://github.com/Anonymoose8224/TimeTable', '_blank');
});
document.getElementById('learningtheroom-button-link')?.addEventListener('click', () => {
    window.open('https://github.com/Anonymoose8224/Lazyspresso-Learning_The_Room', '_blank');
});