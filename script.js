//logo
const video=
document.getElementById("logovideo");
const img=
document.getElementById("logoimg");

video.addEventListener("ended", function() {
    video.style.display = "none";
    img.style.display = "block";
});
//busqueda
document.querySelector(".search-container").addEventListener("submit", function (e) {
    e.preventDefault();
    let text = this.querySelector("input").value.toLowerCase();
    alert("buscando " + text);
}); 

const themeBtn = document.getElementById('theme-btn');
        const body = document.body;
        
        // Verificar si hay una preferencia guardada
    const currentTheme = localStorage.getItem('theme');
        if (currentTheme) {
            body.setAttribute('data-theme', currentTheme);
            if (currentTheme === 'dark') {
                themeBtn.textContent = '☀️ ';
            }
        }

    themeBtn.addEventListener('click', () => {
            const isDark = body.getAttribute('data-theme') === 'dark';
            
            if (isDark) {
                body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                themeBtn.textContent = '🌙 ';
            } else {
                body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeBtn.textContent = '☀️';
            }
});


function mover(direccion) {
    const carrusel = document.getElementById("carrusel");
    const ancho = 200; // cuánto se mueve cada clic
    carrusel.scrollLeft += direccion * ancho;
}




