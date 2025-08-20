// Enhanced 3D Animation System for Illuminate Digital Solutions
// Advanced 3D effects for all sections with interactive elements

class Enhanced3DSystem {
    constructor() {
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.isInitialized = false;
        this.sections = ['about', 'portfolio', 'services', 'contact'];
        this.raycaster = null;
        this.mouse = null;
    }

    init() {
        if (this.isInitialized) return;
        
        this.createEnhancedParticleSystems();
        this.setupInteractive3DEffects();
        this.addFloating3DShapes();
        this.setupMouseTracking();
        this.setupScrollAnimations();
        this.isInitialized = true;
    }

    createEnhancedParticleSystems() {
        this.sections.forEach(section => {
            const sectionElement = document.getElementById(section);
            if (sectionElement) {
                this.createSection3DParticles(sectionElement, section);
                this.createFloatingShapes(sectionElement, section);
            }
        });
    }

    createSection3DParticles(container, sectionName) {
        const particleContainer = document.createElement('div');
        particleContainer.className = `enhanced-particles-${sectionName}`;
        particleContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
            overflow: hidden;
        `;
        
        container.style.position = 'relative';
        container.appendChild(particleContainer);

        // Create enhanced particles
        const particleCount = this.getEnhancedParticleCount(sectionName);
        for (let i = 0; i < particleCount; i++) {
            this.createEnhancedParticle(particleContainer, sectionName, i);
        }
    }

    getEnhancedParticleCount(sectionName) {
        const counts = {
            'about': 50,
            'portfolio': 60,
            'services': 55,
            'contact': 40
        };
        return counts[sectionName] || 40;
    }

    createEnhancedParticle(container, sectionName, index) {
        const particle = document.createElement('div');
        particle.className = `enhanced-particle-${sectionName}`;
        
        const colors = {
            'about': ['#667eea', '#764ba2', '#8b5cf6', '#a855f7'],
            'portfolio': ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'],
            'services': ['#f093fb', '#f5576c', '#4facfe', '#00f2fe'],
            'contact': ['#43e97b', '#38f9d7', '#30cfd0', '#a8edea']
        };

        const color = colors[sectionName][index % colors[sectionName].length];
        const size = Math.random() * 6 + 2;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            opacity: ${Math.random() * 0.8 + 0.2};
            animation: enhanced-float-${sectionName} ${Math.random() * 15 + 20}s infinite linear;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: 1;
            box-shadow: 0 0 ${size * 2}px ${color};
        `;

        container.appendChild(particle);
    }

    createFloatingShapes(container, sectionName) {
        const shapes = ['circle', 'square', 'triangle', 'hexagon'];
        const shapeCount = 8;
        
        for (let i = 0; i < shapeCount; i++) {
            const shape = document.createElement('div');
            shape.className = `floating-3d-shape-${sectionName}`;
            
            const shapeType = shapes[i % shapes.length];
            const size = Math.random() * 80 + 40;
            const colors = {
                'about': 'rgba(102, 126, 234, 0.1)',
                'portfolio': 'rgba(255, 107, 107, 0.1)',
                'services': 'rgba(240, 147, 251, 0.1)',
                'contact': 'rgba(67, 233, 123, 0.1)'
            };
            
            shape.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${colors[sectionName]};
                animation: enhanced-float-shape-${sectionName} ${Math.random() * 20 + 30}s infinite ease-in-out;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                z-index: 0;
                pointer-events: none;
            `;

            if (shapeType === 'circle') {
                shape.style.borderRadius = '50%';
            } else if (shapeType === 'triangle') {
                shape.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
            } else if (shapeType === 'hexagon') {
                shape.style.clipPath = 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)';
            }

            container.appendChild(shape);
        }
    }

    setupInteractive3DEffects() {
        this.setup3DCardEffects();
        this.setup3DHoverEffects();
        this.setup3DParallax();
    }

    setup3DCardEffects() {
        const cards = document.querySelectorAll('.service-card, .portfolio-item, .about-card');
        
        cards.forEach(card => {
            card.style.transformStyle = 'preserve-3d';
            card.style.transition = 'transform 0.3s ease';
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            });
        });
    }



    setup3DParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            // Parallax for floating shapes
            const floatingShapes = document.querySelectorAll('[class*="floating-3d-shape"]');
            floatingShapes.forEach((shape, index) => {
                const speed = 0.5 + (index * 0.1);
                shape.style.transform = `translateY(${rate * speed}px)`;
            });
            
            // Parallax for particles
            const particles = document.querySelectorAll('[class*="enhanced-particle"]');
            particles.forEach((particle, index) => {
                const speed = 0.3 + (index * 0.05);
                particle.style.transform = `translateY(${rate * speed}px)`;
            });
        });
    }

    setupMouseTracking() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            
            this.update3DElements();
        });
    }

    update3DElements() {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const deltaX = (this.mouseX - centerX) / centerX;
        const deltaY = (this.mouseY - centerY) / centerY;
        
        // Update floating elements based on mouse position
        const floatingElements = document.querySelectorAll('[class*="floating-3d-shape"]');
        floatingElements.forEach((element, index) => {
            const speed = 0.02 * (index + 1);
            element.style.transform = `translate(${deltaX * speed * 30}px, ${deltaY * speed * 30}px)`;
        });
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-3d-active');
                }
            });
        }, observerOptions);

        // Observe all sections
        this.sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                observer.observe(element);
            }
        });
    }
}

// Enhanced CSS for 3D effects
const enhancedStyle = document.createElement('style');
enhancedStyle.textContent = `
    @keyframes enhanced-float-about {
        0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
        25% { transform: translateY(-30px) rotate(90deg) scale(1.1); }
        50% { transform: translateY(-60px) rotate(180deg) scale(0.9); }
        75% { transform: translateY(-30px) rotate(270deg) scale(1.1); }
    }
    
    @keyframes enhanced-float-portfolio {
        0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
        33% { transform: translateY(-25px) rotate(120deg) scale(1.15); }
        66% { transform: translateY(-20px) rotate(240deg) scale(0.85); }
    }
    
    @keyframes enhanced-float-services {
        0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
        25% { transform: translateY(-35px) rotate(90deg) scale(1.2); }
        50% { transform: translateY(-50px) rotate(180deg) scale(0.8); }
        75% { transform: translateY(-35px) rotate(270deg) scale(1.2); }
    }
    
    @keyframes enhanced-float-contact {
        0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
        50% { transform: translateY(-40px) rotate(180deg) scale(1.1); }
    }
    
    @keyframes enhanced-float-shape-about {
        0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg) scale(1); }
        25% { transform: translateY(-40px) translateX(30px) rotate(90deg) scale(1.2); }
        50% { transform: translateY(-80px) translateX(-30px) rotate(180deg) scale(0.8); }
        75% { transform: translateY(-40px) translateX(30px) rotate(270deg) scale(1.2); }
    }
    
    @keyframes enhanced-float-shape-portfolio {
        0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg) scale(1); }
        33% { transform: translateY(-50px) translateX(40px) rotate(120deg) scale(1.3); }
        66% { transform: translateY(-30px) translateX(-40px) rotate(240deg) scale(0.7); }
    }
    
    @keyframes enhanced-float-shape-services {
        0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg) scale(1); }
        20% { transform: translateY(-45px) translateX(35px) rotate(72deg) scale(1.25); }
        40% { transform: translateY(-60px) translateX(-35px) rotate(144deg) scale(0.75); }
        60% { transform: translateY(-45px) translateX(35px) rotate(216deg) scale(1.25); }
        80% { transform: translateY(-30px) translateX(-35px) rotate(288deg) scale(0.75); }
    }
    
    @keyframes enhanced-float-shape-contact {
        0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg) scale(1); }
        50% { transform: translateY(-55px) translateX(45px) rotate(180deg) scale(1.15); }
    }
    
    .reveal-3d-active {
        opacity: 1 !important;
        transform: translateZ(0px) rotateX(0deg) !important;
        transition: all 1s ease;
    }
    
    .enhanced-particle-about {
        animation: enhanced-float-about 20s infinite linear;
    }
    
    .enhanced-particle-portfolio {
        animation: enhanced-float-portfolio 25s infinite linear;
    }
    
    .enhanced-particle-services {
        animation: enhanced-float-services 30s infinite linear;
    }
    
    .enhanced-particle-contact {
        animation: enhanced-float-contact 35s infinite linear;
    }
    
    .floating-3d-shape-about {
        animation: enhanced-float-shape-about 40s infinite ease-in-out;
    }
    
    .floating-3d-shape-portfolio {
        animation: enhanced-float-shape-portfolio 45s infinite ease-in-out;
    }
    
    .floating-3d-shape-services {
        animation: enhanced-float-shape-services 50s infinite ease-in-out;
    }
    
    .floating-3d-shape-contact {
        animation: enhanced-float-shape-contact 55s infinite ease-in-out;
    }
`;

document.head.appendChild(enhancedStyle);

// Initialize the enhanced 3D system
const enhanced3D = new Enhanced3DSystem();
document.addEventListener('DOMContentLoaded', () => {
    enhanced3D.init();
});
