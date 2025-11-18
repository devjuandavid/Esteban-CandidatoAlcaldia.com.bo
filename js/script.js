// Menú móvil
document.querySelector('.mobile-menu').addEventListener('click', function() {
    document.querySelector('nav ul').classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace (en móviles)
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelector('nav ul').classList.remove('active');
    });
});

// Scroll suave para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Efecto de header al hacer scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if(window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Crear partículas
function createParticles(containerId, count) {
    const container = document.getElementById(containerId);
    if(!container) return;
    
    for(let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Tamaño aleatorio entre 2px y 6px
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Posición horizontal aleatoria
        particle.style.left = `${Math.random() * 100}%`;
        
        // Retraso de animación aleatorio
        particle.style.animationDelay = `${Math.random() * 20}s`;
        
        // Duración de animación aleatoria
        const duration = Math.random() * 10 + 15;
        particle.style.animationDuration = `${duration}s`;
        
        container.appendChild(particle);
    }
}

// Inicializar partículas después de que se cargue la página
window.addEventListener('load', function() {
    createParticles('particles-js', 30);
    
    // Si existe el segundo contenedor de partículas, inicializarlo
    if(document.getElementById('particles-js-2')) {
        createParticles('particles-js-2', 20);
    }
});

// Manejo de formularios
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Aquí iría la lógica para enviar el formulario
        // Por ahora solo mostramos un mensaje de éxito
        alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
        form.reset();
    });
});