// RetroBlast - Interactive JavaScript Features

document.addEventListener('DOMContentLoaded', function() {
    // Mystery Box Reveal Functionality
    const mysteryItem = document.getElementById('mysteryItem');
    const revealButton = document.getElementById('revealButton');
    const blurOverlay = mysteryItem.querySelector('.blur-overlay');
    const mysteryContent = mysteryItem.querySelector('.mystery-content');
    
    // Array of mystery items that could be revealed
    const mysteryItems = [
        {
            icon: '🎮',
            name: 'Vintage Game Boy',
            description: 'Classic handheld gaming device'
        },
        {
            icon: '🍭',
            name: 'Retro Candy Collection',
            description: 'Assorted 90s sweets and treats'
        },
        {
            icon: '📼',
            name: 'Mixtape Cassette',
            description: 'Curated 90s music compilation'
        },
        {
            icon: '🎯',
            name: 'Nerf Blaster',
            description: 'Classic foam dart shooter'
        },
        {
            icon: '🍕',
            name: 'Pizza Hut Coupon',
            description: 'Vintage restaurant discount'
        },
        {
            icon: '📺',
            name: 'TV Guide Magazine',
            description: 'Weekly programming guide'
        }
    ];
    
    let isRevealed = false;
    let currentItem = null;
    
    // Reveal button click handler
    revealButton.addEventListener('click', function() {
        if (!isRevealed) {
            // Add loading animation
            mysteryItem.classList.add('loading');
            revealButton.disabled = true;
            revealButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Revealing...';
            
            // Simulate loading delay
            setTimeout(() => {
                // Select random mystery item
                currentItem = mysteryItems[Math.floor(Math.random() * mysteryItems.length)];
                
                // Update mystery content
                mysteryContent.innerHTML = `
                    <i style="font-size: 3rem; margin-bottom: 10px; display: block;">${currentItem.icon}</i>
                    <h4 style="margin: 0; font-size: 1.2rem;">${currentItem.name}</h4>
                    <p style="margin: 5px 0 0 0; font-size: 0.9rem; opacity: 0.8;">${currentItem.description}</p>
                `;
                
                // Remove loading animation
                mysteryItem.classList.remove('loading');
                
                // Reveal the item
                setTimeout(() => {
                    mysteryItem.classList.add('revealed');
                    revealButton.innerHTML = '<i class="fas fa-redo"></i> Try Again!';
                    revealButton.disabled = false;
                    isRevealed = true;
                    
                    // Add celebration effect
                    createConfetti();
                }, 500);
            }, 2000);
        } else {
            // Reset for another reveal
            resetMysteryBox();
        }
    });
    
    function resetMysteryBox() {
        isRevealed = false;
        currentItem = null;
        mysteryItem.classList.remove('revealed');
        mysteryContent.innerHTML = `
            <i class="fas fa-question-circle"></i>
            <p>Mystery Item</p>
        `;
        revealButton.innerHTML = '<i class="fas fa-eye"></i> Reveal if you dare!';
    }
    
    // Confetti effect for mystery reveal
    function createConfetti() {
        const colors = ['#008080', '#FF69B4', '#9370DB', '#39FF14', '#00BFFF', '#FF4500'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * window.innerWidth + 'px';
                confetti.style.top = '-10px';
                confetti.style.zIndex = '9999';
                confetti.style.borderRadius = '50%';
                confetti.style.pointerEvents = 'none';
                
                document.body.appendChild(confetti);
                
                // Animate confetti falling
                const animation = confetti.animate([
                    { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
                ], {
                    duration: 3000,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                });
                
                animation.onfinish = () => {
                    confetti.remove();
                };
            }, i * 50);
        }
    }
    
    // Smooth scrolling for navigation links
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
    
    // Add scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    document.querySelectorAll('.item-card, .social-post, .pricing-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add hover effects to collage items
    document.querySelectorAll('.collage-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-30px) rotate(10deg) scale(1.2)';
            this.style.transition = 'all 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add click effects to CTA buttons
    document.querySelectorAll('.cta-button, .btn-primary').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add typing effect to hero title
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Initialize typing effect on page load
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 1000);
    }
    
    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-collage .collage-item');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
    
    // Add sound effects (optional - requires user interaction first)
    let audioContext;
    
    function initAudio() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }
    
    // Add click sound to reveal button
    revealButton.addEventListener('click', function() {
        initAudio();
        if (audioContext) {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        }
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && document.activeElement === revealButton) {
            revealButton.click();
        }
    });
    
    // Add loading animation for page
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Add Easter egg - Konami code
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.code);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            // Easter egg activated!
            document.body.style.animation = 'rainbow-bg 2s ease-in-out infinite';
            
            const easterEggStyle = document.createElement('style');
            easterEggStyle.textContent = `
                @keyframes rainbow-bg {
                    0% { filter: hue-rotate(0deg); }
                    100% { filter: hue-rotate(360deg); }
                }
            `;
            document.head.appendChild(easterEggStyle);
            
            setTimeout(() => {
                document.body.style.animation = '';
                easterEggStyle.remove();
            }, 10000);
            
            konamiCode = [];
        }
    });
    
    console.log('🎮 RetroBlast loaded! Try the Konami code for a surprise! ⬆⬆⬇⬇⬅➡⬅➡BA');
});

