export type GameSettings = {
    soundEffectVolume: number;
    backgroundMusicVolume: number;
}

const defaultSettings: GameSettings = {
    soundEffectVolume: 0.4,
    backgroundMusicVolume: 0.5
}

class Settings {
    private data: GameSettings = { ...defaultSettings };
    get<K extends keyof GameSettings>(key: K): GameSettings[K] {
      return this.data[key];
    }
    set<K extends keyof GameSettings>(key: K, value: GameSettings[K]) {
      this.data[key] = value;
    }
    reset() {
      this.data = { ...defaultSettings };
    }
  }

export const gameSettings = new Settings();