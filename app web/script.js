// ============================================
// FICHIER PRINCIPAL JS - BUILDING CONSTRUCTION ONE
// Fonctionnalités : Menu mobile, galerie, validation formulaire, animations
// ============================================

// 1. MENU MOBILE (TOGGLE)
// --------------------------------------------
const initMobileMenu = () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (!menuToggle || !mainNav) return;
    
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        // Changer l'icône du bouton (burger -> croix)
        const icon = menuToggle.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    // Fermer le menu en cliquant sur un lien
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon.classList.contains('fa-times')) {
                    icon.classList.replace('fa-times', 'fa-bars');
                }
            }
        });
    });
};

// 2. GALERIE D'IMAGES SIMPLE
// --------------------------------------------
const initImageGallery = () => {
    const galleryImages = document.querySelectorAll('.gallery-image');
    if (galleryImages.length === 0) return;
    
    const lightbox = document.createElement('div');
    const lightboxImg = document.createElement('img');
    const lightboxClose = document.createElement('span');

    // Créer la lightbox
    lightbox.id = 'lightbox';
    Object.assign(lightbox.style, {
        display: 'none',
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        zIndex: '1000',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'zoom-out'
    });

    Object.assign(lightboxImg.style, {
        maxWidth: '90%',
        maxHeight: '90%',
        borderRadius: '5px'
    });

    lightboxClose.innerHTML = '&times;';
    Object.assign(lightboxClose.style, {
        position: 'absolute',
        top: '20px',
        right: '30px',
        color: 'white',
        fontSize: '40px',
        cursor: 'pointer',
        zIndex: '1001'
    });

    lightbox.appendChild(lightboxClose);
    lightbox.appendChild(lightboxImg);
    document.body.appendChild(lightbox);

    // Ouvrir la lightbox au clic sur une image
    galleryImages.forEach(image => {
        image.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            lightboxImg.src = image.src;
            document.body.style.overflow = 'hidden';
        });
    });

    // Fermer la lightbox
    const closeLightbox = () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    };
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.style.display === 'flex') {
            closeLightbox();
        }
    });
};

// 3. VALIDATION DU FORMULAIRE DE CONTACT
// --------------------------------------------
const initFormValidation = () => {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    const showError = (input, message) => {
        const existingError = input.parentNode.querySelector('.error-message');
        if (existingError) existingError.remove();
        
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        error.style.cssText = 'color: #e74c3c; font-size: 0.9rem; margin-top: 5px;';
        input.parentNode.appendChild(error);
        input.classList.add('error');
    };

    const removeError = (input) => {
        const error = input.parentNode.querySelector('.error-message');
        if (error) error.remove();
        input.classList.remove('error');
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isValidPhone = (phone) => /^[\+]?[0-9\s\-\(\)]{8,}$/.test(phone);

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        let isValid = true;

        // Validation des champs
        const fields = [
            { 
                selector: 'input[name="name"]', 
                validate: (val) => val.trim() !== '', 
                message: 'Veuillez entrer votre nom.' 
            },
            { 
                selector: 'input[name="email"]', 
                validate: (val) => isValidEmail(val.trim()), 
                message: 'Veuillez entrer une adresse email valide.' 
            },
            { 
                selector: 'input[name="phone"]', 
                validate: (val) => !val || isValidPhone(val), 
                message: 'Veuillez entrer un numéro de téléphone valide.',
                optional: true 
            },
            { 
                selector: 'textarea[name="message"]', 
                validate: (val) => val.trim() !== '', 
                message: 'Veuillez entrer votre message.' 
            }
        ];

        fields.forEach(field => {
            const input = contactForm.querySelector(field.selector);
            if (!input && !field.optional) {
                isValid = false;
                return;
            }
            if (!input) return;
            
            if (!field.validate(input.value)) {
                isValid = false;
                showError(input, field.message);
            } else {
                removeError(input);
            }
        });

        if (isValid) {
            // Simulation d'envoi réussi
            alert('Merci ! Votre message a été envoyé. Nous vous répondrons dans les plus brefs délais.');
            contactForm.reset();
            // En production, remplacer par: contactForm.submit();
        }
    });

    // Nettoyer les erreurs lors de la saisie
    contactForm.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                removeError(input);
            }
        });
    });
};

// 4. ANIMATION AU DÉFILEMENT
// --------------------------------------------
const initScrollAnimation = () => {
    const animatedElements = document.querySelectorAll('.service-card, .value-item, .testimonial');
    if (animatedElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Arrêter d'observer une fois visible
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(el => observer.observe(el));
};

// 5. EN-TÊTE FIXE AU DÉFILEMENT
// --------------------------------------------
const initStickyHeader = () => {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const updateHeader = () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', updateHeader);
    updateHeader(); // Initialiser l'état
};

// 6. MISE À JOUR AUTOMATIQUE DE L'ANNÉE
// --------------------------------------------
const updateCurrentYear = () => {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
};

// 7. INITIALISATION GLOBALE
// --------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    console.log('JS du site BUILDING CONSTRUCTION ONE chargé avec succès.');
    
    // Initialiser toutes les fonctionnalités
    initMobileMenu();
    initImageGallery();
    initFormValidation();
    initScrollAnimation();
    initStickyHeader();
    updateCurrentYear();
});

// 8. COMPATIBILITÉ POUR LES ANCIENS NAVIGATEURS
// --------------------------------------------
if (window.NodeList && !NodeList.prototype.forEach) {
    NodeList.prototype.forEach = Array.prototype.forEach;
}

if (!Element.prototype.classList) {
    // Polyfill simplifié pour classList
    Object.defineProperty(Element.prototype, 'classList', {
        get: function() {
            return {
                contains: function(className) {
                    return new RegExp('(^| )' + className + '( |$)', 'gi').test(this.className);
                }.bind(this),
                add: function(className) {
                    if (!this.contains(className)) {
                        this.className = (this.className + ' ' + className).trim();
                    }
                }.bind(this),
                remove: function(className) {
                    this.className = this.className.replace(new RegExp('(^|\\s)' + className + '(?:\\s|$)', 'g'), '$1').trim();
                }.bind(this),
                toggle: function(className) {
                    if (this.contains(className)) {
                        this.remove(className);
                    } else {
                        this.add(className);
                    }
                }.bind(this)
            };
        }
    });
}