// Initialize Particles.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles if library is loaded
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: ["#ff4081", "#ff80ab", "#c1e1ff", "#d8b4fe"] },
                shape: { type: ["circle", "triangle"], polygon: { nb_sides: 5 } },
                opacity: { value: 0.5, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false } },
                size: { value: 3, random: true, anim: { enable: true, speed: 2, size_min: 0.1, sync: false } },
                line_linked: { enable: true, distance: 150, color: "#ff4081", opacity: 0.2, width: 1 },
                move: { enable: true, speed: 2, direction: "none", random: true, straight: false, out_mode: "out", bounce: false }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" },
                    resize: true
                }
            },
            retina_detect: true
        });
    }

    // DOM Elements
    const loveMeterFill = document.getElementById('love-meter-fill');
    const loveValue = document.getElementById('love-value');
    const loveText = document.getElementById('love-text');
    const texts = [
        "Infinite & Everlasting",
        "Beyond the Stars",
        "Eternal & Pure",
        "My Reason to Breathe",
        "The Fire in My Soul",
        "My Greatest Treasure"
    ];
    
    let meterValue = 100;
    let textIndex = 0;
    
    // Love Meter Animation
    function updateLoveMeter() {
        meterValue = meterValue > 95 ? 100 : meterValue + 5;
        loveMeterFill.style.width = `${meterValue}%`;
        loveValue.textContent = `${meterValue}%`;
        
        loveText.textContent = texts[textIndex];
        textIndex = (textIndex + 1) % texts.length;
        
        // Pulse animation
        loveValue.style.transform = 'scale(1.2)';
        loveText.style.transform = 'scale(1.1)';
        setTimeout(() => {
            loveValue.style.transform = 'scale(1)';
            loveText.style.transform = 'scale(1)';
        }, 300);
    }
    
    // Initialize meter
    if (loveMeterFill) {
        loveMeterFill.style.width = `${meterValue}%`;
        setInterval(updateLoveMeter, 3000);
    }
    
    // Surprise Button
    const surpriseBtn = document.getElementById('surprise-btn');
    if (surpriseBtn) {
        surpriseBtn.addEventListener('click', function() {
            createHeartExplosion();
            showMessage("You deserve all the love in the universe! 💫");
            
            // Change button temporarily
            const originalHTML = this.innerHTML;
            this.innerHTML = '<i class="fas fa-heart"></i> I Love You More!';
            this.style.background = 'linear-gradient(135deg, #ffd700, #ff6b6b)';
            
            setTimeout(() => {
                this.innerHTML = originalHTML;
                this.style.background = 'linear-gradient(135deg, #ff4081, #d8b4fe)';
            }, 2000);
        });
    }
    
    // Promise Button
    const promiseBtn = document.getElementById('promise-btn');
    if (promiseBtn) {
        promiseBtn.addEventListener('click', function() {
            createPromiseCertificate();
        });
    }
    
    // Music Button
    const musicBtn = document.getElementById('music-btn');
    if (musicBtn) {
        musicBtn.addEventListener('click', function() {
            toggleLoveMusic();
        });
    }
    
    // Floating Menu Actions
    const menuHome = document.getElementById('menu-home');
    if (menuHome) {
        menuHome.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            createFloatEffect('🏠', 'Home Sweet Home!');
        });
    }
    
    const menuHearts = document.getElementById('menu-hearts');
    if (menuHearts) {
        menuHearts.addEventListener('click', () => {
            createHeartRain();
            showMessage("Hearts for my heartbeat! 💓");
        });
    }
    
    const menuStars = document.getElementById('menu-stars');
    if (menuStars) {
        menuStars.addEventListener('click', () => {
            createStarField();
            showMessage("You light up my sky! ✨");
        });
    }
    
    const menuSecret = document.getElementById('menu-secret');
    if (menuSecret) {
        menuSecret.addEventListener('click', () => {
            showSecretMessage();
        });
    }
    
    // Interactive Functions
    function createHeartExplosion() {
        for (let i = 0; i < 50; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.top = `${Math.random() * 100}vh`;
            heart.style.fontSize = `${Math.random() * 30 + 20}px`;
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';
            heart.style.opacity = '0';
            heart.style.transform = 'scale(0)';
            heart.style.transition = 'all 1s ease-out';
            
            document.body.appendChild(heart);
            
            // Animate in
            setTimeout(() => {
                heart.style.opacity = '1';
                heart.style.transform = `scale(1) translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`;
            }, 10);
            
            // Animate out
            setTimeout(() => {
                heart.style.opacity = '0';
                heart.style.transform = 'scale(0)';
            }, 1000);
            
            // Remove element
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }
    }
    
    function createHeartRain() {
        for (let i = 0; i < 30; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = ['💖', '💗', '💓', '💞', '💕'][Math.floor(Math.random() * 5)];
            heart.style.position = 'fixed';
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.top = '-50px';
            heart.style.fontSize = `${Math.random() * 25 + 15}px`;
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';
            heart.style.opacity = '0.8';
            
            document.body.appendChild(heart);
            
            // Animate falling
            const animation = heart.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
                { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
            });
            
            animation.onfinish = () => heart.remove();
        }
    }
    
    function createStarField() {
        const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
        for (let i = 0; i < 40; i++) {
            const star = document.createElement('div');
            star.innerHTML = '✨';
            star.style.position = 'fixed';
            star.style.left = `${Math.random() * 100}vw`;
            star.style.top = `${Math.random() * 100}vh`;
            star.style.fontSize = `${Math.random() * 40 + 20}px`;
            star.style.color = colors[Math.floor(Math.random() * colors.length)];
            star.style.zIndex = '9998';
            star.style.pointerEvents = 'none';
            star.style.opacity = '0';
            star.style.transform = 'scale(0)';
            
            document.body.appendChild(star);
            
            // Twinkle animation
            star.animate([
                { opacity: 0, transform: 'scale(0) rotate(0deg)' },
                { opacity: 1, transform: 'scale(1) rotate(180deg)' },
                { opacity: 0.3, transform: 'scale(0.7) rotate(360deg)' },
                { opacity: 1, transform: 'scale(1) rotate(540deg)' },
                { opacity: 0, transform: 'scale(0) rotate(720deg)' }
            ], {
                duration: 3000,
                delay: i * 100,
                easing: 'ease-in-out'
            });
            
            setTimeout(() => star.remove(), 3100 + i * 100);
        }
    }
    
    function createFloatEffect(emoji, message) {
        const float = document.createElement('div');
        float.innerHTML = emoji;
        float.style.position = 'fixed';
        float.style.left = '50%';
        float.style.top = '50%';
        float.style.fontSize = '4rem';
        float.style.zIndex = '9999';
        float.style.pointerEvents = 'none';
        float.style.opacity = '0';
        float.style.transform = 'translate(-50%, -50%) scale(0)';
        float.style.transition = 'all 0.5s ease-out';
        
        document.body.appendChild(float);
        
        setTimeout(() => {
            float.style.opacity = '1';
            float.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 10);
        
        setTimeout(() => {
            float.style.opacity = '0';
            float.style.transform = 'translate(-50%, -100px) scale(0.5)';
        }, 1000);
        
        setTimeout(() => float.remove(), 1500);
        
        if (message) showMessage(message);
    }
    
    function showMessage(text) {
        const message = document.createElement('div');
        message.textContent = text;
        message.style.position = 'fixed';
        message.style.top = '50%';
        message.style.left = '50%';
        message.style.transform = 'translate(-50%, -50%)';
        message.style.background = 'linear-gradient(135deg, rgba(255,64,129,0.95), rgba(216,180,254,0.95))';
        message.style.color = 'white';
        message.style.padding = '20px 40px';
        message.style.borderRadius = '50px';
        message.style.fontSize = '1.5rem';
        message.style.fontFamily = "'Dancing Script', cursive";
        message.style.zIndex = '10000';
        message.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
        message.style.textAlign = 'center';
        message.style.maxWidth = '90%';
        message.style.wordWrap = 'break-word';
        message.style.backdropFilter = 'blur(10px)';
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.opacity = '0';
            message.style.transform = 'translate(-50%, -50%) scale(0.9)';
        }, 2000);
        
        setTimeout(() => message.remove(), 2500);
    }
    
    function createPromiseCertificate() {
        const modal = document.createElement('div');
        modal.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 10000; padding: 20px;">
                <div style="background: linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.85)); padding: 50px; border-radius: 30px; max-width: 600px; width: 100%; text-align: center; box-shadow: 0 30px 60px rgba(0,0,0,0.3); position: relative; backdrop-filter: blur(20px); border: 2px solid rgba(255,64,129,0.3);">
                    <div style="position: absolute; top: -30px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #ff4081, #d8b4fe); width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                        <i class="fas fa-heart"></i>
                    </div>
                    <h2 style="font-family: 'Dancing Script', cursive; font-size: 3.5rem; background: linear-gradient(45deg, #ff4081, #d8b4fe); -webkit-background-clip: text; background-clip: text; color: transparent; margin: 20px 0;">Eternal Promise</h2>
                    <div style="border: 2px dashed #ff4081; padding: 30px; border-radius: 20px; margin: 30px 0; background: rgba(255,255,255,0.5);">
                        <p style="font-size: 1.4rem; line-height: 1.8; color: #555; margin-bottom: 20px;">
                            I, with all my heart, promise to love, cherish, and honor you forever. 
                            You are my yesterday, today, and all my tomorrows.
                        </p>
                        <p style="font-size: 1.3rem; color: #ff4081; font-weight: bold; margin: 20px 0;">
                            This promise is written in the stars and sealed with my soul.
                        </p>
                    </div>
                    <div style="margin-top: 40px;">
                        <button id="close-modal" style="background: linear-gradient(135deg, #ff4081, #d8b4fe); color: white; border: none; padding: 15px 40px; border-radius: 50px; font-size: 1.2rem; cursor: pointer; font-weight: bold; box-shadow: 0 10px 20px rgba(255,64,129,0.3);">Seal With a Kiss 💋</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        document.getElementById('close-modal').addEventListener('click', () => {
            modal.remove();
            document.body.style.overflow = 'auto';
            createFloatEffect('💋', 'Promise Sealed Forever!');
        });
    }
    
    function toggleLoveMusic() {
        const btn = document.getElementById('music-btn');
        
        if (!window.loveAudio) {
            window.loveAudio = new Audio('https://assets.mixkit.co/music/preview/mixkit-love-illusion-666.mp3');
            window.loveAudio.volume = 0.3;
            window.loveAudio.loop = true;
        }
        
        if (window.loveAudio.paused) {
            window.loveAudio.play();
            btn.innerHTML = '<i class="fas fa-pause"></i> Pause Music';
            btn.style.background = 'linear-gradient(135deg, #ff6b6b, #ffd700)';
            showMessage("Our love song is playing... 🎵");
        } else {
            window.loveAudio.pause();
            btn.innerHTML = '<i class="fas fa-music"></i> Love Song';
            btn.style.background = 'linear-gradient(135deg, #ff4081, #d8b4fe)';
        }
    }
    
    function showSecretMessage() {
        const secrets = [
            "You're the first thing I think of every morning and the last every night.",
            "Your smile could light up the darkest room.",
            "I fall in love with you all over again every single day.",
            "You make ordinary moments feel magical.",
            "My love for you grows stronger with every heartbeat."
        ];
        
        const secret = secrets[Math.floor(Math.random() * secrets.length)];
        showMessage(`💝 Secret: ${secret}`);
    }
    
    // Add hover effects to gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotateY(15deg)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotateY(0deg)';
        });
        
        item.addEventListener('click', function() {
            const emoji = this.querySelector('.gallery-content').textContent;
            showMessage(`I love you more than ${emoji}!`);
        });
    });
    
    // Add click effects to navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Add initial animations
    window.addEventListener('load', () => {
        document.querySelectorAll('.card').forEach((card, i) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 300 + i * 200);
        });
        
        // Initial heart rain
        setTimeout(createHeartRain, 1000);
    });
});