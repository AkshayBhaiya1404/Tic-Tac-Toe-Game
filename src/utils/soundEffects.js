/**
 * Sound effects manager for the game
 * Uses Web Audio API for better performance
 */

class SoundManager {
  constructor() {
    this.enabled = localStorage.getItem('soundEnabled') !== 'false';
    this.audioContext = null;
    this.sounds = {};
    this.initialized = false;
  }

  /**
   * Initialize audio context (must be called after user interaction)
   */
  init() {
    if (this.initialized) return;
    
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
      this.createSounds();
    } catch (error) {
      console.error('Failed to initialize audio:', error);
    }
  }

  /**
   * Create synthesized sounds using Web Audio API
   */
  createSounds() {
    // Move sound
    this.sounds.move = () => this.playTone(400, 0.1, 'sine');
    
    // Win sound
    this.sounds.win = () => {
      this.playTone(523, 0.15, 'sine'); // C5
      setTimeout(() => this.playTone(659, 0.15, 'sine'), 150); // E5
      setTimeout(() => this.playTone(784, 0.3, 'sine'), 300); // G5
    };
    
    // Draw sound
    this.sounds.draw = () => {
      this.playTone(349, 0.2, 'triangle'); // F4
      setTimeout(() => this.playTone(349, 0.2, 'triangle'), 200);
    };
    
    // Click sound
    this.sounds.click = () => this.playTone(600, 0.05, 'square');
    
    // Error sound
    this.sounds.error = () => this.playTone(200, 0.2, 'sawtooth');
  }

  /**
   * Play a tone using Web Audio API
   */
  playTone(frequency, duration, type = 'sine') {
    if (!this.enabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (error) {
      console.error('Failed to play sound:', error);
    }
  }

  /**
   * Play a specific sound effect
   */
  play(soundName) {
    if (!this.initialized) {
      this.init();
    }
    
    if (this.sounds[soundName]) {
      this.sounds[soundName]();
    }
  }

  /**
   * Toggle sound on/off
   */
  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('soundEnabled', this.enabled);
    return this.enabled;
  }

  /**
   * Check if sound is enabled
   */
  isEnabled() {
    return this.enabled;
  }
}

// Export singleton instance
const soundManager = new SoundManager();
export default soundManager;
