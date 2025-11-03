// Interactive Particle Background System
class InteractiveParticles {
    constructor(options = {}) {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: 0, y: 0, radius: 150 };
        this.options = {
            particleCount: options.particleCount || 150,
            particleColor: options.particleColor || ['#9c27b0', '#8ecdff', '#ffffff'],
            particleSize: options.particleSize || 2,
            lineColor: options.lineColor || 'rgba(156, 39, 176, 0.2)',
            lineWidth: options.lineWidth || 1,
            interactive: options.interactive !== undefined ? options.interactive : true,
            ...options
        };

        this.init();
    }

    init() {
        this.setCanvasSize();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }

    setCanvasSize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.zIndex = '-1'; // Behind other content
        this.canvas.style.pointerEvents = 'none';

        // Insert canvas as first child of body to be behind everything
        document.body.insertBefore(this.canvas, document.body.firstChild);
    }

    createParticles() {
        for (let i = 0; i < this.options.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * this.options.particleSize + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                originalSize: Math.random() * this.options.particleSize + 1,
                color: Array.isArray(this.options.particleColor) 
                    ? this.options.particleColor[Math.floor(Math.random() * this.options.particleColor.length)]
                    : this.options.particleColor
            });
        }
    }

    bindEvents() {
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.x;
            this.mouse.y = e.y;
        });

        window.addEventListener('resize', () => {
            this.setCanvasSize();
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Update and draw particles
        for (let i = 0; i < this.particles.length; i++) {
            let p = this.particles[i];

            // Move particles
            p.x += p.speedX;
            p.y += p.speedY;

            // Bounce off edges with damping
            if (p.x <= 0 || p.x >= this.canvas.width) p.speedX = -p.speedX * 0.8;
            if (p.y <= 0 || p.y >= this.canvas.height) p.speedY = -p.speedY * 0.8;

            // Add some random movement for natural feel
            if (Math.random() < 0.01) {
                p.speedX += (Math.random() - 0.5) * 0.2;
                p.speedY += (Math.random() - 0.5) * 0.2;
            }

            // Mouse interaction
            if (this.options.interactive) {
                const dx = this.mouse.x - p.x;
                const dy = this.mouse.y - p.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.mouse.radius) {
                    // Move particle away from mouse with attractive effect
                    const angle = Math.atan2(dy, dx);
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    const repulsion = force * 2;
                    
                    p.x -= Math.cos(angle) * repulsion;
                    p.y -= Math.sin(angle) * repulsion;

                    // Increase particle size near mouse
                    p.size = Math.min(p.originalSize * 4, this.options.particleSize * 4);
                    
                    // Add glow effect near mouse
                    const gradient = this.ctx.createRadialGradient(
                        p.x, p.y, p.size,
                        p.x, p.y, p.size * 3
                    );
                    gradient.addColorStop(0, p.color);
                    gradient.addColorStop(1, 'transparent');
                    this.ctx.fillStyle = gradient;
                } else {
                    // Return to original size
                    p.size = p.originalSize;
                    this.ctx.fillStyle = p.color;
                }
            } else {
                p.size = p.originalSize;
                this.ctx.fillStyle = p.color;
            }

            // Apply velocity damping for smooth movement
            p.speedX *= 0.99;
            p.speedY *= 0.99;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();

            // Draw lines between nearby particles
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    // Fade line as distance increases
                    const opacity = (1 - dist/120) * 0.5;
                    this.ctx.strokeStyle = `rgba(156, 39, 176, ${opacity})`;
                    this.ctx.lineWidth = this.options.lineWidth * (1 - dist/120);
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Enhanced interactive effects for page elements
class PageInteractions {
    constructor() {
        this.init();
    }

    init() {
        // Only add hover effects if we're on the main page
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
            this.addHoverEffects();
        }
        this.addScrollEffects();
    }

    addHoverEffects() {
        // Add hover effects to product cards
        const productCards = document.querySelectorAll('.product-card, .accessory-card');
        productCards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                // Create ripple effect at mouse position
                this.createRippleEffect(e, card);
            });

            card.addEventListener('mousemove', (e) => {
                // Add subtle parallax effect
                this.parallaxEffect(e, card);
            });

            card.addEventListener('mouseleave', (e) => {
                // Reset effects
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            });
        });

        // Add hover effects to navigation links
        const navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                // Create floating particles around link
                this.createFloatingParticles(link);
            });
        });

        // Add hover effect to CTA button
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('mouseenter', (e) => {
                // Create burst of particles
                this.createBurstEffect(e, ctaButton);
            });
        }
    }

    createRippleEffect(e, element) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ripple.style.position = 'absolute';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.width = '0';
        ripple.style.height = '0';
        ripple.style.borderRadius = '50%';
        ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.classList.add('ripple');

        element.appendChild(ripple);

        // Animate the ripple
        const size = Math.max(rect.width, rect.height) * 1.5;
        ripple.animate([
            { width: '0', height: '0', opacity: 1 },
            { width: size + 'px', height: size + 'px', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });

        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    parallaxEffect(e, element) {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const moveX = (x - centerX) / 25;
        const moveY = (y - centerY) / 25;

        element.style.transform = `translateY(${moveY}px) translateX(${moveX}px) scale(1.05)`;
        element.style.boxShadow = `0 ${5 + moveY}px ${15 + Math.abs(moveX)}px rgba(0,0,0,0.15)`;
    }

    createFloatingParticles(element) {
        const rect = element.getBoundingClientRect();
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.position = 'fixed';
                particle.style.width = '6px';
                particle.style.height = '6px';
                particle.style.borderRadius = '50%';
                particle.style.backgroundColor = '#ffcc00';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '9999';
                
                // Position near the element
                const posX = rect.left + Math.random() * rect.width;
                const posY = rect.top + Math.random() * rect.height;
                particle.style.left = posX + 'px';
                particle.style.top = posY + 'px';
                
                document.body.appendChild(particle);

                // Animate the particle
                const targetX = posX + (Math.random() - 0.5) * 100;
                const targetY = posY - Math.random() * 50 - 20;
                
                particle.animate([
                    { transform: 'translate(0, 0)', opacity: 1 },
                    { transform: `translate(${targetX - posX}px, ${targetY - posY}px)`, opacity: 0 }
                ], {
                    duration: 1000 + Math.random() * 1000,
                    easing: 'ease-out'
                });

                // Remove particle after animation
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 2000);
            }, i * 100);
        }
    }

    createBurstEffect(e, element) {
        const rect = element.getBoundingClientRect();
        const x = e.clientX;
        const y = e.clientY;
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.position = 'fixed';
                particle.style.width = '4px';
                particle.style.height = '4px';
                particle.style.borderRadius = '50%';
                particle.style.backgroundColor = '#ff4081';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '9999';
                
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                
                document.body.appendChild(particle);

                // Calculate random direction
                const angle = Math.random() * Math.PI * 2;
                const distance = 50 + Math.random() * 100;
                const targetX = x + Math.cos(angle) * distance;
                const targetY = y + Math.sin(angle) * distance;
                
                particle.animate([
                    { transform: 'translate(0, 0)', opacity: 1 },
                    { transform: `translate(${targetX - x}px, ${targetY - y}px)`, opacity: 0 }
                ], {
                    duration: 800 + Math.random() * 400,
                    easing: 'ease-out'
                });

                // Remove particle after animation
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 1200);
            }, i * 20);
        }
    }

    addScrollEffects() {
        // Add parallax effect to hero section
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (hero) {
                const rate = scrolled * -0.5;
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
    }
}

// Initialize the particle system when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Create the interactive particle system
    const particleSystem = new InteractiveParticles({
        particleCount: 150,
        particleColor: ['#9c27b0', '#8ecdff', '#ffffff'],
        particleSize: 2,
        lineColor: 'rgba(156, 39, 176, 0.2)',
        lineWidth: 1,
        interactive: true
    });
    
    // Initialize page interactions
    const pageInteractions = new PageInteractions();
});