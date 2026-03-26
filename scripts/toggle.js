const burgerBtn = document.querySelector('.burger-btn');
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.sidebar-overlay');

burgerBtn.addEventListener('click', () => {
    burgerBtn.classList.toggle('active');
    sidebar.classList.toggle('toggle');
    overlay.classList.toggle('toggle');
});

overlay.addEventListener('click', () => {
    burgerBtn.classList.remove('active');
    sidebar.classList.remove('toggle');
    overlay.classList.remove('toggle');
});

document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 520) {
            burgerBtn.classList.remove('active');
            sidebar.classList.remove('toggle');
            overlay.classList.remove('toggle');
        }
    });
});