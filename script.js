
console.log("ViBlock - Site oficial iniciado!");

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        console.log("Navegação do ViBlock");
    });
});

