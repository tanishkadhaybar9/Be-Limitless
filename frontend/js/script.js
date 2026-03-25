
function showPage(page) {
    document.querySelectorAll('.page-content').forEach(function (content) {
        content.classList.add('hidden');
    });
    document.getElementById(page + '-page').classList.remove('hidden');
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
}

// Handle Register Form
function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const address = document.getElementById('address').value;
    const disability = document.getElementById('disability').value;
    const additionalInfo = document.getElementById('additionalInfo').value;

    fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, address, disability, additionalInfo })
    })
        .then(res => res.json())
        .then(data => {
            console.log('Register success:', data);
            window.location.href = 'resources.html';
        })
        .catch(err => console.error('Register error:', err));
}

// Handle Login Form
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
        .then(res => res.json())
        .then(data => {
            console.log('Login success:', data);
            window.location.href = 'resources.html';
        })
        .catch(err => console.error('Login error:', err));
}

function showResourceDetail(detail) {
    console.log('Resource detail clicked:', detail);
}
