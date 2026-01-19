class AudioAnalyzer {
    constructor(audioContext) {
        this.audioContext = audioContext;
        this.analyser = null;
        this.dataArray = null;
        this.isAnalyzing = false;
        this.intensityHistory = [];
        this.beatThreshold = 0;
        this.bpm = 120;
        this.updateInterval = 50;
        this.analysisCallback = null;
    }
    
    setup(sourceNode) {
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 2048;
        this.analyser.smoothingTimeConstant = 0.8;
        
        const bufferLength = this.analyser.frequencyBinCount;
        this.dataArray = new Uint8Array(bufferLength);
        
        sourceNode.connect(this.analyser);
    }
    
    startAnalysis() {
        this.isAnalyzing = true;
        this.analyze();
    }
    
    stopAnalysis() {
        this.isAnalyzing = false;
    }
    
    analyze() {
        if (!this.isAnalyzing || !this.analyser) return;
        
        this.analyser.getByteFrequencyData(this.dataArray);
        
        const intensity = this.calculateIntensity();
        this.intensityHistory.push(intensity);
        
        if (this.intensityHistory.length > 20) {
            this.intensityHistory.shift();
        }
        
        const avgIntensity = this.getAverageIntensity();
        const isBeat = this.detectBeat(intensity);
        const frequencies = this.getFrequencyBands();
        
        if (this.analysisCallback) {
            this.analysisCallback({
                intensity,
                avgIntensity,
                isBeat,
                frequencies,
                bpm: this.bpm
            });
        }
        
        setTimeout(() => this.analyze(), this.updateInterval);
    }
    
    calculateIntensity() {
        if (!this.dataArray) return 0;
        
        let sum = 0;
        for (let i = 0; i < this.dataArray.length; i++) {
            sum += this.dataArray[i];
        }
        
        return sum / this.dataArray.length;
    }
    
    getAverageIntensity() {
        if (this.intensityHistory.length === 0) return 0;
        
        const sum = this.intensityHistory.reduce((a, b) => a + b, 0);
        return sum / this.intensityHistory.length;
    }
    
    detectBeat(intensity) {
        if (this.intensityHistory.length < 5) return false;
        
        const recentHistory = this.intensityHistory.slice(-5);
        const avg = recentHistory.reduce((a, b) => a + b, 0) / recentHistory.length;
        
        this.beatThreshold = avg * 1.3;
        
        return intensity > this.beatThreshold;
    }
    
    getFrequencyBands() {
        if (!this.dataArray) return {};
        
        const bass = this.dataArray.slice(0, 10);
        const mid = this.dataArray.slice(10, 100);
        const high = this.dataArray.slice(100, 200);
        
        return {
            bass: this.calculateBandAverage(bass),
            mid: this.calculateBandAverage(mid),
            high: this.calculateBandAverage(high)
        };
    }
    
    calculateBandAverage(band) {
        if (band.length === 0) return 0;
        const sum = band.reduce((a, b) => a + b, 0);
        return sum / band.length;
    }
    
    estimateBPM() {
        if (this.intensityHistory.length < 30) return this.bpm;
        
        const peaks = [];
        for (let i = 2; i < this.intensityHistory.length - 2; i++) {
            const current = this.intensityHistory[i];
            const prev1 = this.intensityHistory[i - 1];
            const prev2 = this.intensityHistory[i - 2];
            const next1 = this.intensityHistory[i + 1];
            const next2 = this.intensityHistory[i + 2];
            
            if (current > prev1 && current > prev2 && current > next1 && current > next2) {
                peaks.push(i);
            }
        }
        
        if (peaks.length >= 2) {
            const intervals = [];
            for (let i = 1; i < peaks.length; i++) {
                intervals.push(peaks[i] - peaks[i - 1]);
            }
            
            const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
            const estimatedBPM = 60000 / (avgInterval * this.updateInterval);
            
            if (estimatedBPM > 60 && estimatedBPM < 200) {
                this.bpm = Math.round(estimatedBPM);
            }
        }
        
        return this.bpm;
    }
    
    getIntensity() {
        return this.calculateIntensity();
    }
    
    getAverageIntensity() {
        return this.getAverageIntensity();
    }
    
    getFrequencies() {
        return this.getFrequencyBands();
    }
    
    isBeatDetected() {
        return this.detectBeat(this.calculateIntensity());
    }
    
    onAnalysis(callback) {
        this.analysisCallback = callback;
    }
    
    getVisualizationData() {
        if (!this.dataArray) return null;
        
        const bufferLength = this.analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        this.analyser.getByteFrequencyData(dataArray);
        
        return {
            frequencies: dataArray,
            bass: dataArray.slice(0, 10),
            mid: dataArray.slice(10, 100),
            high: dataArray.slice(100, 200)
        };
    }
}