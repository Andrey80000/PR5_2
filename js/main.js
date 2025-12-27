const modalAuth = document.querySelector('.modal-auth');
const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const buttonCloseAuth = document.querySelector('.close-auth');
const buttonLogin = document.querySelector('.button-login');
const userName = document.querySelector('.user-name');
const loginInput = document.querySelector('#login');

modalAuth.addEventListener('submit', function(event) {
    event.preventDefault();
});

buttonAuth.addEventListener('click', function() {
    modalAuth.classList.add('is-open');
    disableScroll();
    Auth();
});

buttonOut.addEventListener('click', function() {
    localStorage.removeItem('userLogin');
    loginInput.value = "";
    Auth();
})

modalAuth.addEventListener('click', function(event) {
    if (event.target.classList.contains('is-open')) {
        modalAuth.classList.remove('is-open');
        enableScroll();
    }
})

window.disableScroll = function() {
    document.body.dbScrollY = window.scrollY

    document.body.style.cssText = `
        position: fixed;
        top: ${-window.scrollY}px;
        left: 0;
        width: 100%;
        overflow: hidden;
        heigh: 100vh;
    `
}

window.enableScroll = function() {
    document.body.style.cssText = '';
    window.scroll({top: document.body.dbScrollY})
}

const Auth = () => {
    loginInput.removeAttribute('style');

    const check = () => {
        const login = localStorage.getItem('userLogin');
        if (login) {
            userName.style.display = 'block';
            buttonAuth.style.display = 'none';
            buttonOut.style.display = 'block';
            userName.textContent = login;
        } else {
            userName.style.display = 'none';
            buttonAuth.style.display = 'block';
            buttonOut.style.display = 'none';
            userName.textContent = "";
        }
    }

    check();

    buttonCloseAuth.onclick = () => {
        modalAuth.classList.remove('is-open');
        enableScroll();
    }

    buttonLogin.onclick = () => {
        if (loginInput.value) {
            localStorage.setItem('userLogin', loginInput.value);
            modalAuth.classList.remove('is-open');
            check();
            enableScroll();
        } else {
            loginInput.style.borderColor = 'red';
        }
    }
}

Auth();