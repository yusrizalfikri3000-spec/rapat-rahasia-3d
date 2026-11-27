window.RapatRahasia = window.RapatRahasia || {};

// Utilitas umum (acak array & penyimpanan lokal)
window.RapatRahasia.Utils = {
  STORAGE_KEY: "rapat_rahasia_names_v1",

  shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  },

  pickNonRepeating(pool, usedKeys, keyFn) {
    if (!pool.length) return null;
    let available = pool.filter((item) => !usedKeys.includes(keyFn(item)));
    if (available.length === 0) {
      // Reset riwayat hanya untuk item di pool ini bila semuanya sudah pernah dimainkan
      const poolKeySet = new Set(pool.map(keyFn));
      for (let i = usedKeys.length - 1; i >= 0; i--) {
        if (poolKeySet.has(usedKeys[i])) usedKeys.splice(i, 1);
      }
      available = pool;
    }
    const chosen = available[Math.floor(Math.random() * available.length)];
    usedKeys.push(keyFn(chosen));
    return chosen;
  },

  loadNames() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.STORAGE_KEY));
      if (Array.isArray(saved) && saved.length >= 4) return saved;
    } catch (_) {}
    return Array.from({ length: 20 }, (_, i) => `Teman ${i + 1}`);
  },

  saveNames(names) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(names));
    } catch (_) {}
  }
};
