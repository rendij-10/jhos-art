// Función para animar elementos al hacer scroll (EXISTENTE)
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Inicialización de la animación de scroll
    const fadeElems = document.querySelectorAll('.fade-in');

    const options = {
        root: null, 
        threshold: 0.1, 
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    fadeElems.forEach(elem => {
        observer.observe(elem);
    });


    // 2. Funcionalidad Lightbox/Modal (NUEVA)
    const modal = document.getElementById('imageModal');
    const lightboxImage = document.getElementById('lightboxImage');
    
    // Comprobar si estamos en la página de trabajo/galería
    if (document.querySelector('.gallery-page')) {
        
        // Seleccionar todas las imágenes dentro de .gallery-item
        const galleryItems = document.querySelectorAll('.gallery-item img');

        galleryItems.forEach(img => {
            img.addEventListener('click', function() {
                // Obtener la URL de la imagen clickeada
                const imgSrc = this.getAttribute('src');
                const imgAlt = this.getAttribute('alt');
                
                // Actualizar el contenido del modal
                lightboxImage.setAttribute('src', imgSrc);
                lightboxImage.setAttribute('alt', imgAlt);
                
                // Mostrar el modal usando la API de Bootstrap 5
                const imageModal = new bootstrap.Modal(modal);
                imageModal.show();
            });
        });
    }

});