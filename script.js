// Smooth scroll para los links de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observar todos los elementos con la clase scroll-reveal
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => observer.observe(el));
});

// Añadir efecto parallax suave al hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 800);
    }
});

// Añadir clase active al nav cuando se hace scroll
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 30px rgba(44, 36, 25, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(44, 36, 25, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Precargar imágenes
const preloadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', preloadImages);
} else {
    preloadImages();
}

// Añadir animación de entrada escalonada a las cards de beneficios
document.addEventListener('DOMContentLoaded', () => {
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Tracking de clicks en botones CTA (útil para analytics)
const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Añadir animación de click
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 200);
        
        // Aquí puedes añadir tu código de tracking analytics
        console.log('CTA clicked:', button.textContent.trim());
    });
});

// Lazy loading para el video
document.addEventListener('DOMContentLoaded', () => {
    const video = document.querySelector('video');
    if (video) {
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // El video está visible, se puede iniciar la precarga
                    video.load();
                    videoObserver.unobserve(video);
                }
            });
        }, { threshold: 0.25 });
        
        videoObserver.observe(video);
    }
});

// Efecto hover mejorado para las cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.benefit-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
});

// Contador animado para el precio (efecto visual)
const animatePrice = () => {
    const priceElement = document.querySelector('.offer-price');
    if (priceElement) {
        const finalPrice = 10000;
        const duration = 2000;
        const steps = 50;
        const increment = finalPrice / steps;
        const stepDuration = duration / steps;
        let currentPrice = 0;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = setInterval(() => {
                        currentPrice += increment;
                        if (currentPrice >= finalPrice) {
                            currentPrice = finalPrice;
                            clearInterval(counter);
                        }
                        priceElement.textContent = `Hoy solo: $${Math.round(currentPrice).toLocaleString('es-AR')}`;
                    }, stepDuration);
                    observer.unobserve(priceElement);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(priceElement);
    }
};

document.addEventListener('DOMContentLoaded', animatePrice);
