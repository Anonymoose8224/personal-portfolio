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