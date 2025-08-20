// Advanced 3D Animation System for Illuminate Digital Solutions
// Enhanced 3D effects for all sections

class Advanced3DSystem {
    constructor() {
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.isInitialized = false;
        this.sections = ['about', 'portfolio', 'services', 'contact'];
    }

    init() {
        if (this.isInitialized) return;
        
        this.createParticleSystems();
        this.setup3DEffects();
        this.addInteractiveElements();
        this.setupParallaxScrolling();
        this.isInitialized = true;
    }

    createParticleSystems() {
        // Create particle systems for each section
        this.sections.forEach(section => {
            const sectionElement = document.getElementById(section);
            if (sectionElement) {
                this.createSectionParticles(sectionElement, section);
            }
        });
    }

    createSectionParticles(container, sectionName) {
        const particleContainer = document.createElement('div');
        particleContainer.className = `particle-system-${sectionName}`;
        particleContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        container.style.position = 'relative';
        container.appendChild(particleContainer);

        // Create particles based on section
        const particleCount = this.getParticleCount(sectionName);
        for (let i = 0; i < particleCount; i++) {
            this.createParticle(particleContainer, sectionName, i);
        }
    }

    getParticleCount(sectionName) {
        const counts = {
            'about': 30,
            'portfolio': 40,
            'services': 35,
            'contact': 25
        };
        return counts[sectionName] || 30;
    }

    createParticle(container, sectionName, index) {
        const particle = document.createElement('div');
        particle.className = `particle-${sectionName}`;
        
        const colors = {
            'about': ['#667eea', '#764ba2', '#8b5cf6'],
            'portfolio': ['#ff6b6b', '#4ecdc4', '#45b7d1'],
            'services': ['#f093fb', '#f5576c', '#4facfe'],
            'contact': ['#43e97b', '#38f9d7', '#30cfd0']
        };

        const color = colors[sectionName][index % colors[sectionName].length];
        
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: ${color};
            border-radius: 50%;
            opacity: ${Math.random() * 0.7 + 0.3};
            animation: float-${sectionName} ${Math.random() * 10 + 15}s infinite linear;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: 1;
        `;

        container.appendChild(particle);
    }

    setup3DEffects() {
        this.create3DCards();
        this.setup3DHoverEffects();
        this.addFloatingElements();
    }

    create3DCards() {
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
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            });
        });
    }

    setup3DHoverEffects() {
        const hoverElements = document.querySelectorAll('.service-icon, .portfolio-overlay, .stat-item');
        
        hoverElements.forEach(element => {
            element.style.transition = 'all 0.3s ease';
            
            element.addEventListener('mouseenter', () => {
                element.style.transform = 'translateZ(20px) scale(1.05)';
                element.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'translateZ(0px) scale(1)';
                element.style.boxShadow = 'none';
            });
        });
    }

    addFloatingElements() {
        this.sections.forEach(section => {
            const container = document.getElementById(section);
            if (container) {
                this.createFloatingShapes(container, section);
            }
        });
    }

    createFloatingShapes(container, sectionName) {
        const shapes = ['circle', 'square', 'triangle'];
        const shapeCount = 5;
        
        for (let i = 0; i < shapeCount; i++) {
            const shape = document.createElement('div');
            shape.className = `floating-shape-${sectionName}`;
            
            const shapeType = shapes[i % shapes.length];
            const size = Math.random() * 50 + 20;
            
            shape.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2));
                border-radius: ${shapeType === 'circle' ? '50%' : '0'};
                animation: float-shape-${sectionName} ${Math.random() * 10 + 20}s infinite ease-in-out;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                z-index: 0;
            `;

            if (shapeType === 'triangle') {
                shape.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
            }

            container.appendChild(shape);
        }
    }

    setupParallaxScrolling() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            this.sections.forEach((section, index) => {
                const element = document.getElementById(section);
                if (element) {
                    const speed = 0.5 + (index * 0.1);
                    const yPos = -(scrolled * speed);
                    element.style.backgroundPosition = `center ${yPos}px`;
                }
            });
        });
    }

    addInteractiveElements() {
        // Add mouse tracking for 3D effects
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
        const floatingElements = document.querySelectorAll('[class*="floating-shape"]');
        floatingElements.forEach((element, index) => {
            const speed = 0.02 * (index + 1);
            element.style.transform = `translate(${deltaX * speed * 20}px, ${deltaY * speed * 20}px)`;
        });
    }
}

// CSS Animations for 3D effects
const style = document.createElement('style');
style.textContent = `
    @keyframes float-about {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(180deg); }
    }
    
    @keyframes float-portfolio {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        33% { transform: translateY(-15px) rotate(120deg); }
        66% { transform: translateY(-10px) rotate(240deg); }
    }
    
    @keyframes float-services {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        25% { transform: translateY(-25px) rotate(90deg); }
        75% { transform: translateY(-15px) rotate(270deg); }
    }
    
    @keyframes float-contact {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-30px) rotate(180deg); }
    }
    
    @keyframes float-shape-about {
        0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
        25% { transform: translateY(-30px) translateX(20px) rotate(90deg); }
        50% { transform: translateY(-60px) translateX(-20px) rotate(180deg); }
        75% { transform: translateY(-30px) translateX(20px) rotate(270deg); }
    }
    
    @keyframes float-shape-portfolio {
        0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
        33% { transform: translateY(-40px) translateX(30px) rotate(120deg); }
        66% { transform: translateY(-20px) translateX(-30px) rotate(240deg); }
    }
    
    @keyframes float-shape-services {
        0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
        20% { transform: translateY(-35px) translateX(25px) rotate(72deg); }
        40% { transform: translateY(-50px) translateX(-25px) rotate(144deg); }
        60% { transform: translateY(-35px) translateX(25px) rotate(216deg); }
        80% { transform: translateY(-20px) translateX(-25px) rotate(288deg); }
    }
    
    @keyframes float-shape-contact {
        0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
        50% { transform: translateY(-45px) translateX(35px) rotate(180deg); }
    }
`;

document.head.appendChild(style);

// Initialize the 3D system
const advanced3D = new Advanced3DSystem();
document.addEventListener('DOMContentLoaded', () => {
    advanced3D.init();
});
