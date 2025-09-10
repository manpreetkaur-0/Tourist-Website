// Toggle between the login and signup forms
document.getElementById('go-to-signup').addEventListener('click', function() {
    document.getElementById('login-form').parentElement.classList.remove('show-login');
    document.getElementById('login-form').parentElement.classList.add('show-signup');
});

document.getElementById('go-to-login').addEventListener('click', function() {
    document.getElementById('signup-form').parentElement.classList.remove('show-signup');
    document.getElementById('signup-form').parentElement.classList.add('show-login');
});
