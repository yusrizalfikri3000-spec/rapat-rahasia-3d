# Rapat Rahasia 3D

Game sosial kantor bergantian 1 layar (*pass-and-play*) untuk 4–20 pemain (rekomendasi: 16 orang) dengan tampilan meja rapat 3D.

## Cara Menjalankan
Cukup klik ganda `index.html` untuk membukanya langsung di browser (Chrome/Edge/Firefox). Proyek ini memakai *classic script modules* di bawah namespace `window.RapatRahasia` agar tidak terkena blokir CORS saat dibuka lewat `file://`, tanpa perlu server lokal atau bundler.

## Struktur Modular
```text
├── index.html                 # Markup HTML & urutan pemuatan modul
├── styles/
│   ├── base.css               # Variabel tema, reset, layout overlay, tombol
│   ├── hud.css                # Top bar, pill status, petunjuk kamera
│   ├── lobby.css              # Pengaturan lobby & daftar nama pemain
│   └── phases.css             # Layar intip kartu, diskusi/timer, voting, modal
└── src/
    ├── main.js                # Bootstrap & dependency wiring
    ├── audio/
    │   └── soundFx.js         # Efek suara Web Audio API
    ├── data/
    │   ├── seatColors.js      # Palet 20 warna kursi
    │   ├── undercoverWords.js # Bank kata Undercover per kategori
    │   └── spyfallLocations.js# Daftar lokasi & peran Spyfall
    ├── scene/
    │   ├── tableBuilder.js    # Meja bundar, lantai, lampu sorot, kartu 3D
    │   ├── avatarBuilder.js   # Kursi, karakter 3D, dan badge nama
    │   ├── confettiSystem.js  # Partikel selebrasi 3D
    │   ├── cameraController.js# Kontrol orbit, zoom, dan fokus kamera
    │   ├── fallbackRenderer.js# Kanvas 2D cadangan bila offline tanpa CDN
    │   └── sceneManager.js    # Orkestrator 3D utama
    └── game/
        ├── utils.js           # Helper shuffle & localStorage
        ├── state.js           # State aplikasi terpusat
        ├── modes/
        │   ├── undercoverMode.js # Aturan & alur Undercover (+ Mr. White)
        │   └── spyfallMode.js    # Aturan & alur Spyfall
        └── ui/
            ├── domRefs.js            # Referensi elemen DOM terpusat
            ├── lobbyController.js    # Logika tampilan lobby
            └── gameFlowController.js # Alur Reveal -> Diskusi -> Voting -> Hasil
```

## Panduan Perawatan & Pengembangan
- **Menambah kata Undercover**: Edit `src/data/undercoverWords.js`.
- **Menambah lokasi Spyfall**: Edit `src/data/spyfallLocations.js`.
- **Mengubah tampilan karakter/meja 3D**: Edit `src/scene/avatarBuilder.js` atau `src/scene/tableBuilder.js`.
- **Menambah mode permainan baru**: Buat file baru di `src/game/modes/` yang mengimplementasikan antarmuka yang sama (`adjustRoleCounts`, `setupRound`, `getSecretCardView`, `setupDiscussGuide`, `handleElimination`, `checkWinCondition`, `getWinSummaryHtml`, `getRosterRoleInfo`), lalu daftarkan pada `index.html`.
