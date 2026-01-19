class UIController {
    constructor(gameContainer) {
        this.container = gameContainer;
        this.effectsContainer = null;
        this.particles = [];
        this.isInitialized = false;
        
        this.init();
    }
    
    init() {
        if (this.isInitialized) return;
        
        this.effectsContainer = document.createElement('div');
        this.effectsContainer.id = 'effects-container';
        this.effectsContainer.className = 'effects-container';
        this.container.appendChild(this.effectsContainer);
        
        this.setupBackground();
        this.isInitialized = true;
    }
    
    setupBackground() {
        const background = document.createElement('div');
        background.id = 'gradient-background';
        background.className = 'gradient-background';
        this.container.insertBefore(background, this.container.firstChild);
        
        const hue1 = 280;
        const hue2 = 220;
        const hue3 = 260;
        
        background.style.background = `
            linear-gradient(135deg, 
                hsl(${hue1}, 70%, 15%) 0%, 
                hsl(${hue2}, 60%, 10%) 50%, 
                hsl(${hue3}, 75%, 12%) 100%
            )
        `;
        
        this.animateBackground(background, hue1, hue2, hue3);
    }
    
    animateBackground(background, hue1, hue2, hue3) {
        let time = 0;
        
        const animate = () => {
            time += 0.001;
            
            const newHue1 = (hue1 + Math.sin(time) * 20) % 360;
            const newHue2 = (hue2 + Math.cos(time * 0.7) * 20) % 360;
            const newHue3 = (hue3 + Math.sin(time * 0.5) * 20) % 360;
            
            background.style.background = `
                linear-gradient(${135 + Math.sin(time * 2) * 10}deg, 
                    hsl(${newHue1}, 70%, 15%) 0%, 
                    hsl(${newHue2}, 60%, 10%) 50%, 
                    hsl(${newHue3}, 75%, 12%) 100%
                )
            `;
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    createHitEffect(x, y, type = 'perfect') {
        const effect = document.createElement('div');
        effect.className = `hit-effect ${type}`;
        effect.style.left = `${x}px`;
        effect.style.top = `${y}px`;
        
        const colors = {
            perfect: '#ffd700',
            good: '#2ecc71',
            miss: '#e74c3c'
        };
        
        effect.style.boxShadow = `
            0 0 20px ${colors[type]},
            0 0 40px ${colors[type]},
            0 0 60px ${colors[type]}
        `;
        
        this.effectsContainer.appendChild(effect);
        
        setTimeout(() => {
            effect.style.opacity = '0';
            effect.style.transform = 'scale(2)';
        }, 100);
        
        setTimeout(() => {
            effect.remove();
        }, 500);
    }
    
    createParticles(x, y, count = 10, color = '#e94560') {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.background = color;
            
            const angle = (Math.PI * 2 * i) / count;
            const velocity = 50 + Math.random() * 100;
            const dx = Math.cos(angle) * velocity;
            const dy = Math.sin(angle) * velocity;
            
            this.effectsContainer.appendChild(particle);
            
            this.animateParticle(particle, dx, dy);
        }
    }
    
    animateParticle(particle, dx, dy) {
        let x = parseFloat(particle.style.left);
        let y = parseFloat(particle.style.top);
        let opacity = 1;
        
        const animate = () => {
            x += dx * 0.05;
            y += dy * 0.05;
            opacity -= 0.02;
            
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
    
    createComboEffect(combo) {
        const comboElement = document.createElement('div');
        comboElement.className = 'combo-effect';
        comboElement.textContent = combo;
        comboElement.style.fontSize = `${20 + combo * 0.5}px`;
        
        this.effectsContainer.appendChild(comboElement);
        
        setTimeout(() => {
            comboElement.style.opacity = '0';
            comboElement.style.transform = 'translateY(-50px) scale(1.5)';
        }, 200);
        
        setTimeout(() => {
            comboElement.remove();
        }, 800);
    }
    
    createScorePopup(score, x, y) {
        const popup = document.createElement('div');
        popup.className = 'score-popup';
        popup.textContent = `+${score}`;
        popup.style.left = `${x}px`;
        popup.style.top = `${y}px`;
        
        this.effectsContainer.appendChild(popup);
        
        setTimeout(() => {
            popup.style.opacity = '0';
            popup.style.transform = 'translateY(-30px)';
        }, 100);
        
        setTimeout(() => {
            popup.remove();
        }, 600);
    }
    
    updateVisualizer(audioData) {
        if (!audioData) return;
        
        let visualizer = document.getElementById('audio-visualizer');
        if (!visualizer) {
            visualizer = document.createElement('canvas');
            visualizer.id = 'audio-visualizer';
            visualizer.className = 'audio-visualizer';
            this.container.appendChild(visualizer);
            
            visualizer.width = window.innerWidth;
            visualizer.height = 200;
        }
        
        const ctx = visualizer.getContext('2d');
        const bufferLength = audioData.length;
        const barWidth = visualizer.width / bufferLength * 2;
        let x = 0;
        
        ctx.clearRect(0, 0, visualizer.width, visualizer.height);
        
        for (let i = 0; i < bufferLength; i++) {
            const barHeight = (audioData[i] / 255) * visualizer.height;
            
            const hue = 280 + (i / bufferLength) * 60;
            ctx.fillStyle = `hsla(${hue}, 70%, 50%, 0.3)`;
            
            ctx.fillRect(x, visualizer.height - barHeight, barWidth, barHeight);
            x += barWidth + 1;
        }
    }
    
    updateGlow(intensity) {
        const scoreBoard = document.getElementById('score-board');
        const gameArea = document.getElementById('game-area');
        
        const glowIntensity = Math.min(intensity / 100, 1);
        
        scoreBoard.style.boxShadow = `
            0 0 ${10 + glowIntensity * 20}px rgba(233, 69, 96, ${0.3 + glowIntensity * 0.4}),
            0 0 ${20 + glowIntensity * 30}px rgba(233, 69, 96, ${0.2 + glowIntensity * 0.3})
        `;
        
        gameArea.style.boxShadow = `
            inset 0 0 ${20 + glowIntensity * 30}px rgba(233, 69, 96, ${0.1 + glowIntensity * 0.2})
        `;
    }
    
    updateTrackColors(frequencies) {
        const tracks = document.querySelectorAll('.track');
        
        tracks.forEach((track, index) => {
            const hue = 280 + (frequencies.bass / 255) * 60;
            track.style.borderColor = `hsla(${hue}, 70%, 50%, 0.3)`;
        });
    }
    
    createMusicNoteVisual(x, y, color = '#9b59b6') {
        const noteVisual = document.createElement('div');
        noteVisual.className = 'music-note-visual';
        noteVisual.style.left = `${x}px`;
        noteVisual.style.top = `${y}px`;
        noteVisual.style.background = color;
        
        this.effectsContainer.appendChild(noteVisual);
        
        let rotation = 0;
        let scale = 1;
        let opacity = 0.8;
        
        const animate = () => {
            rotation += 5;
            scale *= 1.1;
            opacity -= 0.03;
            
            noteVisual.style.transform = `rotate(${rotation}deg) scale(${scale})`;
            noteVisual.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                noteVisual.remove();
            }
        };
        
        animate();
    }
    
    showTrackInfo(track) {
        if (!track) return;
        
        const trackInfo = document.createElement('div');
        trackInfo.className = 'track-info';
        trackInfo.innerHTML = `
            <div class="track-info-title">${track.title}</div>
            <div class="track-info-artist">${track.artist}</div>
            <div class="track-info-bpm">${track.bpm} BPM</div>
        `;
        
        this.container.appendChild(trackInfo);
        
        setTimeout(() => {
            trackInfo.style.opacity = '0';
        }, 3000);
        
        setTimeout(() => {
            trackInfo.remove();
        }, 3500);
    }
    
    updateProgressBar(progress) {
        let progressBar = document.getElementById('music-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.id = 'music-progress';
            progressBar.className = 'music-progress';
            this.container.appendChild(progressBar);
        }
        
        progressBar.style.width = `${progress * 100}%`;
    }
    
    shakeScreen(intensity = 1) {
        const container = this.container;
        let shakeFrames = 10;
        
        const shake = () => {
            if (shakeFrames <= 0) {
                container.style.transform = 'translate(0, 0)';
                return;
            }
            
            const x = (Math.random() - 0.5) * intensity * 10;
            const y = (Math.random() - 0.5) * intensity * 10;
            
            container.style.transform = `translate(${x}px, ${y}px)`;
            shakeFrames--;
            
            setTimeout(shake, 50);
        };
        
        shake();
    }
    
    createStarPowerEffect() {
        const effect = document.createElement('div');
        effect.className = 'star-power-effect';
        effect.innerHTML = '⭐';
        
        this.effectsContainer.appendChild(effect);
        
        let rotation = 0;
        let scale = 1;
        
        const animate = () => {
            rotation += 10;
            scale = 1 + Math.sin(rotation * 0.1) * 0.2;
            
            effect.style.transform = `rotate(${rotation}deg) scale(${scale})`;
            
            if (rotation < 720) {
                requestAnimationFrame(animate);
            } else {
                effect.remove();
            }
        };
        
        animate();
    }
    
    clearEffects() {
        this.effectsContainer.innerHTML = '';
    }
}

const uiController = new UIController(document.getElementById('game-container'));