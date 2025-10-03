 const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navbar_lister');

    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });