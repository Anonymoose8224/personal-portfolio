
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
navButton?.addEventListener('click', () => {
    mainNav.classList.toggle('hidden');
});


//PROJECTS NAVIGATION BUTTONS
const toProductManagementButton = document.getElementById("productmanagement-button");
const toShopWebsiteButton = document.getElementById("shopwebsite-button");
const toTimeTableButton = document.getElementById("timetable-button");
const toFragmentumButton = document.getElementById("fragmentum-button");
const toLearningTheRoomButton = document.getElementById("learningtheroom-button");
const toWitchGameButton = document.getElementById("witchgame-button");
const toArtistDatabaseButton = document.getElementById("artistdatabase-button");

toProductManagementButton?.addEventListener('click', () => {
    window.location.href = 'projects/project-01/index.html';
});
toShopWebsiteButton?.addEventListener('click', () => {
    window.location.href = 'projects/project-02/index.html';
});
toTimeTableButton?.addEventListener('click', () => {
    window.location.href = 'projects/project-03/index.html';
});
toFragmentumButton?.addEventListener('click', () => {
    window.location.href = 'projects/additional-projects/project-04/index.html';
});
toLearningTheRoomButton?.addEventListener('click', () => {
    window.location.href = 'projects/additional-projects/project-05/index.html';
});
toWitchGameButton?.addEventListener('click', () => {
    window.location.href = 'projects/additional-projects/project-06/index.html';
});
toArtistDatabaseButton?.addEventListener('click', () => {
    window.location.href = 'projects/additional-projects/project-07/index.html';
});