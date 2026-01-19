class MusicManager {
    constructor(audioContext) {
        this.audioContext = audioContext;
        this.currentTrack = null;
        this.audioBuffer = null;
        this.sourceNode = null;
        this.gainNode = null;
        this.analyserNode = null;
        this.isPlaying = false;
        this.volume = 0.7;
        this.tracks = [];
        this.beatCallbacks = [];
        this.lastBeatTime = 0;
        this.currentBPM = 120;
        this.beatInterval = 0;
        this.audioStartTime = 0;
        
        this.loadTracks();
    }
    
    async loadTracks() {
        try {
            const response = await fetch('music-tracks.json');
            const data = await response.json();
            this.tracks = data.tracks;
            console.log('Müzik parçaları yüklendi:', this.tracks.length);
        } catch (error) {
            console.error('Müzik parçaları yüklenirken hata:', error);
        }
    }
    
    getTracksByGenre(genre) {
        if (genre === 'all') return this.tracks;
        return this.tracks.filter(track => track.genre === genre);
    }
    
    async loadTrack(trackId) {
        try {
            const track = this.tracks.find(t => t.id === trackId);
            if (!track) {
                throw new Error(`Parça bulunamadı: ${trackId}`);
            }
            
            this.currentTrack = track;
            this.currentBPM = track.bpm;
            this.beatInterval = 60000 / this.currentBPM;
            
            console.log(`Parça yükleniyor: ${track.title} - ${track.url}`);
            
            const response = await fetch(track.url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const arrayBuffer = await response.arrayBuffer();
            console.log(`Array buffer boyutu: ${arrayBuffer.byteLength} bytes`);
            
            this.audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
            console.log(`Audio buffer başarıyla çözüldü, süre: ${this.audioBuffer.duration} saniye`);
            
            console.log(`✅ Parça yüklendi: ${track.title} (${track.bpm} BPM)`);
            return track;
        } catch (error) {
            console.error('❌ Parça yüklenirken hata:', error);
            console.error('Hata detayları:', error.message);
            throw error;
        }
    }
    
    play() {
        if (!this.audioBuffer) {
            console.log('⚠️ Audio buffer yok, demo modunda çalışılıyor');
            this.isPlaying = true;
            this.audioStartTime = Date.now();
            this.scheduleBeats();
            return;
        }
        
        try {
            console.log('🎵 Müzik çalınıyor...');
            console.log(`📊 Ses seviyesi: ${this.volume}`);
            console.log(`📊 Buffer süresi: ${this.audioBuffer.duration} saniye`);
            
            this.sourceNode = this.audioContext.createBufferSource();
            this.gainNode = this.audioContext.createGain();
            this.analyserNode = this.audioContext.createAnalyser();
            
            this.sourceNode.buffer = this.audioBuffer;
            
            this.sourceNode.connect(this.gainNode);
            this.gainNode.connect(this.analyserNode);
            this.analyserNode.connect(this.audioContext.destination);
            
            this.gainNode.gain.setValueAtTime(this.volume, this.audioContext.currentTime);
            this.gainNode.gain.linearRampToValueAtTime(this.volume, this.audioContext.currentTime + 0.1);
            
            this.analyserNode.fftSize = 2048;
            
            this.sourceNode.start(0);
            this.audioStartTime = Date.now();
            this.isPlaying = true;
            
            console.log('✅ Müzik başlatıldı');
            console.log(`🎯 Şu an çalan: ${this.currentTrack.title}`);
            
            this.sourceNode.onended = () => {
                console.log('🏁 Müzik bitti');
                this.isPlaying = false;
            };
            
            this.scheduleBeats();
            
            setTimeout(() => {
                if (this.isPlaying && this.audioContext) {
                    console.log('🔊 Ses kontrolü:', this.gainNode.gain.value);
                }
            }, 500);
            
        } catch (error) {
            console.error('❌ Müzik çalınamadı:', error);
            this.isPlaying = false;
        }
    }
    
    pause() {
        if (this.sourceNode) {
            this.sourceNode.stop();
            this.isPlaying = false;
        }
    }
    
    stop() {
        if (this.sourceNode) {
            this.sourceNode.stop();
            this.isPlaying = false;
        }
    }
    
    scheduleBeats() {
        const scheduleBeat = () => {
            if (!this.isPlaying) return;
            
            const currentTime = Date.now();
            const elapsed = currentTime - this.audioStartTime;
            const beatIndex = Math.floor(elapsed / this.beatInterval);
            
            if (beatIndex > this.lastBeatTime) {
                this.lastBeatTime = beatIndex;
                this.triggerBeatCallbacks(beatIndex);
            }
            
            const timeToNextBeat = this.beatInterval - (elapsed % this.beatInterval);
            setTimeout(scheduleBeat, timeToNextBeat);
        };
        
        scheduleBeat();
    }
    
    triggerBeatCallbacks(beatIndex) {
        this.beatCallbacks.forEach(callback => {
            try {
                callback(beatIndex, this.currentBPM);
            } catch (error) {
                console.error('Beat callback hatası:', error);
            }
        });
    }
    
    onBeat(callback) {
        this.beatCallbacks.push(callback);
    }
    
    removeBeatCallback(callback) {
        this.beatCallbacks = this.beatCallbacks.filter(cb => cb !== callback);
    }
    
    getAudioData() {
        if (!this.analyserNode) return null;
        
        const bufferLength = this.analyserNode.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        this.analyserNode.getByteFrequencyData(dataArray);
        
        return dataArray;
    }
    
    getCurrentTime() {
        if (!this.isPlaying) return 0;
        return Date.now() - this.audioStartTime;
    }
    
    getProgress() {
        if (!this.currentTrack) return 0;
        
        if (!this.audioBuffer) {
            const currentTime = this.getCurrentTime();
            const duration = (this.currentTrack.duration || 180) * 1000;
            return Math.min(currentTime / duration, 1);
        }
        
        const currentTime = this.getCurrentTime();
        const duration = this.audioBuffer.duration * 1000;
        return Math.min(currentTime / duration, 1);
    }
    
    setVolume(value) {
        this.volume = Math.max(0, Math.min(1, value));
        if (this.gainNode) {
            this.gainNode.gain.value = this.volume;
        }
    }
    
    getVolume() {
        return this.volume;
    }
    
    isLoaded() {
        return this.audioBuffer !== null;
    }
    
    isPlayingTrack() {
        return this.isPlaying;
    }
    
    getCurrentTrack() {
        return this.currentTrack;
    }
    
    getAllTracks() {
        return this.tracks;
    }
}