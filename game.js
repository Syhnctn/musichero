class MusicHeroGame {
    constructor() {
        this.score = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.multiplier = 1;
        this.isPlaying = false;
        this.notes = [];
        this.noteSpeed = 4;
        this.difficulty = 'medium';
        this.gameLoop = null;
        
        this.keys = ['d', 'f', 'j', 'k'];
        this.pressedKeys = new Set();
        
        this.audioContext = null;
        this.musicManager = null;
        this.audioAnalyzer = null;
        
        this.currentTrack = null;
        this.beatIndex = 0;
        this.spawnPattern = [];
        
        this.init();
    }
    
    init() {
        this.initAudio();
        this.initElements();
        this.initMusicManager();
        this.initAudioAnalyzer();
        this.initUIController();
        this.initEventListeners();
        
        window.addEventListener('resize', () => this.handleResize());
    }
    
    initAudio() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.audioContext.createGain();
        this.masterGain.connect(this.audioContext.destination);
        this.masterGain.gain.value = 0.8;
        console.log('🔊 Audio sistem başlatıldı, ses seviyesi: 0.8');
    }
    
    initMusicManager() {
        this.musicManager = new MusicManager(this.audioContext);
        this.musicManager.onBeat((beatIndex, bpm) => {
            this.onBeat(beatIndex, bpm);
        });
    }
    
    initAudioAnalyzer() {
        this.audioAnalyzer = new AudioAnalyzer(this.audioContext);
        this.audioAnalyzer.onAnalysis((data) => {
            this.onAudioAnalysis(data);
        });
    }
    
    initUIController() {
        if (typeof uiController !== 'undefined') {
            this.uiController = uiController;
            this.uiController.init();
        }
    }
    
    initElements() {
        this.container = document.getElementById('game-container');
        this.scoreDisplay = document.getElementById('score');
        this.comboDisplay = document.getElementById('combo');
        this.multiplierDisplay = document.getElementById('multiplier');
        this.musicTimeDisplay = document.getElementById('music-time');
        this.gameArea = document.getElementById('game-area');
        this.menu = document.getElementById('menu');
        this.gameOverScreen = document.getElementById('game-over');
        this.loadingScreen = document.getElementById('loading');
        this.loadingText = document.getElementById('loading-text');
        this.errorModal = document.getElementById('error-modal');
        this.errorMessage = document.getElementById('error-message');
        this.errorOkBtn = document.getElementById('error-ok-btn');
        this.volumeSlider = document.getElementById('volume-slider');
        this.startBtn = document.getElementById('start-btn');
        this.difficultyBtn = document.getElementById('difficulty-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.menuBtn = document.getElementById('menu-btn');
        this.finalScore = document.getElementById('final-score');
        this.finalCombo = document.getElementById('final-combo');
        this.hitZones = document.querySelectorAll('.hit-zone');
        this.tracks = document.querySelectorAll('.track');
    }
    
    initEventListeners() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.difficultyBtn.addEventListener('click', () => this.toggleDifficulty());
        this.restartBtn.addEventListener('click', () => this.restartGame());
        this.menuBtn.addEventListener('click', () => this.showMenu());
        this.errorOkBtn.addEventListener('click', () => this.hideErrorModal());
        
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        document.addEventListener('keyup', (e) => this.handleKeyUp(e));
    }
    
    async loadRandomTrack() {
        console.log('📂 Parçalar yükleniyor...');
        
        try {
            const tracks = this.musicManager.getAllTracks();
            
            if (tracks.length === 0) {
                console.log('Parça listesi boş, müzik kütüphanesi yükleniyor...');
                await this.musicManager.loadTracks();
            }
            
            const availableTracks = this.musicManager.getAllTracks();
            console.log(`Bulunan parça sayısı: ${availableTracks.length}`);
            
            if (availableTracks.length === 0) {
                console.error('❌ Müzik parçası bulunamadı');
                throw new Error('Müzik parçası bulunamadı. Lütfen internet bağlantınızı kontrol edin.');
            }
            
            const randomIndex = Math.floor(Math.random() * availableTracks.length);
            const track = availableTracks[randomIndex];
            console.log(`Seçilen parça: ${track.title} (${track.id})`);
            
            await this.musicManager.loadTrack(track.id);
            this.currentTrack = track;
            
            return track;
        } catch (error) {
            console.error('❌ Müzik yüklenemedi, demo moda geçiliyor:', error);
            
            const demoTrack = {
                id: 'demo-track',
                title: 'Demo Mode',
                artist: 'Music Hero',
                genre: 'electronic',
                bpm: 120,
                duration: 180,
                url: null,
                intensity: 'medium'
            };
            
            this.currentTrack = demoTrack;
            this.musicManager.currentTrack = demoTrack;
            this.musicManager.currentBPM = 120;
            this.musicManager.beatInterval = 60000 / 120;
            this.musicManager.audioBuffer = null;
            
            console.log('✅ Demo moda geçildi - müziksiz oyun başlatılıyor');
            return demoTrack;
        }
    }
    
    async startGame() {
        console.log('🎮 Oyun başlatılıyor...');
        
        try {
            if (this.audioContext.state === 'suspended') {
                console.log('AudioContext suspend durumunda, resume ediliyor...');
                await this.audioContext.resume();
                console.log('AudioContext aktif');
            }
            
            this.showLoadingScreen('Müzik yükleniyor, lütfen bekleyin...');
            
            console.log('🎵 Rastgele parça yükleniyor...');
            const track = await this.loadRandomTrack();
            console.log(`✅ Parça başarıyla yüklendi: ${track.title}`);
            
            this.hideLoadingScreen();
            
            console.log('🔄 Oyun sıfırlanıyor...');
            this.resetGame();
            
            console.log('🎨 UI güncelleniyor...');
            this.menu.classList.add('hidden');
            this.gameOverScreen.classList.add('hidden');
            this.isPlaying = true;
            
            console.log('⚙️ Zorluk ayarlanıyor...');
            this.setDifficultySettings();
            
            console.log('▶️ Müzik çalınıyor...');
            this.musicManager.play();
            
            if (this.musicManager.sourceNode) {
                console.log('🔊 Ses analizi başlatılıyor...');
                this.audioAnalyzer.setup(this.musicManager.sourceNode);
                this.audioAnalyzer.startAnalysis();
            } else {
                console.warn('⚠️ Source node bulunamadı, ses analizi başlatılamıyor');
            }
            
            if (this.uiController) {
                console.log('📺 Parça bilgisi gösteriliyor...');
                this.uiController.showTrackInfo(this.currentTrack);
            }
            
            console.log('🎯 Oyun döngüsü başlatılıyor...');
            this.gameLoop = requestAnimationFrame(() => this.update());
            console.log('🎉 Oyun başladı!');
            
        } catch (error) {
            console.error('❌ Oyun başlatılırken hata:', error);
            this.hideLoadingScreen();
            this.showErrorModal(`Oyun başlatılırken hata oluştu: ${error.message}`);
        }
    }
    
    resetGame() {
        this.score = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.multiplier = 1;
        this.notes = [];
        this.beatIndex = 0;
        this.spawnPattern = [];
        
        this.updateUI();
        this.clearNotes();
        
        if (this.uiController) {
            this.uiController.clearEffects();
        }
    }
    
    clearNotes() {
        const existingNotes = document.querySelectorAll('.note');
        existingNotes.forEach(note => note.remove());
    }
    
    setDifficultySettings() {
        switch(this.difficulty) {
            case 'easy':
                this.noteSpeed = 3;
                break;
            case 'medium':
                this.noteSpeed = 4;
                break;
            case 'hard':
                this.noteSpeed = 5.5;
                break;
        }
    }
    
    toggleDifficulty() {
        const difficulties = ['easy', 'medium', 'hard'];
        const currentIndex = difficulties.indexOf(this.difficulty);
        this.difficulty = difficulties[(currentIndex + 1) % difficulties.length];
        
        const difficultyTexts = {
            'easy': 'Kolay',
            'medium': 'Orta',
            'hard': 'Zor'
        };
        
        this.difficultyBtn.textContent = `Zorluk: ${difficultyTexts[this.difficulty]}`;
        this.setDifficultySettings();
    }
    
    onBeat(beatIndex, bpm) {
        this.beatIndex = beatIndex;
        
        if (this.isPlaying) {
            this.spawnNotesBasedOnBeat(beatIndex, bpm);
        }
    }
    
    spawnNotesBasedOnBeat(beatIndex, bpm) {
        const measure = beatIndex % 16;
        
        let shouldSpawn = false;
        let trackIndices = [];
        
        if (this.currentTrack) {
            const intensity = this.currentTrack.intensity;
            
            if (intensity === 'very-high') {
                if (measure % 2 === 0) {
                    shouldSpawn = true;
                    trackIndices.push(Math.floor(Math.random() * 4));
                }
                if (measure % 4 === 2) {
                    shouldSpawn = true;
                    trackIndices.push(Math.floor(Math.random() * 4));
                }
                if (measure % 8 === 4) {
                    trackIndices.push(Math.floor(Math.random() * 4));
                    trackIndices.push(Math.floor(Math.random() * 4));
                }
            } else if (intensity === 'high') {
                if (measure % 2 === 0) {
                    shouldSpawn = true;
                    trackIndices.push(Math.floor(Math.random() * 4));
                }
                if (measure % 8 === 4) {
                    trackIndices.push(Math.floor(Math.random() * 4));
                }
            } else if (intensity === 'medium') {
                if (measure % 4 === 0) {
                    shouldSpawn = true;
                    trackIndices.push(Math.floor(Math.random() * 4));
                }
                if (measure % 8 === 4) {
                    trackIndices.push(Math.floor(Math.random() * 4));
                }
            } else {
                if (measure % 8 === 0) {
                    shouldSpawn = true;
                    trackIndices.push(Math.floor(Math.random() * 4));
                }
            }
            
            if (this.difficulty === 'hard') {
                trackIndices.push(Math.floor(Math.random() * 4));
            }
        }
        
        trackIndices.forEach(trackIndex => {
            this.spawnNote(trackIndex);
        });
    }
    
    onAudioAnalysis(data) {
        if (this.isPlaying && this.uiController) {
            this.uiController.updateGlow(data.avgIntensity);
            this.uiController.updateTrackColors(data.frequencies);
            this.uiController.updateVisualizer(this.musicManager.getAudioData());
        }
        
        if (data.isBeat) {
            this.onBeatDetected();
        }
    }
    
    onBeatDetected() {
        if (this.uiController) {
            const gameAreaRect = this.gameArea.getBoundingClientRect();
            const centerX = gameAreaRect.width / 2;
            const centerY = gameAreaRect.height / 2;
            this.uiController.createParticles(centerX, centerY, 5, '#e94560');
        }
    }
    
    spawnNote(trackIndex = null) {
        if (trackIndex === null) {
            trackIndex = Math.floor(Math.random() * 4);
        }
        
        const noteId = `note-${Date.now()}-${Math.random()}`;
        
        const note = {
            id: noteId,
            trackIndex: trackIndex,
            hit: false,
            missed: false,
            y: -30,
            spawnTime: Date.now()
        };
        
        this.notes.push(note);
        
        const noteElement = document.createElement('div');
        noteElement.id = noteId;
        noteElement.className = 'note';
        noteElement.style.top = '-30px';
        noteElement.style.left = 'calc(50% - 25px)';
        
        const hue = 280 + Math.random() * 60;
        noteElement.style.background = `linear-gradient(180deg, hsl(${hue}, 70%, 50%) 0%, hsl(${hue}, 70%, 40%) 100%)`;
        noteElement.style.boxShadow = `0 0 10px hsl(${hue}, 70%, 50%)`;
        
        this.tracks[trackIndex].appendChild(noteElement);
    }
    
    update() {
        if (!this.isPlaying) return;
        
        this.notes.forEach((note, index) => {
            if (note.hit || note.missed) return;
            
            note.y += this.noteSpeed;
            
            const noteElement = document.getElementById(note.id);
            if (noteElement) {
                noteElement.style.top = `${note.y}px`;
                
                const hitZone = this.hitZones[note.trackIndex];
                const hitZoneRect = hitZone.getBoundingClientRect();
                const noteRect = noteElement.getBoundingClientRect();
                
                if (noteRect.top > hitZoneRect.bottom + 50) {
                    this.missNote(note, index);
                }
            }
        });
        
        this.updateUI();
        this.updateProgressBar();
        
        if (this.musicManager.getProgress() >= 1) {
            this.gameOver();
            return;
        }
        
        this.gameLoop = requestAnimationFrame(() => this.update());
    }
    
    updateProgressBar() {
        if (this.uiController) {
            this.uiController.updateProgressBar(this.musicManager.getProgress());
        }
    }
    
    handleKeyDown(e) {
        const key = e.key.toLowerCase();
        if (this.keys.includes(key) && !this.pressedKeys.has(key)) {
            this.pressedKeys.add(key);
            this.checkHit(key);
            this.highlightKey(key, true);
            
            this.playKeyPressSound();
        }
    }
    
    handleKeyUp(e) {
        const key = e.key.toLowerCase();
        if (this.keys.includes(key)) {
            this.pressedKeys.delete(key);
            this.highlightKey(key, false);
        }
    }
    
    highlightKey(key, active) {
        const trackIndex = this.keys.indexOf(key);
        const hitZone = this.hitZones[trackIndex];
        if (active) {
            hitZone.classList.add('hit');
        } else {
            hitZone.classList.remove('hit');
        }
    }
    
    checkHit(key) {
        const trackIndex = this.keys.indexOf(key);
        const hitZoneTop = this.hitZones[trackIndex].getBoundingClientRect().top;
        
        let hitNote = null;
        let minDistance = Infinity;
        
        this.notes.forEach((note, index) => {
            if (note.trackIndex === trackIndex && !note.hit && !note.missed) {
                const noteElement = document.getElementById(note.id);
                const noteTop = noteElement.getBoundingClientRect().top;
                const distance = Math.abs(noteTop - hitZoneTop);
                
                if (distance < minDistance && distance < 60) {
                    minDistance = distance;
                    hitNote = { note, index, distance };
                }
            }
        });
        
        if (hitNote) {
            this.hitNote(hitNote.note, hitNote.index, hitNote.distance);
        }
    }
    
    hitNote(note, index, distance) {
        note.hit = true;
        this.combo++;
        this.maxCombo = Math.max(this.combo, this.maxCombo);
        
        let points = 0;
        let feedback = '';
        
        if (distance < 20) {
            points = 100 * this.multiplier;
            feedback = 'perfect';
        } else if (distance < 40) {
            points = 50 * this.multiplier;
            feedback = 'good';
        } else {
            points = 25 * this.multiplier;
            feedback = 'good';
        }
        
        this.score += points;
        
        const noteElement = document.getElementById(note.id);
        if (noteElement) {
            noteElement.classList.add('hit');
            
            if (this.uiController) {
                const hitZoneRect = this.hitZones[note.trackIndex].getBoundingClientRect();
                const containerRect = this.container.getBoundingClientRect();
                const x = hitZoneRect.left - containerRect.left + hitZoneRect.width / 2;
                const y = hitZoneRect.top - containerRect.top + hitZoneRect.height / 2;
                
                this.uiController.createHitEffect(x, y, feedback);
                this.uiController.createParticles(x, y, 10, feedback === 'perfect' ? '#ffd700' : '#2ecc71');
                this.uiController.createScorePopup(points, x, y);
                
                if (this.combo > 0 && this.combo % 10 === 0) {
                    this.uiController.createComboEffect(this.combo);
                }
            }
            
            setTimeout(() => {
                noteElement.remove();
            }, 100);
        }
        
        this.updateMultiplier();
        this.updateUI();
        
        if (this.combo >= 30 && this.combo % 10 === 0) {
            this.uiController.createStarPowerEffect();
        }
    }
    
    missNote(note, index) {
        note.missed = true;
        this.combo = 0;
        this.multiplier = 1;
        
        this.playMissSound();
        
        const noteElement = document.getElementById(note.id);
        if (noteElement) {
            noteElement.classList.add('miss');
            
            if (this.uiController) {
                const noteRect = noteElement.getBoundingClientRect();
                const containerRect = this.container.getBoundingClientRect();
                const x = noteRect.left - containerRect.left + 25;
                const y = noteRect.top - containerRect.top + 15;
                
                this.uiController.createHitEffect(x, y, 'miss');
                this.uiController.shakeScreen(0.5);
            }
            
            setTimeout(() => {
                noteElement.remove();
            }, 100);
        }
        
        this.updateUI();
    }
    
    updateMultiplier() {
        if (this.combo >= 30) {
            this.multiplier = 4;
        } else if (this.combo >= 20) {
            this.multiplier = 3;
        } else if (this.combo >= 10) {
            this.multiplier = 2;
        } else {
            this.multiplier = 1;
        }
    }
    
    playKeyPressSound() {
        const oscillator = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        
        oscillator.connect(gain);
        gain.connect(this.masterGain);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800 + Math.random() * 400, this.audioContext.currentTime);
        
        gain.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.05);
    }
    
    playMissSound() {
        const oscillator = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        
        oscillator.connect(gain);
        gain.connect(this.masterGain);
        
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(150, this.audioContext.currentTime);
        
        gain.gain.setValueAtTime(0.2, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.3);
    }
    
    updateUI() {
        this.scoreDisplay.textContent = `Skor: ${this.score}`;
        this.comboDisplay.textContent = `Combo: ${this.combo}`;
        this.multiplierDisplay.textContent = `x${this.multiplier}`;
        
        if (this.musicManager.isPlayingTrack()) {
            const elapsed = this.musicManager.getCurrentTime();
            const minutes = Math.floor(elapsed / 60000);
            const seconds = Math.floor((elapsed % 60000) / 1000);
            this.musicTimeDisplay.textContent = `🎵 ${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    }
    
    gameOver() {
        this.isPlaying = false;
        this.musicManager.stop();
        this.audioAnalyzer.stopAnalysis();
        cancelAnimationFrame(this.gameLoop);
        
        this.finalScore.textContent = `Skor: ${this.score}`;
        this.finalCombo.textContent = `En Yüksek Combo: ${this.maxCombo}`;
        
        this.gameOverScreen.classList.remove('hidden');
    }
    
    showMenu() {
        this.musicManager.stop();
        this.audioAnalyzer.stopAnalysis();
        this.menu.classList.remove('hidden');
        this.gameOverScreen.classList.add('hidden');
        this.isPlaying = false;
        this.clearNotes();
        
        if (this.uiController) {
            this.uiController.clearEffects();
        }
    }
    
    restartGame() {
        this.startGame();
    }
    
    handleResize() {
        if (this.uiController) {
            const visualizer = document.getElementById('audio-visualizer');
            if (visualizer) {
                visualizer.width = window.innerWidth;
            }
        }
    }
    
    showLoadingScreen(text) {
        this.loadingText.textContent = text;
        this.loadingScreen.classList.remove('hidden');
    }
    
    hideLoadingScreen() {
        this.loadingScreen.classList.add('hidden');
    }
    
    showErrorModal(message) {
        console.error('Hata modalı gösteriliyor:', message);
        this.errorMessage.textContent = message;
        this.errorModal.classList.remove('hidden');
    }
    
    hideErrorModal() {
        this.errorModal.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const game = new MusicHeroGame();
});