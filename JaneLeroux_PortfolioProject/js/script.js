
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


//FORM SUBMISSION
const form = document.getElementById('form-contact');
function hideAllMessages() {
    document.querySelectorAll('.error, .success').forEach((el) => {
        el.hidden = true;
    });
}
form.addEventListener('reset', () => {
  hideAllMessages();
});
form.addEventListener('submit', (event) => {
    event.preventDefault();
    let isValid = true;
    hideAllMessages();
    const fname = document.getElementById('fname').value.trim();
    const lname = document.getElementById('lname').value.trim();
    const email = document.getElementById('email').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    if (fname === '') {
    document.querySelector('.fname-err').hidden = false;
    isValid = false;
    }
    if (lname === '') {
        document.querySelector('.lname-err').hidden = false;
        isValid = false;
    }
    if (email == '') {
        document.querySelector('.email-err').hidden = false;
        isValid = false;
    } else if (!emailPattern.test(email)) {
        document.querySelector('.email-err-invalid').hidden = false;
        isValid = false;
    }
    if (subject === '') {
        document.querySelector('.subject-err').hidden = false;
        isValid = false;
    }
    if (message === '') {
        document.querySelector('.message-err').hidden = false;
        isValid = false;
    }
    if (isValid) {
        form.reset();
        document.querySelector('.button-succ').hidden = false;
    } else {
        document.querySelector('.button-err').hidden = false;
    }
});