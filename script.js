const loginForm = document.getElementById('loginForm');
const loginPage = document.getElementById('loginPage');
const portfolioPage = document.getElementById('portfolioPage');
const error = document.getElementById('error');

window.onload = function () {
  if (localStorage.getItem('loggedIn') === 'true') {
    showPortfolio();
  }
};

loginForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const phone = document.getElementById('phone').value;

  if (/^[0-9]{10}$/.test(phone)) {
    localStorage.setItem('loggedIn', 'true');
    showPortfolio();
  } else {
    error.textContent = 'Please enter a valid 10-digit phone number';
  }
});

function showPortfolio() {
  loginPage.style.display = 'none';
  portfolioPage.style.display = 'block';
}

function logout() {
  localStorage.removeItem('loggedIn');
  portfolioPage.style.display = 'none';
  loginPage.style.display = 'block';
}
